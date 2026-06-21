import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in | JobPilot AI" };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12 text-zinc-950">
      <section className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-semibold text-indigo-600">JobPilot AI</p>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
        <p className="mb-8 mt-2 text-zinc-600">
          Sign in to continue managing your job search.
        </p>
        <LoginForm />
        <p className="mt-6 text-center text-sm text-zinc-600">
          New to JobPilot?{" "}
          <Link
            className="font-semibold text-indigo-600 hover:underline"
            href="/register"
          >
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}
