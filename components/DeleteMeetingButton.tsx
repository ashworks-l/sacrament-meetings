import { deleteMeeting } from '@/lib/actions';

export default function DeleteMeetingButton({ id, label }: { id: number; label: string }) {
  return (
    <form action={deleteMeeting.bind(null, id)} style={{ display: 'inline' }}>
      <button type="submit" aria-label={`Eliminar reunión ${label}`}>
        Eliminar
      </button>
    </form>
  );
}
