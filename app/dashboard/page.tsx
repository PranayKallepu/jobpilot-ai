import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-950">
      <section className="mx-auto max-w-4xl rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-indigo-600">JobPilot AI</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              Welcome, {session.user.name ?? "job seeker"}
            </h1>
            <p className="mt-2 text-zinc-600">
              You are signed in as {session.user.email}.
            </p>
          </div>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              className="rounded-xl border border-zinc-300 px-4 py-2 font-medium hover:bg-zinc-50"
              type="submit"
            >
              Sign out
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
