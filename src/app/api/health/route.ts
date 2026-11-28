import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const { getFirebaseAdmin, isFirebaseAdminConfigured } = await import(
      "@/lib/firebase/admin"
    );
    const configured = isFirebaseAdminConfigured();
    const { db, auth, initError } = getFirebaseAdmin();

    return NextResponse.json({
      ok: Boolean(db && auth),
      node: process.version,
      configured,
      hasDb: Boolean(db),
      hasAuth: Boolean(auth),
      hasAllowedEmails: Boolean(process.env.ADMIN_ALLOWED_EMAILS?.trim()),
      initError: initError ?? null,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        node: process.version,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
