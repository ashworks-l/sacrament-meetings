'use server';

import { z } from 'zod';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import {
  createMeeting as dbCreateMeeting,
  updateMeeting as dbUpdateMeeting,
  deleteMeeting as dbDeleteMeeting,
  type MeetingInput,
} from './meetings-db';
import type { Hymn, MeetingType, SpeakerItem } from './types';

export type State = {
  message?: string | null;
  errors?: Record<string, string[] | undefined>;
};

const required = (msg: string) => z.string().trim().min(1, msg);

const MeetingFormSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Selecciona una fecha válida.'),
  meetingType: z.enum(
    ['testimony', 'regular', 'stake', 'general', 'special'],
    { error: 'Selecciona un tipo de reunión válido.' }
  ),
  presiding: required('Indica quién preside.'),
  conducting: required('Indica quién dirige.'),
  announcements: z.string(),
  openingHymnNumber: z.coerce
    .number()
    .int('Debe ser un número entero.')
    .min(1, 'Indica el número del himno.'),
  openingHymnTitle: required('Indica el título del himno de apertura.'),
  openingPrayer: required('Indica quién ofrece la oración de apertura.'),
  sacramentHymnNumber: z.coerce
    .number()
    .int('Debe ser un número entero.')
    .min(1, 'Indica el número del himno.'),
  sacramentHymnTitle: required('Indica el título del himno sacramental.'),
  speakers: z.string(),
  closingHymnNumber: z.coerce
    .number()
    .int('Debe ser un número entero.')
    .min(1, 'Indica el número del himno.'),
  closingHymnTitle: required('Indica el título del himno de cierre.'),
  closingPrayer: required('Indica quién ofrece la oración final.'),
});

function lines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseForm(formData: FormData) {
  const raw: Record<string, FormDataEntryValue> = {};

  for (const key of Object.keys(MeetingFormSchema.shape)) {
    raw[key] = formData.get(key) ?? '';
  }

  const parsed = MeetingFormSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      ok: false as const,
      state: {
        message: 'Corrige los campos marcados.',
        errors: parsed.error.flatten().fieldErrors,
      } as State,
    };
  }

  const d = parsed.data;

  const speakers = lines(d.speakers).map((line) => {
    const [name = '', topic = '', type = 'speaker'] = line
      .split('|')
      .map((value) => value.trim());

    return { name, topic, type };
  });

  if (speakers.some((speaker) => !speaker.name)) {
    return {
      ok: false as const,
      state: {
        message: 'Corrige los campos marcados.',
        errors: {
          speakers: [
            'Cada orador necesita un nombre. Formato: Nombre | Tema | Tipo.',
          ],
        },
      } as State,
    };
  }

  const data: MeetingInput = {
    date: d.date,
    meetingType: d.meetingType as MeetingType,
    presiding: d.presiding,
    conducting: d.conducting,
    announcements: lines(d.announcements),
    openingHymn: {
      number: d.openingHymnNumber,
      title: d.openingHymnTitle,
    } as Hymn,
    openingPrayer: d.openingPrayer,
    stakeBusiness: formData.get('stakeBusiness') === 'on',
    sacramentHymn: {
      number: d.sacramentHymnNumber,
      title: d.sacramentHymnTitle,
    } as Hymn,
    speakers: speakers as SpeakerItem[],
    closingHymn: {
      number: d.closingHymnNumber,
      title: d.closingHymnTitle,
    } as Hymn,
    closingPrayer: d.closingPrayer,
  };

  return { ok: true as const, data };
}

export async function createMeeting(
  prevState: State,
  formData: FormData
): Promise<State> {
  const session = await auth();
  if (!session?.user) throw new Error('No autorizado.');

  const result = parseForm(formData);

  if (!result.ok) return result.state;

  try {
    await dbCreateMeeting(result.data);
  } catch (error) {
    console.error('createMeeting failed:', error);
    throw new Error('No se pudo crear la reunión. Inténtalo de nuevo.');
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}

export async function updateMeeting(
  id: number,
  prevState: State,
  formData: FormData
): Promise<State> {
  const session = await auth();
  if (!session?.user) throw new Error('No autorizado.');

  const result = parseForm(formData);

  if (!result.ok) return result.state;

  try {
    await dbUpdateMeeting(id, result.data);
  } catch (error) {
    console.error('updateMeeting failed:', error);
    throw new Error('No se pudo actualizar la reunión. Inténtalo de nuevo.');
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}

export async function deleteMeeting(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('No autorizado.');
  try {
    await dbDeleteMeeting(id);
  } catch (error) {
    console.error('deleteMeeting failed:', error);
    throw new Error('No se pudo eliminar la reunión. Inténtalo de nuevo.');
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}


