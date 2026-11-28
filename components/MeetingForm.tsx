'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import type { State } from '@/lib/actions';

export type MeetingDefaults = Record<string, string | boolean | undefined>;

type Field = {
  name: string;
  label: string;
  type: 'text' | 'date' | 'number' | 'textarea';
  hint?: string;
};

const meetingTypes = [
  { value: 'testimony', label: 'Testimony Meeting' },
  { value: 'regular', label: 'Regular Meeting' },
  { value: 'stake', label: 'Stake Meeting' },
  { value: 'general', label: 'General Conference' },
  { value: 'special', label: 'Special Meeting' },
];

const fields: Field[] = [
  { name: 'date', label: 'Fecha', type: 'date' },
  { name: 'presiding', label: 'Preside', type: 'text' },
  { name: 'conducting', label: 'Dirige', type: 'text' },
  {
    name: 'announcements',
    label: 'Anuncios',
    type: 'textarea',
    hint: 'Un anuncio por línea (opcional).',
  },
  { name: 'openingHymnNumber', label: 'Himno de apertura: número', type: 'number' },
  { name: 'openingHymnTitle', label: 'Himno de apertura: título', type: 'text' },
  { name: 'openingPrayer', label: 'Oración de apertura', type: 'text' },
  { name: 'sacramentHymnNumber', label: 'Himno sacramental: número', type: 'number' },
  { name: 'sacramentHymnTitle', label: 'Himno sacramental: título', type: 'text' },
  {
    name: 'speakers',
    label: 'Oradores',
    type: 'textarea',
    hint: 'Un orador por línea: Nombre | Tema | Tipo. El tipo es opcional; por defecto: speaker.',
  },
  { name: 'closingHymnNumber', label: 'Himno de cierre: número', type: 'number' },
  { name: 'closingHymnTitle', label: 'Himno de cierre: título', type: 'text' },
  { name: 'closingPrayer', label: 'Oración final', type: 'text' },
];

export default function MeetingForm({
  action,
  defaultValues = {},
  submitLabel,
}: {
  action: (prev: State, formData: FormData) => Promise<State>;
  defaultValues?: MeetingDefaults;
  submitLabel: string;
}) {
  const initialState: State = {
    message: null,
    errors: {},
  };

  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );

  return (
    <form action={formAction} noValidate>
      <div aria-live="polite">
        {state.message && <p role="alert">{state.message}</p>}
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="meetingType">Tipo de reunión</label>
        <br />
        <select
          id="meetingType"
          name="meetingType"
          defaultValue={String(defaultValues.meetingType ?? 'regular')}
          aria-invalid={state.errors?.meetingType ? true : undefined}
          aria-describedby="meetingType-error"
          required
        >
          <option value="">Selecciona un tipo</option>
          {meetingTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
        <div id="meetingType-error" aria-live="polite">
          {state.errors?.meetingType?.map((error) => (
            <p key={error} style={{ color: '#b00020' }}>
              {error}
            </p>
          ))}
        </div>
      </div>

      {fields.map((field) => {
        const errors = state.errors?.[field.name];

        const describedBy = [
          field.hint ? `${field.name}-hint` : '',
          `${field.name}-error`,
        ]
          .filter(Boolean)
          .join(' ');

        const common = {
          id: field.name,
          name: field.name,
          defaultValue: String(defaultValues[field.name] ?? ''),
          'aria-describedby': describedBy,
          'aria-invalid': errors ? true : undefined,
        };

        return (
          <div key={field.name} style={{ marginBottom: '1rem' }}>
            <label htmlFor={field.name}>{field.label}</label>
            <br />

            {field.type === 'textarea' ? (
              <textarea {...common} rows={4} />
            ) : (
              <input {...common} type={field.type} />
            )}

            {field.hint && (
              <div id={`${field.name}-hint`}>
                {field.hint}
              </div>
            )}

            <div id={`${field.name}-error`} aria-live="polite">
              {errors?.map((error) => (
                <p key={error} style={{ color: '#b00020' }}>
                  {error}
                </p>
              ))}
            </div>
          </div>
        );
      })}

      <div style={{ marginBottom: '1rem' }}>
        <input
          id="stakeBusiness"
          name="stakeBusiness"
          type="checkbox"
          defaultChecked={Boolean(defaultValues.stakeBusiness)}
        />{' '}
        <label htmlFor="stakeBusiness">Asuntos de estaca</label>
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? 'Guardando...' : submitLabel}
      </button>{' '}

      <Link href="/meetings">Cancelar</Link>
    </form>
  );
}

