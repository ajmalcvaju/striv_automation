import "server-only";
import { cache } from "react";
import type { Firestore } from "firebase-admin/firestore";
import { getFirebaseAdmin } from "@/lib/firebase/admin";
import {
  DEFAULT_SITE_SETTINGS,
  SEED_FAQS,
  SEED_INDUSTRIES,
  SEED_PRODUCTS,
  SEED_PROJECTS,
  SEED_SERVICES,
} from "@/data/seed";
import {
  FaqItem,
  IndustryItem,
  Product,
  ProjectCaseStudy,
  ServiceSolution,
  SiteSettings,
} from "@/types";

async function ensureSeeded(
  db: Firestore,
  collectionName: "products" | "services" | "faqs",
  flagKey: "productsSeeded" | "servicesSeeded" | "faqsSeeded",
  seedItems: Array<{ id: string } & Record<string, unknown>>
) {
  const metaRef = db.collection("siteSettings").doc("seedMeta");
  const metaSnap = await metaRef.get();
  if (metaSnap.exists && metaSnap.data()?.[flagKey] === true) {
    return;
  }

  const batch = db.batch();
  for (const item of seedItems) {
    const { id, ...rest } = item;
    const docRef = db.collection(collectionName).doc(id);
    batch.set(docRef, rest, { merge: true });
  }
  batch.set(metaRef, { [flagKey]: true }, { merge: true });
  await batch.commit();
}

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const { db } = getFirebaseAdmin();
  if (!db) return DEFAULT_SITE_SETTINGS;

  try {
    const snap = await db.collection("siteSettings").doc("main").get();
    if (!snap.exists) return DEFAULT_SITE_SETTINGS;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...(snap.data() as Partial<SiteSettings>),
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
});

export const getProducts = cache(async (): Promise<Product[]> => {
  const { db } = getFirebaseAdmin();
  if (!db) return SEED_PRODUCTS;

  try {
    await ensureSeeded(
      db,
      "products",
      "productsSeeded",
      SEED_PRODUCTS as unknown as Array<{ id: string } & Record<string, unknown>>
    );
    const snap = await db.collection("products").orderBy("order", "asc").get();
    if (snap.empty) return SEED_PRODUCTS;
    return snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Product, "id">),
    }));
  } catch {
    return SEED_PRODUCTS;
  }
});

export const getProductBySlug = cache(
  async (slug: string): Promise<Product | null> => {
    const products = await getProducts();
    return products.find((p) => p.slug === slug) ?? null;
  }
);

export const getServices = cache(async (): Promise<ServiceSolution[]> => {
  const { db } = getFirebaseAdmin();
  if (!db) return SEED_SERVICES;

  try {
    await ensureSeeded(
      db,
      "services",
      "servicesSeeded",
      SEED_SERVICES as unknown as Array<{ id: string } & Record<string, unknown>>
    );
    const snap = await db.collection("services").orderBy("order", "asc").get();
    if (snap.empty) return SEED_SERVICES;
    return snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<ServiceSolution, "id">),
    }));
  } catch {
    return SEED_SERVICES;
  }
});

export const getServiceBySlug = cache(
  async (slug: string): Promise<ServiceSolution | null> => {
    const services = await getServices();
    return services.find((s) => s.slug === slug) ?? null;
  }
);

export const getIndustries = cache(async (): Promise<IndustryItem[]> => {
  const { db } = getFirebaseAdmin();
  if (!db) return SEED_INDUSTRIES;

  try {
    const snap = await db.collection("industries").orderBy("order", "asc").get();
    if (snap.empty) return SEED_INDUSTRIES;
    return snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<IndustryItem, "id">),
    }));
  } catch {
    return SEED_INDUSTRIES;
  }
});

export const getProjects = cache(async (): Promise<ProjectCaseStudy[]> => {
  const { db } = getFirebaseAdmin();
  if (!db) return SEED_PROJECTS;

  try {
    const snap = await db
      .collection("projects")
      .orderBy("createdAt", "desc")
      .get();
    if (snap.empty) return SEED_PROJECTS;
    return snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<ProjectCaseStudy, "id">),
    }));
  } catch {
    return SEED_PROJECTS;
  }
});

export const getFaqs = cache(async (): Promise<FaqItem[]> => {
  const { db } = getFirebaseAdmin();
  if (!db) return SEED_FAQS;

  try {
    await ensureSeeded(
      db,
      "faqs",
      "faqsSeeded",
      SEED_FAQS as unknown as Array<{ id: string } & Record<string, unknown>>
    );
    const snap = await db.collection("faqs").orderBy("order", "asc").get();
    if (snap.empty) return SEED_FAQS;
    return snap.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<FaqItem, "id">),
    }));
  } catch {
    return SEED_FAQS;
  }
});
