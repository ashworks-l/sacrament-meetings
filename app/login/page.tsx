import { Suspense } from "react";
import { authenticate } from "@/lib/auth-actions";

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">
        Administrator Login
      </h1>

      {params.error === "credentials" && (
        <p className="mb-4 text-red-600">
          Incorrect email or password.
        </p>
      )}

      <form action={authenticate} className="space-y-4">
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded border p-2"
          />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full rounded border p-2"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-blue-600 p-2 text-white"
        >
          Sign In
        </button>
      </form>
    </main>
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <Suspense fallback={<main className="p-8">Loading...</main>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}