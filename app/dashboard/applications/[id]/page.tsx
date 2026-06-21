import { redirect, notFound } from "next/navigation";
import { auth } from "@/auth";
import { getApplicationById } from "@/lib/actions/applications";
import ApplicationDetails from "./application-details";

interface ApplicationPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ApplicationPage({ params }: ApplicationPageProps) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;
  const result = await getApplicationById(id);

  if (!result.success || !result.data) {
    notFound();
  }

  // Convert prisma dates to regular types if necessary (Next handles Date objects inside Server Components cleanly)
  const application = {
    id: result.data.id,
    company: result.data.company,
    role: result.data.role,
    jobPortal: result.data.jobPortal,
    status: result.data.status,
    notes: result.data.notes,
    jobDescription: result.data.jobDescription,
    createdAt: result.data.createdAt,
    updatedAt: result.data.updatedAt,
    resumeVersion: result.data.resumeVersion
      ? {
          id: result.data.resumeVersion.id,
          name: result.data.resumeVersion.name,
          createdAt: result.data.resumeVersion.createdAt,
        }
      : null,
    analyses: result.data.analyses.map((a) => ({
      id: a.id,
      atsScore: a.atsScore,
      createdAt: a.createdAt,
    })),
  };

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <ApplicationDetails application={application} />
    </main>
  );
}
