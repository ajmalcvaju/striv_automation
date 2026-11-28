import "server-only";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { NextRequest } from "next/server";

export function isFirebaseAdminConfigured(): boolean {
  return Boolean(
    process.env.FIREBASE_ADMIN_PROJECT_ID &&
      process.env.FIREBASE_ADMIN_CLIENT_EMAIL &&
      process.env.FIREBASE_ADMIN_PRIVATE_KEY
  );
}

let adminApp: App | null = null;
let adminDb: Firestore | null = null;
let adminAuth: Auth | null = null;

export function getFirebaseAdmin(): {
  app: App | null;
  db: Firestore | null;
  auth: Auth | null;
} {
  if (!isFirebaseAdminConfigured()) {
    return { app: null, db: null, auth: null };
  }

  if (!adminApp) {
    const existing = getApps();
    if (existing.length > 0) {
      adminApp = existing[0];
    } else {
      const privateKey = (process.env.FIREBASE_ADMIN_PRIVATE_KEY || "")
        .trim()
        .replace(/^["']|["']$/g, "")
        .replace(/\\n/g, "\n");

      adminApp = initializeApp({
        credential: cert({
          projectId: process.env.FIREBASE_ADMIN_PROJECT_ID?.trim(),
          clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL?.trim(),
          privateKey,
        }),
      });
    }
  }

  if (!adminDb) {
    adminDb = getFirestore(adminApp);
  }
  if (!adminAuth) {
    adminAuth = getAuth(adminApp);
  }

  return { app: adminApp, db: adminDb, auth: adminAuth };
}

export async function verifyAdminRequest(
  request: NextRequest
): Promise<{ authorized: boolean; uid?: string; email?: string; error?: string }> {
  const { auth, db } = getFirebaseAdmin();
  if (!auth || !db) {
    return {
      authorized: false,
      error: "Firebase Admin is not configured on the server.",
    };
  }

  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { authorized: false, error: "Missing authorization token." };
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return { authorized: false, error: "Empty authorization token." };
  }

  try {
    const decoded = await auth.verifyIdToken(token);
    const email = decoded.email?.toLowerCase();

    // Check allowlist env var
    const allowedEmails = (process.env.ADMIN_ALLOWED_EMAILS || "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);

    if (email && allowedEmails.includes(email)) {
      return { authorized: true, uid: decoded.uid, email };
    }

    // Check Firestore admins collection by uid or email
    const byUid = await db.collection("admins").doc(decoded.uid).get();
    if (byUid.exists) {
      return { authorized: true, uid: decoded.uid, email };
    }

    if (email) {
      const byEmail = await db.collection("admins").doc(email).get();
      if (byEmail.exists) {
        return { authorized: true, uid: decoded.uid, email };
      }
    }

    return { authorized: false, error: "User is not authorized as an admin." };
  } catch {
    return { authorized: false, error: "Invalid or expired authentication token." };
  }
}
