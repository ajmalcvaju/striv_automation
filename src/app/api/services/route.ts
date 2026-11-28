import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getFirebaseAdmin, verifyAdminRequest } from "@/lib/firebase/admin";
import { serviceSchema } from "@/lib/validations/schemas";
import { getServices } from "@/services/content";
import { SEED_SERVICES } from "@/data/seed";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const services = await getServices();
  return NextResponse.json({ services });
}

export async function POST(request: NextRequest) {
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

    if (body && body.action === "seed") {
      const batch = db.batch();
      const now = new Date().toISOString();
      for (const service of SEED_SERVICES) {
        const { id, ...rest } = service;
        batch.set(
          db.collection("services").doc(id),
          { ...rest, updatedAt: now },
          { merge: true }
        );
      }
      batch.set(
        db.collection("siteSettings").doc("seedMeta"),
        { servicesSeeded: true, updatedAt: now },
        { merge: true }
      );
      await batch.commit();
      revalidatePath("/");
      revalidatePath("/solutions");
      return NextResponse.json({
        ok: true,
        seeded: SEED_SERVICES.length,
        message: "Imported all 4 core solutions permanently into Firestore.",
      });
    }

    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid service data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const slug = parsed.data.slug || slugify(parsed.data.title);
    const data = {
      ...parsed.data,
      slug,
      order: parsed.data.order ?? 10,
      updatedAt: new Date().toISOString(),
    };

    const docRef = await db.collection("services").add(data);
    revalidatePath("/");
    revalidatePath("/solutions");
    revalidatePath(`/solutions/${slug}`);
    return NextResponse.json({ id: docRef.id, ...data }, { status: 201 });
  } catch (error) {
    console.error("POST /api/services error:", error);
    return NextResponse.json(
      { error: "Failed to create service." },
      { status: 500 }
    );
  }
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
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: "Invalid service update payload" },
        { status: 400 }
      );
    }

    const { id, ...rest } = parsed.data;
    const slug = rest.slug || slugify(rest.title);
    await db
      .collection("services")
      .doc(id)
      .set(
        { ...rest, slug, updatedAt: new Date().toISOString() },
        { merge: true }
      );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/services error:", error);
    return NextResponse.json(
      { error: "Failed to update service." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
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
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Missing service id" },
        { status: 400 }
      );
    }
    await db.collection("services").doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/services error:", error);
    return NextResponse.json(
      { error: "Failed to delete service." },
      { status: 500 }
    );
  }
}
