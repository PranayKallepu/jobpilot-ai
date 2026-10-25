"use client";

import { useState, useTransition, useRef } from "react";
import { useRouter } from "next/navigation";
import { analyzeResumeAction } from "@/lib/actions/analyzer";
import { ATSAnalysisResult } from "@/lib/gemini";
import {
  ArrowLeft,
  Upload,
  Sparkles,
  FileText,
  AlertCircle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  FileCode,
  Loader2,
  Layers,
  ArrowRight,
  RefreshCw,
  LayoutGrid,
  Check,
  Brain
} from "lucide-react";
import Link from "next/link";

interface AnalyzerClientProps {
  applicationId: string | null;
  initialJobDescription: string | null;
  initialCompany: string | null;
  initialRole: string | null;
}

export default function AnalyzerClient({
  applicationId,
  initialJobDescription,
  initialCompany,
  initialRole,
}: AnalyzerClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [latex, setLatex] = useState("");
  const [jobDescription, setJobDescription] = useState(initialJobDescription || "");
  const [resumeName, setResumeName] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Analysis result state
  const [analysis, setAnalysis] = useState<ATSAnalysisResult | null>(null);
  const [analysisId, setAnalysisId] = useState<string | null>(null);
  const [resumeVersionId, setResumeVersionId] = useState<string | null>(null);

  // Active tab state for report UI
  const [activeTab, setActiveTab] = useState<"skills" | "feedback" | "suggestions">("skills");

  // File Upload parser
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".tex")) {
      setError("Please upload a valid LaTeX file (.tex).");
      return;
    }

    setError(null);
    setFileName(file.name);
    if (!resumeName) {
      setResumeName(file.name.replace(".tex", ""));
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setLatex(content);
    };
    reader.onerror = () => {
      setError("Failed to read the file.");
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    if (!file.name.endsWith(".tex")) {
      setError("Please upload a valid LaTeX file (.tex).");
      return;
    }

    setError(null);
    setFileName(file.name);
    if (!resumeName) {
      setResumeName(file.name.replace(".tex", ""));
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setLatex(content);
    };
    reader.readAsText(file);
  };

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!latex.trim()) {
      setError("Please upload a LaTeX file or enter the LaTeX source code.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please enter the Job Description.");
      return;
    }

    startTransition(async () => {
      const result = await analyzeResumeAction(
        applicationId,
        latex,
        jobDescription,
        resumeName || undefined
      );

      if (result.success && result.data) {
        setAnalysis(result.data.analysisResult);
        setAnalysisId(result.data.analysisId);
        setResumeVersionId(result.data.resumeVersionId);
      } else {
        setError(result.error || "Failed to analyze resume. Please try again.");
      }
    });
  };

  const handleReset = () => {
    setAnalysis(null);
    setAnalysisId(null);
    setResumeVersionId(null);
    setLatex("");
    setFileName(null);
    setResumeName("");
    if (!initialJobDescription) setJobDescription("");
  };

  // Get score level coloring
  const getScoreColor = (score: number) => {
    if (score >= 80) return { text: "text-green-600 dark:text-green-400", border: "border-green-500", stroke: "#22c55e", bg: "bg-green-50 dark:bg-green-950/20" };
    if (score >= 60) return { text: "text-amber-600 dark:text-amber-400", border: "border-amber-500", stroke: "#f59e0b", bg: "bg-amber-50 dark:bg-amber-950/20" };
    return { text: "text-rose-600 dark:text-rose-400", border: "border-rose-500", stroke: "#f43f5e", bg: "bg-rose-50 dark:bg-rose-950/20" };
  };

  const scoreInfo = analysis ? getScoreColor(analysis.atsScore) : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Navigation Header */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href={applicationId ? `/dashboard/applications/${applicationId}` : "/dashboard"}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {applicationId ? "Back to Application" : "Back to Dashboard"}
        </Link>
      </div>

      {/* Hero section */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2.5">
          <Brain className="h-8 w-8 text-primary" />
          ATS Resume Analyzer
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {initialCompany && initialRole ? (
            <span>
              Analyzing resume for <strong className="text-foreground">{initialRole}</strong> at <strong className="text-foreground">{initialCompany}</strong>.
            </span>
          ) : (
            "Analyze and optimize your LaTeX resume against any job description."
          )}
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-xl bg-destructive/10 p-4 text-sm font-medium text-destructive flex items-start gap-3">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Step 1: Entry Form UI (Task 8) */}
      {!analysis ? (
        <form onSubmit={handleAnalyze} className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column: LaTeX Resume Input */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm hover-glow">
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <FileCode className="h-5 w-5 text-primary" />
                LaTeX Resume (.tex)
              </h2>

              {/* Drag and Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="group cursor-pointer rounded-xl border-2 border-dashed border-border p-8 text-center hover:border-primary/50 transition-colors bg-muted/10"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".tex"
                  className="hidden"
                />
                <Upload className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors mx-auto mb-3" />
                <p className="text-sm font-semibold text-foreground">
                  {fileName ? fileName : "Upload your resume.tex file"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Drag & drop your file or click to browse
                </p>
              </div>

              {/* Resume Name */}
              <div className="mt-4">
                <label htmlFor="resumeName" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Resume Name
                </label>
                <input
                  type="text"
                  id="resumeName"
                  value={resumeName}
                  onChange={(e) => setResumeName(e.target.value)}
                  placeholder="e.g. Frontend Engineer Resume"
                  className="mt-1.5 block w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* LaTeX Editor fallback */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="latex" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Or Paste LaTeX Source Code
                  </label>
                  {latex && (
                    <button
                      type="button"
                      onClick={() => { setLatex(""); setFileName(null); }}
                      className="text-xs font-medium text-destructive hover:underline"
                    >
                      Clear code
                    </button>
                  )}
                </div>
                <textarea
                  id="latex"
                  value={latex}
                  onChange={(e) => setLatex(e.target.value)}
                  rows={10}
                  placeholder="\documentclass{article}&#10;\begin{document}&#10;Hello World&#10;\end{document}"
                  className="block w-full font-mono text-xs rounded-lg border border-border bg-background/50 px-3.5 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-y"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Job Description Input */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm hover-glow flex flex-col h-full">
              <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Job Description
              </h2>

              <div className="flex-1 flex flex-col">
                <label htmlFor="jobDescription" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Copy-Paste Job Description Text
                </label>
                <textarea
                  id="jobDescription"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste details, requirements, core technologies, and role tasks..."
                  className="flex-1 block w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-y min-h-[300px]"
                />
              </div>

              <div className="pt-6 border-t border-border mt-6">
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary py-3 px-4 text-sm font-bold text-primary-foreground shadow shadow-primary/20 hover:bg-primary/95 transition-all hover:scale-[1.01] disabled:opacity-50"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" />
                      Analyzing Resume with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4.5 w-4.5" />
                      Run ATS Analysis
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        /* Step 2: Analysis Report UI (Task 9) */
        <div className="space-y-8 animate-fade-in">
          {/* Summary Dashboard Card */}
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm hover-glow">
            <div className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                {/* Score circle gauge */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-background border border-border shadow-inner">
                  <svg className="h-20 w-20 -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="transparent"
                      stroke="var(--border)"
                      strokeWidth="6"
                      className="opacity-25"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      fill="transparent"
                      stroke={scoreInfo?.stroke}
                      strokeWidth="6"
                      strokeDasharray={`${2 * Math.PI * 32}`}
                      strokeDashoffset={`${2 * Math.PI * 32 * (1 - analysis.atsScore / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-xl font-extrabold text-foreground">
                    {analysis.atsScore}%
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    ATS Audit Complete
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Your resume has a matching capability of{" "}
                    <strong className="text-foreground">{analysis.atsScore}%</strong>. A score of 80%+ is recommended.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
                >
                  <RefreshCw className="h-4 w-4" />
                  Analyze Again
                </button>
                <Link
                  href={`/dashboard/tailor?applicationId=${applicationId || ""}&resumeVersionId=${resumeVersionId || ""}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/95 transition-all hover:scale-[1.02]"
                >
                  Tailor Resume Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Detailed analysis breakdown */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left Column (2/3 width) - Tabbed Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tab Selector */}
              <div className="flex rounded-xl bg-muted/50 p-1 border border-border">
                <button
                  onClick={() => setActiveTab("skills")}
                  className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${
                    activeTab === "skills"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Skills & Keywords
                </button>
                <button
                  onClick={() => setActiveTab("feedback")}
                  className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${
                    activeTab === "feedback"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Section Feedback
                </button>
                <button
                  onClick={() => setActiveTab("suggestions")}
                  className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-all ${
                    activeTab === "suggestions"
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  General Suggestions
                </button>
              </div>

              {/* Tab 1: Skills & Keywords */}
              {activeTab === "skills" && (
                <div className="space-y-6">
                  {/* Matching Skills */}
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      Matching Skills ({analysis.matchingSkills.length})
                    </h3>
                    {analysis.matchingSkills.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No matching skills found.</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {analysis.matchingSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200/50 dark:border-green-900/30 px-3 py-1 text-xs font-semibold text-green-700 dark:text-green-300"
                          >
                            <Check className="h-3 w-3" />
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Missing Skills */}
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-rose-500" />
                      Missing Skills ({analysis.missingSkills.length})
                    </h3>
                    {analysis.missingSkills.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No missing skills detected.</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {analysis.missingSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center rounded-lg bg-rose-50 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/30 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Keywords analysis */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Missing Keywords */}
                    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                      <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wider text-muted-foreground">
                        Missing Keywords
                      </h4>
                      {analysis.missingKeywords.length === 0 ? (
                        <p className="text-sm text-muted-foreground">None</p>
                      ) : (
                        <ul className="space-y-1.5 text-sm text-foreground list-disc list-inside">
                          {analysis.missingKeywords.map((kw, idx) => (
                            <li key={idx} className="text-muted-foreground">
                              <span className="text-foreground">{kw}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Suggested Keywords */}
                    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                      <h4 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wider text-muted-foreground">
                        Suggested Keywords
                      </h4>
                      {analysis.suggestedKeywords.length === 0 ? (
                        <p className="text-sm text-muted-foreground">None</p>
                      ) : (
                        <ul className="space-y-1.5 text-sm text-foreground list-disc list-inside">
                          {analysis.suggestedKeywords.map((kw, idx) => (
                            <li key={idx} className="text-muted-foreground">
                              <span className="text-foreground">{kw}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Section Feedback */}
              {activeTab === "feedback" && (
                <div className="space-y-6">
                  {Object.entries(analysis.sectionFeedback).map(([section, feedback]) => (
                    <div
                      key={section}
                      className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                    >
                      <h3 className="font-bold text-foreground mb-2 capitalize flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        {section} Section
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {feedback}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: General Suggestions */}
              {activeTab === "suggestions" && (
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Resume Improvement Suggestions
                  </h3>
                  {analysis.suggestions.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No suggestions.</p>
                  ) : (
                    <ul className="space-y-3">
                      {analysis.suggestions.map((sug, idx) => (
                        <li
                          key={idx}
                          className="flex gap-3 text-sm text-muted-foreground items-start"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed text-foreground/80">{sug}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Right Column (1/3 width) - Actions Panel */}
            <div className="space-y-6">
              {/* AI Tailoring Prompt Card */}
              <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover-glow">
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-5 border-b border-border">
                  <h3 className="font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary animate-pulse-subtle" />
                    AI Resume Tailoring
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Optimize and rewrite this resume to target this job description. The AI will inject missing keywords and customize bullet points while preserving your LaTeX structure.
                  </p>
                  <Link
                    href={`/dashboard/tailor?applicationId=${applicationId || ""}&resumeVersionId=${resumeVersionId || ""}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary p-2.5 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/95 transition-all hover:scale-[1.01]"
                  >
                    Tailor Resume Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Details box */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h3 className="font-bold text-foreground mb-4">Analysis Details</h3>
                <div className="space-y-3.5 text-sm">
                  <div className="flex justify-between border-b border-border pb-2.5">
                    <span className="text-muted-foreground">Version ID</span>
                    <span className="font-mono text-xs text-foreground bg-muted px-2 py-0.5 rounded">
                      {resumeVersionId?.substring(0, 8)}...
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2.5">
                    <span className="text-muted-foreground">Analysis ID</span>
                    <span className="font-mono text-xs text-foreground bg-muted px-2 py-0.5 rounded">
                      {analysisId?.substring(0, 8)}...
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date Analyzed</span>
                    <span className="text-foreground">
                      {new Date().toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
