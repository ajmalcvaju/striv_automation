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
let lastInitError: string | null = null;

function normalizePrivateKey(raw: string): string {
  let key = raw.trim();
  // Strip one or more layers of accidental surrounding quotes
  while (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1).trim();
  }
  return key.replace(/\\n/g, "\n");
}

export function getFirebaseAdmin(): {
  app: App | null;
  db: Firestore | null;
  auth: Auth | null;
  initError?: string | null;
} {
  if (!isFirebaseAdminConfigured()) {
    return {
      app: null,
      db: null,
      auth: null,
      initError:
        "Missing FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, or FIREBASE_ADMIN_PRIVATE_KEY in environment variables.",
    };
  }

  try {
    if (!adminApp) {
      const existing = getApps();
      if (existing.length > 0) {
        adminApp = existing[0];
      } else {
        const privateKey = normalizePrivateKey(
          process.env.FIREBASE_ADMIN_PRIVATE_KEY || ""
        );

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
    lastInitError = null;

    return { app: adminApp, db: adminDb, auth: adminAuth, initError: null };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Firebase Admin initialization failed";
    lastInitError = message;
    console.error("Firebase Admin init error:", err);
    return { app: null, db: null, auth: null, initError: lastInitError };
  }
}

export async function verifyAdminRequest(
  request: NextRequest
): Promise<{ authorized: boolean; uid?: string; email?: string; error?: string }> {
  const { auth, db, initError } = getFirebaseAdmin();
  if (!auth || !db) {
    return {
      authorized: false,
      error: initError || "Firebase Admin is not configured on the server.",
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

    const allowedEmails = (process.env.ADMIN_ALLOWED_EMAILS || "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);

    if (email && allowedEmails.includes(email)) {
      return { authorized: true, uid: decoded.uid, email };
    }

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

    return {
      authorized: false,
      error: `Account (${email || decoded.uid}) is not in ADMIN_ALLOWED_EMAILS or Firestore admins collection.`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Token verification failed";
    console.error("verifyAdminRequest error:", err);
    return { authorized: false, error: `Auth error: ${msg}` };
  }
}
