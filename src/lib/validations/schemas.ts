import { z } from "zod";

export const enquiryCreateSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  companyName: z.string().trim().min(2, "Please enter your company or firm name").max(160),
  email: z.string().trim().email("Please enter a valid business email").max(160),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(24)
    .regex(/^[+\d\s()-]+$/, "Phone number contains invalid characters"),
  industry: z.string().trim().min(2, "Please select an industry").max(120),
  solution: z.string().trim().min(2, "Please select a solution or product").max(160),
  description: z
    .string()
    .trim()
    .min(10, "Please share a brief description of your project (at least 10 characters)")
    .max(2500),
  productName: z.string().trim().max(160).optional(),
  sourcePage: z.string().trim().max(200).optional(),
});

export const enquiryUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "in_progress", "quoted", "closed"]).optional(),
  notes: z.string().max(3000).optional(),
});

export const productSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120).optional(),
  name: z.string().trim().min(2, "Product name must be at least 2 characters").max(160),
  category: z.string().trim().min(2, "Category must be at least 2 characters").max(120),
  shortDescription: z.string().trim().min(2, "Short description is required").max(500),
  description: z.string().trim().min(2, "Full description is required").max(4000),
  image: z.string().trim().min(1, "Product image URL is required"),
  variants: z.array(z.string().trim().min(1)).optional(),
  applications: z.array(z.string().trim().min(1)).default([]),
  highlights: z.array(z.string().trim().min(1)).default([]),
  specifications: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        value: z.string().trim().min(1),
      })
    )
    .optional(),
  featured: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
  seoTitle: z.string().trim().max(160).optional(),
  seoDescription: z.string().trim().max(320).optional(),
});

export const serviceSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120).optional(),
  title: z.string().trim().min(2).max(160),
  subtitle: z.string().trim().min(2).max(200),
  shortDescription: z.string().trim().min(2).max(500),
  description: z.string().trim().min(2).max(4000),
  image: z.string().trim().min(1),
  benefits: z.array(z.string().trim().min(1)).default([]),
  applications: z.array(z.string().trim().min(1)).default([]),
  relatedProducts: z.array(z.string().trim().min(1)).optional(),
  featured: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
  seoTitle: z.string().trim().max(160).optional(),
  seoDescription: z.string().trim().max(320).optional(),
});

export const projectSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(2).max(120).optional(),
  title: z.string().trim().min(2).max(180),
  industry: z.string().trim().min(2).max(120),
  location: z.string().trim().max(160).optional(),
  image: z.string().trim().min(1),
  overview: z.string().trim().min(2).max(3000),
  solutionImplemented: z.string().trim().min(2).max(3000),
  results: z.array(z.string().trim().min(1)).optional(),
  featured: z.boolean().optional(),
});

export const faqSchema = z.object({
  id: z.string().optional(),
  category: z.string().trim().min(2).max(100),
  question: z.string().trim().min(3).max(300),
  answer: z.string().trim().min(2).max(3000),
  featured: z.boolean().optional(),
  order: z.number().int().min(0).optional(),
});

export const siteSettingsSchema = z.object({
  companyName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(220),
  phone: z.string().trim().min(6).max(30),
  phoneDisplay: z.string().trim().min(6).max(30),
  whatsappNumber: z.string().trim().min(6).max(30),
  email: z.string().trim().email(),
  address: z.string().trim().min(4).max(300),
  heroEyebrow: z.string().trim().min(2).max(120),
  heroTitle: z.string().trim().min(4).max(200),
  heroSubtitle: z.string().trim().min(10).max(500),
  seoTitle: z.string().trim().min(4).max(160),
  seoDescription: z.string().trim().min(10).max(320),
});

export const mediaCreateSchema = z.object({
  publicId: z.string().trim().min(1),
  url: z.string().url(),
  resourceType: z.enum(["image", "video"]).default("image"),
  format: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
  bytes: z.number().optional(),
  alt: z.string().max(240).optional(),
  folder: z.string().max(120).optional(),
});
