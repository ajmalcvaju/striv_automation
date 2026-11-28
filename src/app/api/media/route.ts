import { NextRequest, NextResponse } from "next/server";
import { getFirebaseAdmin, verifyAdminRequest } from "@/lib/firebase/admin";
import { getCloudinary } from "@/lib/cloudinary/server";
import { mediaCreateSchema } from "@/lib/validations/schemas";
import { MediaAsset } from "@/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const auth = await verifyAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: 401 });
  }

  const { db } = getFirebaseAdmin();
  if (!db) {
    return NextResponse.json({ media: [] });
  }

  try {
    const snap = await db
      .collection("media")
      .orderBy("createdAt", "desc")
      .limit(100)
      .get();
    const media: MediaAsset[] = snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<MediaAsset, "id">),
    }));
    return NextResponse.json({ media });
  } catch (error) {
    console.error("GET /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to load media library." },
      { status: 500 }
    );
  }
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
    const parsed = mediaCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid media metadata", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const record = {
      ...parsed.data,
      createdAt: new Date().toISOString(),
    };
    const docRef = await db.collection("media").add(record);
    return NextResponse.json({ id: docRef.id, ...record }, { status: 201 });
  } catch (error) {
    console.error("POST /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to save media record." },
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
      return NextResponse.json({ error: "Missing media id" }, { status: 400 });
    }

    const docSnap = await db.collection("media").doc(id).get();
    if (docSnap.exists) {
      const data = docSnap.data() as MediaAsset;
      const cld = getCloudinary();
      if (cld && data.publicId) {
        await cld.uploader
          .destroy(data.publicId, {
            resource_type: data.resourceType || "image",
          })
          .catch(() => null);
      }
      await db.collection("media").doc(id).delete();
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to delete media asset." },
      { status: 500 }
    );
  }
}
