import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export interface SectionFeedback {
  summary: string;
  skills: string;
  experience: string;
  projects: string;
}

export interface ATSAnalysisResult {
  atsScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  missingKeywords: string[];
  suggestedKeywords: string[];
  suggestions: string[];
  sectionFeedback: SectionFeedback;
}

/**
 * Analyzes a LaTeX resume text against a Job Description.
 */
export async function analyzeResumeWithGemini(
  latexResume: string,
  jobDescription: string
): Promise<ATSAnalysisResult> {
  if (!genAI) {
    console.warn("GEMINI_API_KEY is not set. Utilizing mock analysis fallback.");
    return generateMockAnalysis();
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
      You are an expert ATS (Applicant Tracking System) recruiter and resume optimization assistant.
      Your task is to analyze the provided LaTeX Resume and compare it against the Job Description.
      
      LaTeX Resume:
      ---
      ${latexResume}
      ---
      
      Job Description:
      ---
      ${jobDescription}
      ---
      
      Perform a comprehensive ATS analysis. Return structural JSON matching the requested schema.
      Evaluate:
      1. Overall ATS match score (0 to 100 percentage).
      2. List of matching skills present in both resume and job description.
      3. List of missing skills requested in the job description but not in the resume.
      4. Crucial missing keywords/phrases from the job description.
      5. Suggested keywords/phrases to add to improve matching.
      6. Overall suggestions for resume improvement.
      7. Section-by-section qualitative feedback for: Summary, Skills, Experience, and Projects.
    `;

    const responseSchema = {
      type: "object",
      properties: {
        atsScore: { type: "integer", description: "ATS score between 0 and 100" },
        matchingSkills: { type: "array", items: { type: "string" } },
        missingSkills: { type: "array", items: { type: "string" } },
        missingKeywords: { type: "array", items: { type: "string" } },
        suggestedKeywords: { type: "array", items: { type: "string" } },
        suggestions: { type: "array", items: { type: "string" } },
        sectionFeedback: {
          type: "object",
          properties: {
            summary: { type: "string", description: "Feedback on summary section" },
            skills: { type: "string", description: "Feedback on skills section" },
            experience: { type: "string", description: "Feedback on experience section" },
            projects: { type: "string", description: "Feedback on projects section" }
          },
          required: ["summary", "skills", "experience", "projects"]
        }
      },
      required: [
        "atsScore",
        "matchingSkills",
        "missingSkills",
        "missingKeywords",
        "suggestedKeywords",
        "suggestions",
        "sectionFeedback"
      ]
    };

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: responseSchema as any,
        temperature: 0.2,
      },
    });

    const responseText = result.response.text();
    if (!responseText) {
      throw new Error("Empty response received from Gemini API");
    }

    return JSON.parse(responseText) as ATSAnalysisResult;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to analyze resume with Gemini AI.");
  }
}

/**
 * Fallback mock generator for developer testing when GEMINI_API_KEY is not defined.
 */
function generateMockAnalysis(): ATSAnalysisResult {
  return {
    atsScore: 78,
    matchingSkills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Git", "REST APIs"],
    missingSkills: ["Docker", "AWS", "Kubernetes", "Redis", "CI/CD Pipelines", "Jest"],
    missingKeywords: [
      "Containerization",
      "Cloud Infrastructure",
      "Orchestration",
      "In-memory caching",
      "Unit testing"
    ],
    suggestedKeywords: [
      "Deploy containerized applications",
      "Provision AWS infrastructure via Terraform",
      "Manage Redis cache databases",
      "Configure GitHub Actions CI/CD workflows"
    ],
    suggestions: [
      "Add a professional summary highlighting cloud deployment and DevOps exposure.",
      "List Docker and Kubernetes in the skills grid if you have academic or tutorial experience.",
      "Refactor experience bullet points to quantify business metrics and impact rather than tasks."
    ],
    sectionFeedback: {
      summary: "Your summary section is concise but lacks key metrics. Focus more on accomplishments.",
      skills: "Excellent foundation in web development technologies. Adding cloud and virtualization tools will improve match rates.",
      experience: "Job bullet points are strong, but should include more cloud-native engineering responsibilities.",
      projects: "Well-structured projects demonstrating full-stack competencies. Mentioning deployments or scaling will help."
    }
  };
}
