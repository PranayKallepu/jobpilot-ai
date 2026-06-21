import { redirect } from "next/navigation";
import { auth } from "@/auth";
import ApplicationForm from "./application-form";

export default async function NewApplicationPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-background">
      <ApplicationForm />
    </main>
  );
}
