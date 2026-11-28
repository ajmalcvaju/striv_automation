import { NextRequest, NextResponse } from "next/server";
import { getFirebaseAdmin, verifyAdminRequest } from "@/lib/firebase/admin";
import { siteSettingsSchema } from "@/lib/validations/schemas";
import { getSiteSettings } from "@/services/content";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PATCH(request: NextRequest) {
  const auth = await verifyAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const { db } = getFirebaseAdmin();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = siteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid site settings", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await db
      .collection("siteSettings")
      .doc("main")
      .set(
        { ...parsed.data, updatedAt: new Date().toISOString() },
        { merge: true }
      );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/settings error:", error);
    return NextResponse.json(
      { error: "Failed to update site settings." },
      { status: 500 }
    );
  }
}
