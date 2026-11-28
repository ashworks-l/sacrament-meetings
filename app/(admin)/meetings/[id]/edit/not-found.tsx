import Link from 'next/link';

export default function NotFound() {
  return (
    <main role="alert">
      <h1>Reunión no encontrada</h1>
      <p>La reunión que buscas no existe o ya fue eliminada.</p>
      <Link href="/meetings">Volver a las reuniones</Link>
    </main>
  );
}
