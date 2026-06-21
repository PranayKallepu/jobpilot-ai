"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteApplication } from "@/lib/actions/applications";
import { JobPortalEnum, JobStatusEnum } from "@/lib/validations/application";
import {
  Search,
  Filter,
  Plus,
  Building2,
  Calendar,
  ExternalLink,
  Edit2,
  Trash2,
  SlidersHorizontal,
  ChevronRight,
  Briefcase,
  AlertCircle,
  Loader2
} from "lucide-react";
import Link from "next/link";

interface Application {
  id: string;
  company: string;
  role: string;
  jobPortal: string | null;
  status: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface DashboardContentProps {
  initialApplications: Application[];
  userName: string | null;
  userEmail: string | null;
  onSignOut: () => void;
}

const statusColors: Record<string, { bg: string; text: string }> = {
  Applied: { bg: "bg-blue-50 dark:bg-blue-950/30", text: "text-blue-700 dark:text-blue-300" },
  Reviewed: { bg: "bg-purple-50 dark:bg-purple-950/30", text: "text-purple-700 dark:text-purple-300" },
  "In Progress": { bg: "bg-amber-50 dark:bg-amber-950/30", text: "text-amber-700 dark:text-amber-300" },
  "Interview Scheduled": { bg: "bg-indigo-50 dark:bg-indigo-950/30", text: "text-indigo-700 dark:text-indigo-300" },
  "Offer Received": { bg: "bg-emerald-50 dark:bg-emerald-950/30", text: "text-emerald-700 dark:text-emerald-300" },
  Hired: { bg: "bg-green-50 dark:bg-green-950/30", text: "text-green-700 dark:text-green-300" },
  Rejected: { bg: "bg-rose-50 dark:bg-rose-950/30", text: "text-rose-700 dark:text-rose-300" },
  Cancelled: { bg: "bg-zinc-100 dark:bg-zinc-800/40", text: "text-zinc-600 dark:text-zinc-400" },
};

export default function DashboardContent({
  initialApplications,
  userName,
  userEmail,
  onSignOut,
}: DashboardContentProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [portalFilter, setPortalFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "company_asc" | "company_desc">("newest");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this application?")) return;

    setDeletingId(id);
    startTransition(async () => {
      const result = await deleteApplication(id);
      setDeletingId(null);
      if (result.success) {
        router.refresh();
      } else {
        alert(result.error || "Failed to delete application");
      }
    });
  };

  // Client-side search, filter and sort for instant response
  const filteredApplications = initialApplications
    .filter((app) => {
      const matchesSearch =
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        app.role.toLowerCase().includes(search.toLowerCase()) ||
        (app.notes && app.notes.toLowerCase().includes(search.toLowerCase()));

      const matchesStatus = statusFilter === "ALL" || app.status === statusFilter;
      const matchesPortal = portalFilter === "ALL" || app.jobPortal === portalFilter;

      return matchesSearch && matchesStatus && matchesPortal;
    })
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === "company_asc") {
        return a.company.localeCompare(b.company);
      }
      if (sortBy === "company_desc") {
        return b.company.localeCompare(a.company);
      }
      return 0;
    });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Header */}
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Welcome, {userName || "Job Seeker"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{userEmail}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/applications/new"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/95"
          >
            <Plus className="h-4.5 w-4.5" />
            Add Application
          </Link>
          <button
            onClick={onSignOut}
            className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted/50 transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Filter Controls Panel */}
      <div className="mb-8 rounded-2xl border border-border bg-card p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by company, role, or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border bg-background py-2.5 pr-4 pl-9 text-sm text-foreground placeholder-muted-foreground transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Filters and Sorting dropdowns */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-[600px]">
            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-border bg-background py-2.5 px-3.5 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="ALL">All Statuses</option>
                {JobStatusEnum.options.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Portal Filter */}
            <div className="relative">
              <select
                value={portalFilter}
                onChange={(e) => setPortalFilter(e.target.value)}
                className="w-full rounded-xl border border-border bg-background py-2.5 px-3.5 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="ALL">All Portals</option>
                {JobPortalEnum.options.map((portal) => (
                  <option key={portal} value={portal}>
                    {portal}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full rounded-xl border border-border bg-background py-2.5 px-3.5 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="newest">Applied: Newest</option>
                <option value="oldest">Applied: Oldest</option>
                <option value="company_asc">Company: A to Z</option>
                <option value="company_desc">Company: Z to A</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Applications list */}
      {filteredApplications.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-12 text-center shadow-sm">
          <div className="rounded-full bg-primary/10 p-4 text-primary mb-4 animate-pulse-subtle">
            <Briefcase className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-foreground">No applications found</h3>
          <p className="mt-1 text-sm text-muted-foreground max-w-sm">
            {initialApplications.length === 0
              ? "Get started by adding your first job application details."
              : "Try adjusting your search terms or filters to find what you are looking for."}
          </p>
          {initialApplications.length === 0 && (
            <Link
              href="/dashboard/applications/new"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/95"
            >
              <Plus className="h-4.5 w-4.5" />
              Add Application
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredApplications.map((app) => {
            const statusConfig = statusColors[app.status] || {
              bg: "bg-muted",
              text: "text-muted-foreground",
            };

            return (
              <div
                key={app.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm hover-glow"
              >
                <div>
                  {/* Card Top: Company Info and Status */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/5 text-primary border border-primary/10">
                        <Building2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                          {app.company}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-0.5">{app.role}</p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ${statusConfig.bg} ${statusConfig.text}`}
                    >
                      {app.status}
                    </span>
                  </div>

                  {/* Card Middle: Portal & Date info */}
                  <div className="space-y-2 mb-4 border-t border-border pt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">Portal:</span>
                      <span>{app.jobPortal || "Other"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>
                        Applied:{" "}
                        {new Date(app.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Notes Preview if available */}
                  {app.notes && (
                    <p className="text-xs text-muted-foreground bg-muted/40 p-2.5 rounded-lg border border-border/50 line-clamp-2 mb-4">
                      {app.notes}
                    </p>
                  )}
                </div>

                {/* Card Actions */}
                <div className="flex items-center justify-between border-t border-border pt-4 mt-2">
                  <Link
                    href={`/dashboard/applications/${app.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    View details
                    <ChevronRight className="h-4 w-4" />
                  </Link>

                  <div className="flex items-center gap-1">
                    <Link
                      href={`/dashboard/applications/${app.id}/edit`}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                      title="Edit Application"
                    >
                      <Edit2 className="h-4.5 w-4.5" />
                    </Link>
                    <button
                      onClick={() => handleDelete(app.id)}
                      disabled={deletingId === app.id}
                      className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors disabled:opacity-50"
                      title="Delete Application"
                    >
                      {deletingId === app.id ? (
                        <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      ) : (
                        <Trash2 className="h-4.5 w-4.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
