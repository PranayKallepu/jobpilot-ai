import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Create account | JobPilot AI" };

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12 text-zinc-950">
      <section className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-semibold text-indigo-600">JobPilot AI</p>
        <h1 className="text-3xl font-bold tracking-tight">
          Create your account
        </h1>
        <p className="mb-8 mt-2 text-zinc-600">
          Start tracking applications and tailoring resumes.
        </p>
        <RegisterForm />
        <p className="mt-6 text-center text-sm text-zinc-600">
          Already have an account?{" "}
          <Link
            className="font-semibold text-indigo-600 hover:underline"
            href="/login"
          >
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
