import { NextRequest, NextResponse } from "next/server";
import { getFirebaseAdmin, verifyAdminRequest } from "@/lib/firebase/admin";
import {
  enquiryCreateSchema,
  enquiryUpdateSchema,
} from "@/lib/validations/schemas";
import { Enquiry } from "@/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = enquiryCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { db } = getFirebaseAdmin();
    if (!db) {
      return NextResponse.json(
        {
          error:
            "Enquiry service is not connected to Firebase yet. Please contact us directly at +91 96333 43488 or infostrivautomation@gmail.com.",
          code: "FIREBASE_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const now = new Date().toISOString();
    const record: Omit<Enquiry, "id"> = {
      ...parsed.data,
      status: "new",
      notes: "",
      createdAt: now,
      updatedAt: now,
    };

    const docRef = await db.collection("enquiries").add(record);

    return NextResponse.json(
      {
        id: docRef.id,
        message:
          "Your business enquiry has been received. Our B2B team will contact you shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Unable to submit enquiry at the moment. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const authResult = await verifyAdminRequest(request);
  if (!authResult.authorized) {
    return NextResponse.json(
      { error: authResult.error || "Unauthorized" },
      { status: 401 }
    );
  }

  const { db } = getFirebaseAdmin();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 503 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get("status") || "all";
    const limitParam = Math.min(
      Math.max(Number(searchParams.get("limit") || "50"), 1),
      200
    );

    let query = db
      .collection("enquiries")
      .orderBy("createdAt", "desc")
      .limit(limitParam);

    if (statusFilter !== "all") {
      query = db
        .collection("enquiries")
        .where("status", "==", statusFilter)
        .orderBy("createdAt", "desc")
        .limit(limitParam);
    }

    const snap = await query.get();
    const enquiries: Enquiry[] = snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Enquiry, "id">),
    }));

    return NextResponse.json({ enquiries });
  } catch (error) {
    console.error("GET /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Failed to fetch enquiries." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const authResult = await verifyAdminRequest(request);
  if (!authResult.authorized) {
    return NextResponse.json(
      { error: authResult.error || "Unauthorized" },
      { status: 401 }
    );
  }

  const { db } = getFirebaseAdmin();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = enquiryUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { id, ...updates } = parsed.data;
    await db
      .collection("enquiries")
      .doc(id)
      .update({
        ...updates,
        updatedAt: new Date().toISOString(),
      });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Failed to update enquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const authResult = await verifyAdminRequest(request);
  if (!authResult.authorized) {
    return NextResponse.json(
      { error: authResult.error || "Unauthorized" },
      { status: 401 }
    );
  }

  const { db } = getFirebaseAdmin();
  if (!db) {
    return NextResponse.json(
      { error: "Firebase Admin is not configured." },
      { status: 503 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Missing enquiry id" },
        { status: 400 }
      );
    }

    await db.collection("enquiries").doc(id).delete();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Failed to delete enquiry." },
      { status: 500 }
    );
  }
}
