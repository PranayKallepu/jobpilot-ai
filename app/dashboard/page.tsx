import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { getApplications } from "@/lib/actions/applications";
import DashboardContent from "./dashboard-content";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const result = await getApplications();
  const applications = result.success ? result.data || [] : [];

  const handleSignOut = async () => {
    "use server";
    await signOut({ redirectTo: "/login" });
  };

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <DashboardContent
        initialApplications={applications as any}
        userName={session.user.name ?? null}
        userEmail={session.user.email ?? null}
        onSignOut={handleSignOut}
      />
    </main>
  );
}

