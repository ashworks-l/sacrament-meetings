import Link from "next/link";
import { auth } from "@/auth";
import NavLinks from "@/components/NavLinks";
import SignOutButton from "@/components/SignOutButton";

export default async function AuthNav() {
  const session = await auth();

  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <NavLinks />

        <div>
          {session?.user ? (
            <SignOutButton />
          ) : (
            <Link
              href="/login"
              className="rounded bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}