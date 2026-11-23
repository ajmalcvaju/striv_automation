# STRIV AUTOMATION — B2B Automation & Access Products Website

Production-ready B2B web platform for **STRIV AUTOMATION** (Kakkur, Calicut), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Firebase (Auth + Firestore + Admin SDK)**, and **Cloudinary**.

## Core Product Lines Covered
- **Gate Automation** (Sliding | Swing | Roller)
- **Shutter Motors**
- **Curtain Motors**
- **Digital Door Locks**
- **Zipscreen Automation**

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Firebase Client, Firebase Admin, and Cloudinary credentials:
   ```bash
   cp .env.example .env.local
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) for the public website and [http://localhost:3000/admin](http://localhost:3000/admin) for the Admin Portal.

## Firebase Setup
1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Email/Password** and create your admin user account.
3. Enable **Cloud Firestore** and deploy security rules & indexes from `firestore.rules` and `firestore.indexes.json`.
4. Add your admin email to `ADMIN_ALLOWED_EMAILS` in `.env.local` (and/or create a document in the `admins` collection with the admin's UID or email as the document ID).
5. Generate a **Service Account Private Key** under Project Settings → Service Accounts and add `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, and `FIREBASE_ADMIN_PRIVATE_KEY` to `.env.local`.

## Cloudinary Setup
1. Create a Cloudinary account at [cloudinary.com](https://cloudinary.com).
2. Add `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` to `.env.local`.
3. All uploads from `/admin` use server-signed Cloudinary requests (`/api/media/sign`) and store asset metadata in Firestore (`media` collection).

## Vercel Deployment
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository into [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example` in Vercel Project Settings → Environment Variables.
4. Deploy. Next.js will automatically generate static SEO pages, XML sitemap (`/sitemap.xml`), and `robots.txt`.
