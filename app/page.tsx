import { auth } from "@/auth";
import {
  Sparkles,
  ArrowRight,
  Briefcase,
  BrainCircuit,
  FileCheck,
  History,
  TrendingUp,
  FileText,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/20">
                <Sparkles className="h-5 w-5 animate-pulse-subtle" />
              </div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
                JobPilot AI
              </span>
            </div>
            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/95 transition-all hover:scale-[1.02]"
                >
                  Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/95 transition-all hover:scale-[1.02]"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 sm:pb-24 lg:pt-32 lg:pb-32">
        {/* Glow decorative background elements */}
        <div className="absolute top-1/4 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary animate-pulse-subtle">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Next-Gen AI Resume & Application Platform</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.15]">
            Land Your Dream Job with{" "}
            <span className="bg-gradient-to-r from-primary via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              AI Tailored
            </span>{" "}
            Resumes
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
            Track applications, run detailed ATS audits against job descriptions, and seamlessly tailor your LaTeX resume bullets in seconds—without breaking formatting.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all hover:scale-[1.02]"
              >
                Go to Dashboard
                <ArrowRight className="h-5 w-5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all hover:scale-[1.02]"
                >
                  Create Free Account
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-8 py-4 text-base font-bold text-foreground hover:bg-muted/50 transition-all shadow-sm"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>

          {/* Quick value props */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-primary" />
              No Credit Card Required
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-primary" />
              Instant LaTeX-to-PDF Conversion
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4.5 w-4.5 text-primary" />
              Detailed ATS Score Analysis
            </span>
          </div>
        </div>
      </section>

      {/* Core Features Showcase Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Everything you need to automate your job hunt
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            JobPilot AI packs advanced tracking, scoring, and editing tools to optimize every step of your job search process.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm hover-glow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Job Application Tracker</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Say goodbye to messy spreadsheets. Keep track of all applications, interview stages, job details, and notes in one unified SaaS workspace.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm hover-glow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
              <BrainCircuit className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground">AI ATS Analyzer</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Verify compatibility before applying. Upload a LaTeX resume, paste the job description, and instantly receive match score, missing keywords, and structured improvement feedback.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm hover-glow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground">AI LaTeX Resume Tailor</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Inject keywords and rewrite work summaries specifically matching job requirements. Our tailor alters content while keeping your precise template structure and layout untouched.
            </p>
          </div>

          {/* Card 4 */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm hover-glow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
              <History className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Version Control</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Maintain a log of all modifications. View previous iterations, copy LaTeX source files, download compiled versions, and associate specific resumes with distinct job tracking cards.
            </p>
          </div>

          {/* Card 5 */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm hover-glow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground">LaTeX to PDF Compilation</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Instantly preview modified versions inside the browser. Compile and export tailored documents to clean, shareable PDF formats in one-click.
            </p>
          </div>

          {/* Card 6 */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm hover-glow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-6">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Conversion Analytics</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Track your search metrics. Monitor conversion rates, interview invitation frequencies, success statistics, and application distributions categorized by status.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} JobPilot AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
