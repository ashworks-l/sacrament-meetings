'use client';

import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main role="alert">
      <h1>Algo salió mal</h1>
      <p>{error.message || 'Ocurrió un error inesperado.'}</p>
      <button onClick={() => reset()}>Try Again</button>{' '}
      <Link href="/meetings">Volver a /meetings</Link>
    </main>
  );
}
