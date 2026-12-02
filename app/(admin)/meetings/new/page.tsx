import MeetingForm from '@/components/MeetingForm';
import { createMeeting } from '@/lib/actions';

export default function NewMeetingPage() {
  return (
    <main>
      <h1>Nueva reunión sacramental</h1>
      <MeetingForm action={createMeeting} submitLabel="Crear reunión" />
    </main>
  );
}
