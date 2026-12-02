"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { State } from "@/lib/actions";

export type MeetingDefaults = Record<
  string,
  string | boolean | undefined
>;

type Field = {
  name: string;
  label: string;
  type: "text" | "date" | "number" | "textarea";
  hint?: string;
};

const meetingTypes = [
  { value: "testimony", label: "Testimony Meeting" },
  { value: "regular", label: "Regular Meeting" },
  { value: "stake", label: "Stake Meeting" },
  { value: "general", label: "General Conference" },
  { value: "special", label: "Special Meeting" },
];

const fields: Field[] = [
  { name: "date", label: "Meeting Date", type: "date" },
  { name: "presiding", label: "Presiding", type: "text" },
  { name: "conducting", label: "Conducting", type: "text" },
  {
    name: "announcements",
    label: "Announcements",
    type: "textarea",
    hint: "Enter one announcement per line (optional).",
  },
  {
    name: "openingHymnNumber",
    label: "Opening Hymn Number",
    type: "number",
  },
  {
    name: "openingHymnTitle",
    label: "Opening Hymn Title",
    type: "text",
  },
  {
    name: "openingPrayer",
    label: "Opening Prayer",
    type: "text",
  },
  {
    name: "sacramentHymnNumber",
    label: "Sacrament Hymn Number",
    type: "number",
  },
  {
    name: "sacramentHymnTitle",
    label: "Sacrament Hymn Title",
    type: "text",
  },
  {
    name: "speakers",
    label: "Speakers",
    type: "textarea",
    hint: "One speaker per line: Name | Topic | Type. Type is optional; defaults to speaker.",
  },
  {
    name: "closingHymnNumber",
    label: "Closing Hymn Number",
    type: "number",
  },
  {
    name: "closingHymnTitle",
    label: "Closing Hymn Title",
    type: "text",
  },
  {
    name: "closingPrayer",
    label: "Closing Prayer",
    type: "text",
  },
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

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-gray-700";

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
    >
      {state.message && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
        >
          {state.message}
        </div>
      )}

      <div>
        <label htmlFor="meetingType" className={labelClass}>
          Meeting Type
        </label>

        <select
          id="meetingType"
          name="meetingType"
          defaultValue={String(
            defaultValues.meetingType ?? "regular"
          )}
          className={inputClass}
          aria-invalid={
            state.errors?.meetingType ? true : undefined
          }
          aria-describedby="meetingType-error"
          required
        >
          <option value="">Select a meeting type</option>

          {meetingTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>

        <div id="meetingType-error" aria-live="polite">
          {state.errors?.meetingType?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => {
          const errors = state.errors?.[field.name];

          const describedBy = [
            field.hint ? `${field.name}-hint` : "",
            `${field.name}-error`,
          ]
            .filter(Boolean)
            .join(" ");

          const common = {
            id: field.name,
            name: field.name,
            defaultValue: String(
              defaultValues[field.name] ?? ""
            ),
            "aria-describedby": describedBy,
            "aria-invalid": errors ? true : undefined,
            required: field.name !== "announcements" &&
              field.name !== "speakers",
            className: inputClass,
          };

          return (
            <div
              key={field.name}
              className={
                field.type === "textarea"
                  ? "md:col-span-2"
                  : ""
              }
            >
              <label
                htmlFor={field.name}
                className={labelClass}
              >
                {field.label}
              </label>

              {field.type === "textarea" ? (
                <textarea
                  {...common}
                  rows={4}
                  className={inputClass}
                />
              ) : (
                <input
                  {...common}
                  type={field.type}
                />
              )}

              {field.hint && (
                <p
                  id={`${field.name}-hint`}
                  className="mt-1 text-sm text-gray-500"
                >
                  {field.hint}
                </p>
              )}

              <div
                id={`${field.name}-error`}
                aria-live="polite"
              >
                {errors?.map((error) => (
                  <p
                    key={error}
                    className="mt-1 text-sm text-red-600"
                  >
                    {error}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg bg-gray-50 p-4">
        <label
          htmlFor="stakeBusiness"
          className="flex cursor-pointer items-center gap-3 text-sm font-medium text-gray-700"
        >
          <input
            id="stakeBusiness"
            name="stakeBusiness"
            type="checkbox"
            defaultChecked={Boolean(
              defaultValues.stakeBusiness
            )}
            className="h-4 w-4 rounded border-gray-300 text-blue-700 focus:ring-blue-600"
          />
          Stake Business
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t pt-5">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Saving..." : submitLabel}
        </button>

        <Link
          href="/meetings"
          className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}