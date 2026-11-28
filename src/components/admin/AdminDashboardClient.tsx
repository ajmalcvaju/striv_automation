"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  LayoutDashboard,
  Inbox,
  Package,
  Briefcase,
  FolderKanban,
  Image as ImageIcon,
  HelpCircle,
  Settings,
  LogOut,
  Search,
  Trash2,
  Pencil,
  Plus,
  Upload,
  Loader2,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import {
  getFirebaseClient,
  isFirebaseClientConfigured,
} from "@/lib/firebase/client";
import { StrivLogo } from "@/components/brand/StrivLogo";
import {
  Enquiry,
  EnquiryStatus,
  FaqItem,
  MediaAsset,
  Product,
  ProjectCaseStudy,
  ServiceSolution,
  SiteSettings,
} from "@/types";
import { cn, formatDate } from "@/lib/utils";

type AdminTab =
  | "overview"
  | "enquiries"
  | "products"
  | "services"
  | "projects"
  | "media"
  | "faqs"
  | "settings";

export function AdminDashboardClient() {
  const firebaseReady = isFirebaseClientConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(firebaseReady);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [loadingData, setLoadingData] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [services, setServices] = useState<ServiceSolution[]>([]);
  const [projects, setProjects] = useState<ProjectCaseStudy[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // Enquiry filter & selected detail
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [enquiryNotes, setEnquiryNotes] = useState("");
  const [enquiryStatus, setEnquiryStatus] = useState<EnquiryStatus>("new");

  // Add / Edit forms state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Gate Automation",
    shortDescription: "",
    description: "",
    image: "/images/product-gate-automation.jpg",
    variants: "",
    applications: "",
    highlights: "",
  });
  const [newService, setNewService] = useState({
    title: "",
    subtitle: "",
    shortDescription: "",
    description: "",
    image: "/images/product-shutter-motors.jpg",
    benefits: "",
    applications: "",
  });
  const [newProject, setNewProject] = useState({
    title: "",
    industry: "",
    location: "",
    image: "/images/hero-gate.jpg",
    overview: "",
    solutionImplemented: "",
    results: "",
  });
  const [newFaq, setNewFaq] = useState({
    category: "PRODUCTS",
    question: "",
    answer: "",
    featured: true,
  });

  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    if (!firebaseReady) {
      return;
    }
    const { auth } = getFirebaseClient();
    if (!auth) {
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsub();
  }, [firebaseReady]);

  const authFetch = useCallback(
    async (url: string, init?: RequestInit) => {
      if (!user) throw new Error("Not authenticated");
      const token = await user.getIdToken();
      return fetch(url, {
        ...init,
        cache: "no-store",
        headers: {
          ...(init?.headers || {}),
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
    },
    [user]
  );

  const loadAllData = useCallback(async () => {
    if (!user) return;
    setLoadingData(true);
    setApiError(null);
    try {
      const [enqRes, prodRes, servRes, projRes, faqRes, mediaRes, setRes] =
        await Promise.all([
          authFetch("/api/enquiries"),
          fetch("/api/products", { cache: "no-store" }),
          fetch("/api/services", { cache: "no-store" }),
          fetch("/api/projects", { cache: "no-store" }),
          fetch("/api/faqs", { cache: "no-store" }),
          authFetch("/api/media"),
          fetch("/api/settings", { cache: "no-store" }),
        ]);

      if (enqRes.ok) {
        setEnquiries((await enqRes.json()).enquiries || []);
      } else {
        const errBody = await enqRes.json().catch(() => ({}));
        setApiError(
          `Admin API error (${enqRes.status}): ${errBody.error || "Check Vercel environment variables and ADMIN_ALLOWED_EMAILS."}`
        );
      }
      if (prodRes.ok) setProducts((await prodRes.json()).products || []);
      if (servRes.ok) setServices((await servRes.json()).services || []);
      if (projRes.ok) setProjects((await projRes.json()).projects || []);
      if (faqRes.ok) setFaqs((await faqRes.json()).faqs || []);
      if (mediaRes.ok) setMedia((await mediaRes.json()).media || []);
      if (setRes.ok) setSettings((await setRes.json()).settings || null);
    } catch (err) {
      console.error("Failed loading admin data:", err);
      setApiError("Failed to connect to admin API. Check server logs.");
      notify("Failed to load some admin datasets. Check Firebase Admin configuration.");
    } finally {
      setLoadingData(false);
    }
  }, [user, authFetch]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    const run = async () => {
      if (!cancelled) {
        await loadAllData();
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [user, loadAllData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const { auth } = getFirebaseClient();
    if (!auth) {
      setLoginError("Firebase client environment variables are not configured.");
      return;
    }
    setSigningIn(true);
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
    } catch {
      setLoginError("Invalid email or password, or user does not exist.");
    } finally {
      setSigningIn(false);
    }
  }

  async function handleLogout() {
    const { auth } = getFirebaseClient();
    if (auth) await signOut(auth);
  }

  // Signed Cloudinary upload helper
  async function handleCloudinaryUpload(
    file: File,
    onSuccess?: (url: string) => void
  ) {
    setUploadingMedia(true);
    try {
      const signRes = await authFetch("/api/media/sign", {
        method: "POST",
        body: JSON.stringify({ folder: "striv-automation" }),
      });
      const signData = await signRes.json();
      if (!signRes.ok) {
        notify(signData.error || "Cloudinary signing failed.");
        return;
      }

      const resourceType = file.type.startsWith("video/") ? "video" : "image";
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signData.apiKey);
      formData.append("timestamp", String(signData.timestamp));
      formData.append("signature", signData.signature);
      formData.append("folder", signData.folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${signData.cloudName}/${resourceType}/upload`,
        { method: "POST", body: formData }
      );
      const uploaded = await uploadRes.json();
      if (!uploadRes.ok || !uploaded.secure_url) {
        notify(uploaded.error?.message || "Cloudinary upload failed.");
        return;
      }

      await authFetch("/api/media", {
        method: "POST",
        body: JSON.stringify({
          publicId: uploaded.public_id,
          url: uploaded.secure_url,
          resourceType,
          format: uploaded.format,
          width: uploaded.width,
          height: uploaded.height,
          bytes: uploaded.bytes,
          folder: signData.folder,
          alt: file.name,
        }),
      });

      notify("Media uploaded to Cloudinary.");
      onSuccess?.(uploaded.secure_url);
      loadAllData();
    } catch {
      notify("Upload failed. Verify Cloudinary credentials.");
    } finally {
      setUploadingMedia(false);
    }
  }

  // Filtered enquiries
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.solution.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [enquiries, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === "new").length,
      pending: enquiries.filter(
        (e) => e.status === "new" || e.status === "in_progress"
      ).length,
      products: products.length,
    };
  }, [enquiries, products]);

  // Auth loading state
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#0088E0]" />
      </div>
    );
  }

  // Login screen
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl ring-1 ring-[#E5E3DB]">
          <div className="flex justify-center">
            <StrivLogo variant="dark" />
          </div>
          <h1 className="mt-6 text-center text-2xl font-bold text-[#0A2240]">
            Admin Portal Sign In
          </h1>
          <p className="mt-1.5 text-center text-sm text-slate-600">
            Authorized STRIV Automation administrators only.
          </p>

          {!firebaseReady && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <p className="font-semibold">Firebase not configured yet</p>
                <p className="mt-1">
                  Add your Firebase Client &amp; Admin keys in <code>.env.local</code>{" "}
                  (see <code>.env.example</code>) to enable admin authentication and
                  Firestore management.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="infostrivautomation@gmail.com"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#0088E0] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#0088E0] focus:outline-none"
              />
            </div>

            {loginError && (
              <p className="text-xs font-medium text-rose-600">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={signingIn || !firebaseReady}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A2240] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0088E0] disabled:opacity-50"
            >
              {signingIn && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-slate-500 hover:text-[#0088E0]"
            >
              ← Return to STRIV Automation Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "enquiries", label: "Enquiries", icon: Inbox },
    { id: "products", label: "Products", icon: Package },
    { id: "services", label: "Solutions", icon: Briefcase },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "media", label: "Media", icon: ImageIcon },
    { id: "faqs", label: "FAQs", icon: HelpCircle },
    { id: "settings", label: "Settings & SEO", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full border-b border-[#E5E3DB] bg-white lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between px-6 py-5 lg:block">
          <StrivLogo variant="dark" compact />
          <p className="mt-1 hidden text-[11px] font-medium text-slate-500 lg:block">
            B2B Admin Console
          </p>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-4 lg:pb-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  tab === item.id
                    ? "bg-[#0A2240] text-white"
                    : "text-slate-600 hover:bg-[#F5F4EF] hover:text-[#0A2240]"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="hidden border-t border-[#E5E3DB] p-4 lg:block">
          <p className="truncate text-xs text-slate-500">{user.email}</p>
          <div className="mt-3 flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Site <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10">
        {toast && (
          <div className="fixed right-6 top-6 z-50 rounded-xl bg-[#0A2240] px-4 py-3 text-sm font-medium text-white shadow-lg">
            {toast}
          </div>
        )}

        {apiError && (
          <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <div>
              <p className="font-semibold">Unable to fetch protected admin data</p>
              <p className="mt-0.5 text-xs">{apiError}</p>
            </div>
          </div>
        )}

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold capitalize text-[#0A2240]">
              {tab === "settings" ? "Site & SEO Settings" : tab}
            </h1>
            <p className="text-sm text-slate-500">
              Manage STRIV Automation B2B leads, catalogue, and content.
            </p>
          </div>
          {loadingData && (
            <span className="inline-flex items-center gap-2 text-xs text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-[#0088E0]" />
              Syncing...
            </span>
          )}
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Enquiries", value: stats.total },
                { label: "New Enquiries", value: stats.newCount },
                { label: "Pending Follow-up", value: stats.pending },
                { label: "Catalog Products", value: stats.products },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB]"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {kpi.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-[#0A2240]">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB]">
              <h2 className="text-base font-bold text-[#0A2240]">
                Recent Enquiries
              </h2>
              {enquiries.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">
                  No enquiries submitted yet.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-slate-100">
                  {enquiries.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#0A2240]">
                          {item.companyName} — {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.solution} · {item.phone} ·{" "}
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedEnquiry(item);
                          setEnquiryNotes(item.notes || "");
                          setEnquiryStatus(item.status);
                          setTab("enquiries");
                        }}
                        className="rounded-lg bg-[#F5F4EF] px-3 py-1.5 text-xs font-semibold text-[#0A2240] hover:bg-[#0088E0] hover:text-white"
                      >
                        Inspect
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl bg-white p-5 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-7">
              <div className="flex flex-wrap gap-3">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search company, name, email, solution..."
                    className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-[#0088E0] focus:outline-none"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="quoted">Quoted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div className="mt-4 divide-y divide-slate-100">
                {filteredEnquiries.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">
                    No matching enquiries found.
                  </p>
                ) : (
                  filteredEnquiries.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedEnquiry(item);
                        setEnquiryNotes(item.notes || "");
                        setEnquiryStatus(item.status);
                      }}
                      className={cn(
                        "flex w-full items-start justify-between gap-3 py-3.5 text-left transition-colors hover:bg-slate-50",
                        selectedEnquiry?.id === item.id && "bg-[#F5F4EF]/70 px-2 rounded-xl"
                      )}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0A2240]">
                          {item.companyName}
                        </p>
                        <p className="text-xs text-slate-600">
                          {item.name} · {item.solution}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#F5F4EF] px-2.5 py-1 text-[11px] font-semibold uppercase text-[#0A2240]">
                        {item.status.replace("_", " ")}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-5">
              {selectedEnquiry ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#0A2240]">
                        {selectedEnquiry.companyName}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {selectedEnquiry.name} · {selectedEnquiry.industry}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!confirm("Delete this enquiry permanently?")) return;
                        const res = await authFetch(
                          `/api/enquiries?id=${selectedEnquiry.id}`,
                          { method: "DELETE" }
                        );
                        if (res.ok) {
                          notify("Enquiry deleted.");
                          setSelectedEnquiry(null);
                          loadAllData();
                        }
                      }}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="space-y-1.5 rounded-xl bg-[#F5F4EF] p-4 text-xs text-slate-700">
                    <p>
                      <strong>Email:</strong> {selectedEnquiry.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {selectedEnquiry.phone}
                    </p>
                    <p>
                      <strong>Solution:</strong> {selectedEnquiry.solution}
                    </p>
                    <p className="pt-2">
                      <strong>Project Details:</strong>
                      <br />
                      {selectedEnquiry.description}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Status
                    </label>
                    <select
                      value={enquiryStatus}
                      onChange={(e) =>
                        setEnquiryStatus(e.target.value as EnquiryStatus)
                      }
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="quoted">Quoted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Internal Notes
                    </label>
                    <textarea
                      rows={4}
                      value={enquiryNotes}
                      onChange={(e) => setEnquiryNotes(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm"
                      placeholder="Add quotation reference or follow-up notes..."
                    />
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      const res = await authFetch("/api/enquiries", {
                        method: "PATCH",
                        body: JSON.stringify({
                          id: selectedEnquiry.id,
                          status: enquiryStatus,
                          notes: enquiryNotes,
                        }),
                      });
                      if (res.ok) {
                        notify("Enquiry updated.");
                        loadAllData();
                      }
                    }}
                    className="w-full rounded-xl bg-[#0088E0] py-2.5 text-sm font-semibold text-white hover:bg-[#0073BE]"
                  >
                    Save Updates
                  </button>
                </div>
              ) : (
                <p className="py-12 text-center text-sm text-slate-500">
                  Select an enquiry from the list to view details and update its
                  status.
                </p>
              )}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await authFetch("/api/products", {
                  method: editingProductId ? "PATCH" : "POST",
                  body: JSON.stringify({
                    ...(editingProductId ? { id: editingProductId } : {}),
                    name: newProduct.name,
                    category: newProduct.category,
                    shortDescription: newProduct.shortDescription,
                    description: newProduct.description,
                    image: newProduct.image,
                    variants: newProduct.variants
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                    applications: newProduct.applications
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                    highlights: newProduct.highlights
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  }),
                });
                if (res.ok) {
                  notify(editingProductId ? "Product updated." : "Product added.");
                  setEditingProductId(null);
                  setNewProduct({
                    name: "",
                    category: "Gate Automation",
                    shortDescription: "",
                    description: "",
                    image: "/images/product-gate-automation.jpg",
                    variants: "",
                    applications: "",
                    highlights: "",
                  });
                  loadAllData();
                } else {
                  const errData = await res.json().catch(() => ({}));
                  const detailMsg = errData?.details?.fieldErrors
                    ? Object.values(errData.details.fieldErrors)
                        .flat()
                        .join(", ")
                    : "";
                  notify(
                    detailMsg || errData.error || "Failed to save product."
                  );
                }
              }}
              className="space-y-3.5 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0A2240]">
                  {editingProductId ? (
                    <>
                      <Pencil className="h-4 w-4 text-[#0088E0]" /> Edit Product
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-[#0088E0]" /> Add Product
                    </>
                  )}
                </h2>
                {editingProductId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setNewProduct({
                        name: "",
                        category: "Gate Automation",
                        shortDescription: "",
                        description: "",
                        image: "/images/product-gate-automation.jpg",
                        variants: "",
                        applications: "",
                        highlights: "",
                      });
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0A2240]"
                  >
                    Cancel
                  </button>
                )}
              </div>
              <input
                required
                placeholder="Product name"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Category"
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, category: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Image URL (or upload below)"
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F5F4EF] px-3 py-2 text-xs font-semibold text-[#0A2240]">
                <Upload className="h-3.5 w-3.5" />
                {uploadingMedia ? "Uploading..." : "Upload Product Image"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleCloudinaryUpload(file, (url) =>
                        setNewProduct((p) => ({ ...p, image: url }))
                      );
                    }
                  }}
                />
              </label>
              <textarea
                required
                rows={2}
                placeholder="Short description"
                value={newProduct.shortDescription}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    shortDescription: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Full description"
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, description: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <input
                placeholder="Variants (comma separated)"
                value={newProduct.variants}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, variants: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Applications (one per line)"
                value={newProduct.applications}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, applications: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Highlights (one per line)"
                value={newProduct.highlights}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, highlights: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0A2240] py-2.5 text-sm font-semibold text-white hover:bg-[#0088E0]"
              >
                {editingProductId ? "Update Product" : "Save Product"}
              </button>
            </form>

            <div className="space-y-3 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-[#0A2240]">
                  Products ({products.length})
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    const res = await authFetch("/api/products", {
                      method: "POST",
                      body: JSON.stringify({ action: "seed" }),
                    });
                    const data = await res.json().catch(() => ({}));
                    if (res.ok) {
                      notify(
                        data.message ||
                          "All 5 core STRIV products imported into Firestore."
                      );
                      loadAllData();
                    } else {
                      notify(data.error || "Failed to import core products.");
                    }
                  }}
                  className="rounded-xl bg-[#F5F4EF] px-3.5 py-2 text-xs font-semibold text-[#0A2240] transition-colors hover:bg-[#0088E0] hover:text-white"
                >
                  Import 5 Core Products to Firestore
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0A2240]">
                        {p.name}
                      </p>
                      <p className="text-xs text-slate-500">{p.category}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Edit ${p.name}`}
                        onClick={() => {
                          setEditingProductId(p.id);
                          setNewProduct({
                            name: p.name || "",
                            category: p.category || "Gate Automation",
                            shortDescription: p.shortDescription || "",
                            description: p.description || "",
                            image: p.image || "/images/product-gate-automation.jpg",
                            variants: (p.variants || []).join(", "),
                            applications: (p.applications || []).join("\n"),
                            highlights: (p.highlights || []).join("\n"),
                          });
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:bg-[#F5F4EF] hover:text-[#0088E0]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${p.name}`}
                        onClick={async () => {
                          if (!confirm(`Delete ${p.name}?`)) return;
                          const res = await authFetch(`/api/products?id=${p.id}`, {
                            method: "DELETE",
                          });
                          if (res.ok) {
                            if (editingProductId === p.id) setEditingProductId(null);
                            notify("Product deleted.");
                            loadAllData();
                          }
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {tab === "services" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await authFetch("/api/services", {
                  method: editingServiceId ? "PATCH" : "POST",
                  body: JSON.stringify({
                    ...(editingServiceId ? { id: editingServiceId } : {}),
                    title: newService.title,
                    subtitle: newService.subtitle,
                    shortDescription: newService.shortDescription,
                    description: newService.description,
                    image: newService.image,
                    benefits: newService.benefits
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                    applications: newService.applications
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  }),
                });
                if (res.ok) {
                  notify(editingServiceId ? "Solution updated." : "Solution added.");
                  setEditingServiceId(null);
                  setNewService({
                    title: "",
                    subtitle: "",
                    shortDescription: "",
                    description: "",
                    image: "/images/product-shutter-motors.jpg",
                    benefits: "",
                    applications: "",
                  });
                  loadAllData();
                } else {
                  const errData = await res.json().catch(() => ({}));
                  notify(errData.error || "Failed to save solution.");
                }
              }}
              className="space-y-3.5 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0A2240]">
                  {editingServiceId ? (
                    <>
                      <Pencil className="h-4 w-4 text-[#0088E0]" /> Edit Solution
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-[#0088E0]" /> Add Solution
                    </>
                  )}
                </h2>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingServiceId(null);
                      setNewService({
                        title: "",
                        subtitle: "",
                        shortDescription: "",
                        description: "",
                        image: "/images/product-shutter-motors.jpg",
                        benefits: "",
                        applications: "",
                      });
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0A2240]"
                  >
                    Cancel
                  </button>
                )}
              </div>
              <input
                required
                placeholder="Solution title"
                value={newService.title}
                onChange={(e) =>
                  setNewService({ ...newService, title: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Subtitle"
                value={newService.subtitle}
                onChange={(e) =>
                  setNewService({ ...newService, subtitle: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Image URL"
                value={newService.image}
                onChange={(e) =>
                  setNewService({ ...newService, image: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={2}
                placeholder="Short description"
                value={newService.shortDescription}
                onChange={(e) =>
                  setNewService({
                    ...newService,
                    shortDescription: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Full description"
                value={newService.description}
                onChange={(e) =>
                  setNewService({ ...newService, description: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Benefits (one per line)"
                value={newService.benefits}
                onChange={(e) =>
                  setNewService({ ...newService, benefits: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Applications (one per line)"
                value={newService.applications}
                onChange={(e) =>
                  setNewService({ ...newService, applications: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0A2240] py-2.5 text-sm font-semibold text-white hover:bg-[#0088E0]"
              >
                {editingServiceId ? "Update Solution" : "Save Solution"}
              </button>
            </form>

            <div className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-[#0A2240]">
                  Solutions ({services.length})
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    const res = await authFetch("/api/services", {
                      method: "POST",
                      body: JSON.stringify({ action: "seed" }),
                    });
                    const data = await res.json().catch(() => ({}));
                    if (res.ok) {
                      notify(
                        data.message ||
                          "All 4 core solutions imported into Firestore."
                      );
                      loadAllData();
                    } else {
                      notify(data.error || "Failed to import core solutions.");
                    }
                  }}
                  className="rounded-xl bg-[#F5F4EF] px-3.5 py-2 text-xs font-semibold text-[#0A2240] transition-colors hover:bg-[#0088E0] hover:text-white"
                >
                  Import 4 Core Solutions to Firestore
                </button>
              </div>
              <div className="mt-3 divide-y divide-slate-100">
                {services.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0A2240]">
                        {s.title}
                      </p>
                      <p className="text-xs text-slate-500">{s.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Edit ${s.title}`}
                        onClick={() => {
                          setEditingServiceId(s.id);
                          setNewService({
                            title: s.title || "",
                            subtitle: s.subtitle || "",
                            shortDescription: s.shortDescription || "",
                            description: s.description || "",
                            image: s.image || "/images/product-shutter-motors.jpg",
                            benefits: (s.benefits || []).join("\n"),
                            applications: (s.applications || []).join("\n"),
                          });
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:bg-[#F5F4EF] hover:text-[#0088E0]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${s.title}`}
                        onClick={async () => {
                          if (!confirm(`Delete ${s.title}?`)) return;
                          const res = await authFetch(`/api/services?id=${s.id}`, {
                            method: "DELETE",
                          });
                          if (res.ok) {
                            if (editingServiceId === s.id) setEditingServiceId(null);
                            notify("Solution deleted.");
                            loadAllData();
                          }
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await authFetch("/api/projects", {
                  method: editingProjectId ? "PATCH" : "POST",
                  body: JSON.stringify({
                    ...(editingProjectId ? { id: editingProjectId } : {}),
                    title: newProject.title,
                    industry: newProject.industry,
                    location: newProject.location,
                    image: newProject.image,
                    overview: newProject.overview,
                    solutionImplemented: newProject.solutionImplemented,
                    results: newProject.results
                      .split("\n")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  }),
                });
                if (res.ok) {
                  notify(
                    editingProjectId
                      ? "Project updated."
                      : "Project case study published."
                  );
                  setEditingProjectId(null);
                  setNewProject({
                    title: "",
                    industry: "",
                    location: "",
                    image: "/images/hero-gate.jpg",
                    overview: "",
                    solutionImplemented: "",
                    results: "",
                  });
                  loadAllData();
                } else {
                  const errData = await res.json().catch(() => ({}));
                  notify(errData.error || "Failed to save project.");
                }
              }}
              className="space-y-3.5 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0A2240]">
                  {editingProjectId ? (
                    <>
                      <Pencil className="h-4 w-4 text-[#0088E0]" /> Edit Project
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-[#0088E0]" /> Publish Verified Project
                    </>
                  )}
                </h2>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjectId(null);
                      setNewProject({
                        title: "",
                        industry: "",
                        location: "",
                        image: "/images/hero-gate.jpg",
                        overview: "",
                        solutionImplemented: "",
                        results: "",
                      });
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0A2240]"
                  >
                    Cancel
                  </button>
                )}
              </div>
              <input
                required
                placeholder="Project title"
                value={newProject.title}
                onChange={(e) =>
                  setNewProject({ ...newProject, title: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Industry (e.g. Commercial, Hospitality)"
                value={newProject.industry}
                onChange={(e) =>
                  setNewProject({ ...newProject, industry: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                placeholder="Location (optional)"
                value={newProject.location}
                onChange={(e) =>
                  setNewProject({ ...newProject, location: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Project Image URL"
                value={newProject.image}
                onChange={(e) =>
                  setNewProject({ ...newProject, image: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Project overview"
                value={newProject.overview}
                onChange={(e) =>
                  setNewProject({ ...newProject, overview: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Solution implemented"
                value={newProject.solutionImplemented}
                onChange={(e) =>
                  setNewProject({
                    ...newProject,
                    solutionImplemented: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Verified results (one per line, optional)"
                value={newProject.results}
                onChange={(e) =>
                  setNewProject({ ...newProject, results: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0A2240] py-2.5 text-sm font-semibold text-white hover:bg-[#0088E0]"
              >
                {editingProjectId ? "Update Project" : "Publish Project"}
              </button>
            </form>

            <div className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-7">
              <h2 className="text-base font-bold text-[#0A2240]">
                Published Projects ({projects.length})
              </h2>
              {projects.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">
                  No verified projects published yet.
                </p>
              ) : (
                <div className="mt-3 divide-y divide-slate-100">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0A2240]">
                          {p.title}
                        </p>
                        <p className="text-xs text-slate-500">{p.industry}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={`Edit ${p.title}`}
                          onClick={() => {
                            setEditingProjectId(p.id);
                            setNewProject({
                              title: p.title || "",
                              industry: p.industry || "",
                              location: p.location || "",
                              image: p.image || "/images/hero-gate.jpg",
                              overview: p.overview || "",
                              solutionImplemented: p.solutionImplemented || "",
                              results: (p.results || []).join("\n"),
                            });
                          }}
                          className="rounded-lg p-2 text-slate-400 hover:bg-[#F5F4EF] hover:text-[#0088E0]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${p.title}`}
                          onClick={async () => {
                            if (!confirm(`Delete ${p.title}?`)) return;
                            const res = await authFetch(
                              `/api/projects?id=${p.id}`,
                              { method: "DELETE" }
                            );
                            if (res.ok) {
                              if (editingProjectId === p.id) setEditingProjectId(null);
                              notify("Project deleted.");
                              loadAllData();
                            }
                          }}
                          className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* MEDIA TAB */}
        {tab === "media" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB]">
              <div>
                <h2 className="text-base font-bold text-[#0A2240]">
                  Cloudinary Media Library
                </h2>
                <p className="text-xs text-slate-500">
                  Upload images or videos via signed Cloudinary requests.
                  Metadata is synced to Firestore.
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0088E0] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0073BE]">
                <Upload className="h-4 w-4" />
                {uploadingMedia ? "Uploading..." : "Upload Asset"}
                <input
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleCloudinaryUpload(file);
                  }}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {media.map((asset) => (
                <div
                  key={asset.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-[#E5E3DB]"
                >
                  <div className="aspect-[4/3] bg-slate-100">
                    {asset.resourceType === "video" ? (
                      <video
                        src={asset.url}
                        className="h-full w-full object-cover"
                        controls
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={asset.url}
                        alt={asset.alt || "Uploaded asset"}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between p-3">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(asset.url);
                        setCopiedId(asset.id);
                        setTimeout(() => setCopiedId(null), 1500);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2240] hover:text-[#0088E0]"
                    >
                      {copiedId === asset.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      Copy URL
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!confirm("Delete media asset?")) return;
                        const res = await authFetch(`/api/media?id=${asset.id}`, {
                          method: "DELETE",
                        });
                        if (res.ok) {
                          notify("Media deleted.");
                          loadAllData();
                        }
                      }}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQS TAB */}
        {tab === "faqs" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await authFetch("/api/faqs", {
                  method: editingFaqId ? "PATCH" : "POST",
                  body: JSON.stringify({
                    ...(editingFaqId ? { id: editingFaqId } : {}),
                    ...newFaq,
                  }),
                });
                if (res.ok) {
                  notify(editingFaqId ? "FAQ updated." : "FAQ added.");
                  setEditingFaqId(null);
                  setNewFaq({
                    category: "PRODUCTS",
                    question: "",
                    answer: "",
                    featured: true,
                  });
                  loadAllData();
                } else {
                  const errData = await res.json().catch(() => ({}));
                  notify(errData.error || "Failed to save FAQ.");
                }
              }}
              className="space-y-3.5 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#0A2240]">
                  {editingFaqId ? (
                    <>
                      <Pencil className="h-4 w-4 text-[#0088E0]" /> Edit FAQ
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 text-[#0088E0]" /> Add FAQ
                    </>
                  )}
                </h2>
                {editingFaqId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFaqId(null);
                      setNewFaq({
                        category: "PRODUCTS",
                        question: "",
                        answer: "",
                        featured: true,
                      });
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0A2240]"
                  >
                    Cancel
                  </button>
                )}
              </div>
              <input
                required
                placeholder="Category (e.g. PRODUCTS, B2B & PARTNERSHIPS)"
                value={newFaq.category}
                onChange={(e) =>
                  setNewFaq({ ...newFaq, category: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="Question"
                value={newFaq.question}
                onChange={(e) =>
                  setNewFaq({ ...newFaq, question: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Answer"
                value={newFaq.answer}
                onChange={(e) =>
                  setNewFaq({ ...newFaq, answer: e.target.value })
                }
                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0A2240] py-2.5 text-sm font-semibold text-white hover:bg-[#0088E0]"
              >
                {editingFaqId ? "Update FAQ" : "Save FAQ"}
              </button>
            </form>

            <div className="rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-[#0A2240]">
                  FAQs ({faqs.length})
                </h2>
                <button
                  type="button"
                  onClick={async () => {
                    const res = await authFetch("/api/faqs", {
                      method: "POST",
                      body: JSON.stringify({ action: "seed" }),
                    });
                    const data = await res.json().catch(() => ({}));
                    if (res.ok) {
                      notify(
                        data.message || "All 9 core FAQs imported into Firestore."
                      );
                      loadAllData();
                    } else {
                      notify(data.error || "Failed to import core FAQs.");
                    }
                  }}
                  className="rounded-xl bg-[#F5F4EF] px-3.5 py-2 text-xs font-semibold text-[#0A2240] transition-colors hover:bg-[#0088E0] hover:text-white"
                >
                  Import 9 Core FAQs to Firestore
                </button>
              </div>
              <div className="mt-3 divide-y divide-slate-100">
                {faqs.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-start justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase text-[#0088E0]">
                        {f.category}
                      </p>
                      <p className="text-sm font-semibold text-[#0A2240]">
                        {f.question}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Edit FAQ`}
                        onClick={() => {
                          setEditingFaqId(f.id);
                          setNewFaq({
                            category: f.category || "PRODUCTS",
                            question: f.question || "",
                            answer: f.answer || "",
                            featured: f.featured ?? true,
                          });
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:bg-[#F5F4EF] hover:text-[#0088E0]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete FAQ`}
                        onClick={async () => {
                          if (!confirm("Delete FAQ?")) return;
                          const res = await authFetch(`/api/faqs?id=${f.id}`, {
                            method: "DELETE",
                          });
                          if (res.ok) {
                            if (editingFaqId === f.id) setEditingFaqId(null);
                            notify("FAQ deleted.");
                            loadAllData();
                          }
                        }}
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS & SEO TAB */}
        {tab === "settings" && settings && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await authFetch("/api/settings", {
                method: "PATCH",
                body: JSON.stringify(settings),
              });
              if (res.ok) {
                notify("Site & SEO settings saved.");
              } else {
                notify("Failed to save settings.");
              }
            }}
            className="max-w-3xl space-y-5 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-[#E5E3DB]"
          >
            <h2 className="text-base font-bold text-[#0A2240]">
              Homepage, Company &amp; SEO Configuration
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Company Name
                </label>
                <input
                  value={settings.companyName}
                  onChange={(e) =>
                    setSettings({ ...settings, companyName: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">
                  Email
                </label>
                <input
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Hero Title
              </label>
              <input
                value={settings.heroTitle}
                onChange={(e) =>
                  setSettings({ ...settings, heroTitle: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Hero Subtitle
              </label>
              <textarea
                rows={3}
                value={settings.heroSubtitle}
                onChange={(e) =>
                  setSettings({ ...settings, heroSubtitle: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Global SEO Title
              </label>
              <input
                value={settings.seoTitle}
                onChange={(e) =>
                  setSettings({ ...settings, seoTitle: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Global SEO Meta Description
              </label>
              <textarea
                rows={3}
                value={settings.seoDescription}
                onChange={(e) =>
                  setSettings({ ...settings, seoDescription: e.target.value })
                }
                className="mt-1 w-full rounded-xl border border-slate-200 p-3 text-sm"
              />
            </div>

            <button
              type="submit"
              className="rounded-xl bg-[#0088E0] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0073BE]"
            >
              Save Settings
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
