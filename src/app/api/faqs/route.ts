import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getFirebaseAdmin, verifyAdminRequest } from "@/lib/firebase/admin";
import { faqSchema } from "@/lib/validations/schemas";
import { getFaqs } from "@/services/content";
import { SEED_FAQS } from "@/data/seed";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const faqs = await getFaqs();
  return NextResponse.json({ faqs });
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
      for (const faq of SEED_FAQS) {
        const { id, ...rest } = faq;
        batch.set(
          db.collection("faqs").doc(id),
          { ...rest, updatedAt: now },
          { merge: true }
        );
      }
      batch.set(
        db.collection("siteSettings").doc("seedMeta"),
        { faqsSeeded: true, updatedAt: now },
        { merge: true }
      );
      await batch.commit();
      revalidatePath("/");
      revalidatePath("/faqs");
      return NextResponse.json({
        ok: true,
        seeded: SEED_FAQS.length,
        message: "Imported all 9 core FAQs permanently into Firestore.",
      });
    }

    const parsed = faqSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid FAQ data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = {
      ...parsed.data,
      order: parsed.data.order ?? 10,
      updatedAt: new Date().toISOString(),
    };

    const docRef = await db.collection("faqs").add(data);
    revalidatePath("/");
    revalidatePath("/faqs");
    return NextResponse.json({ id: docRef.id, ...data }, { status: 201 });
  } catch (error) {
    console.error("POST /api/faqs error:", error);
    return NextResponse.json(
      { error: "Failed to create FAQ." },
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
    const parsed = faqSchema.safeParse(body);
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: "Invalid FAQ update payload" },
        { status: 400 }
      );
    }

    const { id, ...rest } = parsed.data;
    await db
      .collection("faqs")
      .doc(id)
      .set({ ...rest, updatedAt: new Date().toISOString() }, { merge: true });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/faqs error:", error);
    return NextResponse.json(
      { error: "Failed to update FAQ." },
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
      return NextResponse.json({ error: "Missing FAQ id" }, { status: 400 });
    }
    await db.collection("faqs").doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/faqs error:", error);
    return NextResponse.json(
      { error: "Failed to delete FAQ." },
      { status: 500 }
    );
  }
}
