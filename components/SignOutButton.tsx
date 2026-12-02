import { logout } from "@/lib/auth-actions";

export default function SignOutButton() {
  return (
    <form action={logout}>
      <button
        type="submit"
        className="rounded border px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
      >
        Logout
      </button>
    </form>
  );
}