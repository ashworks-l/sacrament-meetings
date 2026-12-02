import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { getPaginatedMeetings } from "@/lib/meetings-db";
import MeetingCard from "@/components/MeetingCard";
import MeetingSearch from "@/components/MeetingSearch";
import Pagination from "@/components/Pagination";

interface MeetingsPageProps {
  searchParams: Promise<{
    query?: string;
    page?: string;
  }>;
}

export default async function MeetingsPage({
  searchParams,
}: MeetingsPageProps) {
  const [params, session] = await Promise.all([
    searchParams,
    auth(),
  ]);

  const query = params.query ?? "";
  const requestedPage = Number(params.page ?? "1");

  const page =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const {
    meetings,
    totalPages,
    currentPage,
    totalMeetings,
  } = await getPaginatedMeetings(query, page);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="mb-3 text-3xl font-bold">
            Sacrament Meetings
          </h1>

          <p className="text-gray-600">
            Browse and search sacrament meeting programs.
          </p>
        </div>

        {session?.user && (
          <Link
            href="/meetings/new"
            className="inline-flex items-center rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            + New Meeting
          </Link>
        )}
      </div>

      <Suspense fallback={<p>Loading search...</p>}>
        <MeetingSearch />
      </Suspense>

      <p className="mb-6 text-sm text-gray-600">
        {totalMeetings} meeting(s) found.
      </p>

      {meetings.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {meetings.map((meeting) => (
            <MeetingCard key={meeting.id} meeting={meeting} />
          ))}
        </div>
      ) : (
        <p className="rounded-lg border p-6 text-center">
          No meetings found. Try a different search.
        </p>
      )}

      <Suspense fallback={null}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
        />
      </Suspense>
    </section>
  );
}