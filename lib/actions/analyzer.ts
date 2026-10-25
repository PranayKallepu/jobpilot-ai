"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { analyzeResumeWithGemini } from "@/lib/gemini";
import { revalidatePath } from "next/cache";

export async function analyzeResumeAction(
  applicationId: string | null,
  latex: string,
  jobDescription: string,
  resumeName?: string
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized. Please log in." };
    }
    const userId = session.user.id;

    if (!latex.trim() || !jobDescription.trim()) {
      return { success: false, error: "LaTeX resume and Job Description are required." };
    }

    // 1. Run Gemini ATS analysis
    const analysis = await analyzeResumeWithGemini(latex, jobDescription);

    // 2. Save the uploaded resume as a new ResumeVersion in database
    const name = resumeName || `Resume - ${new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
    const resumeVersion = await prisma.resumeVersion.create({
      data: {
        userId,
        name,
        latex,
      },
    });

    // 3. Save the ResumeAnalysis result in database
    const resumeAnalysis = await prisma.resumeAnalysis.create({
      data: {
        userId,
        resumeVersionId: resumeVersion.id,
        applicationId: applicationId || null,
        jobDescription,
        atsScore: analysis.atsScore,
        missingSkills: analysis.missingSkills,
      },
    });

    // 4. If this is linked to a job application, update the application with this resumeVersion
    if (applicationId) {
      await prisma.application.update({
        where: { id: applicationId },
        data: {
          resumeVersionId: resumeVersion.id,
        },
      });
      revalidatePath(`/dashboard/applications/${applicationId}`);
    }

    revalidatePath("/dashboard");

    return {
      success: true,
      data: {
        analysisId: resumeAnalysis.id,
        resumeVersionId: resumeVersion.id,
        analysisResult: {
          ...analysis,
          matchingSkills: analysis.matchingSkills || [],
          missingSkills: analysis.missingSkills || [],
          missingKeywords: analysis.missingKeywords || [],
          suggestedKeywords: analysis.suggestedKeywords || [],
          suggestions: analysis.suggestions || [],
        },
      },
    };
  } catch (error: any) {
    console.error("Resume analysis server action failed:", error);
    return { success: false, error: error.message || "Failed to analyze resume" };
  }
}
