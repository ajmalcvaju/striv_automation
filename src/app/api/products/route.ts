import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getFirebaseAdmin, verifyAdminRequest } from "@/lib/firebase/admin";
import { productSchema } from "@/lib/validations/schemas";
import { getProducts } from "@/services/content";
import { SEED_PRODUCTS } from "@/data/seed";
import { slugify } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json({ products });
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
      for (const product of SEED_PRODUCTS) {
        const { id, ...rest } = product;
        batch.set(
          db.collection("products").doc(id),
          { ...rest, updatedAt: now },
          { merge: true }
        );
      }
      batch.set(
        db.collection("siteSettings").doc("seedMeta"),
        { productsSeeded: true, updatedAt: now },
        { merge: true }
      );
      await batch.commit();
      revalidatePath("/");
      revalidatePath("/products");
      return NextResponse.json({
        ok: true,
        seeded: SEED_PRODUCTS.length,
        message: "Imported all 5 core STRIV products permanently into Firestore.",
      });
    }

    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid product data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const slug = parsed.data.slug || slugify(parsed.data.name);
    const data = {
      ...parsed.data,
      slug,
      order: parsed.data.order ?? 10,
      updatedAt: new Date().toISOString(),
    };

    const docRef = await db.collection("products").add(data);
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${slug}`);
    return NextResponse.json({ id: docRef.id, ...data }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to create product." },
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
    const parsed = productSchema.safeParse(body);
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: "Invalid product update payload" },
        { status: 400 }
      );
    }

    const { id, ...rest } = parsed.data;
    const slug = rest.slug || slugify(rest.name);

    await db
      .collection("products")
      .doc(id)
      .set(
        { ...rest, slug, updatedAt: new Date().toISOString() },
        { merge: true }
      );

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${slug}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to update product." },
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
        { error: "Missing product id" },
        { status: 400 }
      );
    }
    await db.collection("products").doc(id).delete();
    revalidatePath("/");
    revalidatePath("/products");
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}
