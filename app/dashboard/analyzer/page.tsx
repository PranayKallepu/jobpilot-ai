import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import AnalyzerClient from "./analyzer-client";

interface AnalyzerPageProps {
  searchParams: Promise<{
    applicationId?: string;
  }>;
}

export default async function AnalyzerPage({ searchParams }: AnalyzerPageProps) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const { applicationId } = await searchParams;
  
  let initialJobDescription: string | null = null;
  let initialCompany: string | null = null;
  let initialRole: string | null = null;

  if (applicationId) {
    const application = await prisma.application.findUnique({
      where: {
        id: applicationId,
        userId: session.user.id,
      },
    });

    if (application) {
      initialJobDescription = application.jobDescription;
      initialCompany = application.company;
      initialRole = application.role;
    }
  }

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <AnalyzerClient
        applicationId={applicationId || null}
        initialJobDescription={initialJobDescription}
        initialCompany={initialCompany}
        initialRole={initialRole}
      />
    </main>
  );
}
