import { redirect, notFound } from "next/navigation";
import { auth } from "@/auth";
import { getApplicationById } from "@/lib/actions/applications";
import ApplicationForm from "@/app/dashboard/applications/new/application-form";

interface EditApplicationPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditApplicationPage({ params }: EditApplicationPageProps) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;
  const result = await getApplicationById(id);

  if (!result.success || !result.data) {
    notFound();
  }

  const application = {
    id: result.data.id,
    company: result.data.company,
    role: result.data.role,
    jobPortal: result.data.jobPortal || "LinkedIn",
    status: result.data.status,
    notes: result.data.notes,
    jobDescription: result.data.jobDescription,
  };

  return (
    <main className="min-h-screen bg-background">
      <ApplicationForm initialData={application} />
    </main>
  );
}
