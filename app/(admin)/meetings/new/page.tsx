import MeetingForm from "@/components/MeetingForm";
import { createMeeting } from "@/lib/actions";

export default function NewMeetingPage() {
  return (
    <main className="mx-auto max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          New Sacrament Meeting
        </h1>

        <p className="mt-2 text-gray-600">
          Create and organize a new sacrament meeting program.
        </p>
      </div>

      <MeetingForm
        action={createMeeting}
        submitLabel="Save Meeting"
      />
    </main>
  );
}