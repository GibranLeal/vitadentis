"use client";

import { BiomexShortcode } from "@/components/site/BiomexShortcode";
import { IconCalendar } from "@/components/site/Icons";

const agendaButton =
  "inline-flex h-16 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-aqua via-blue to-purple px-8 font-display text-lg font-semibold text-white shadow-[0_14px_32px_-8px_rgba(47,95,184,0.95)] ring-2 ring-aqua-light/80 transition hover:brightness-110 sm:h-[4.75rem] sm:px-10 sm:text-xl";

export function RedesAgenda() {
  return (
    <section className="w-full max-w-3xl rounded-[28px] bg-white px-5 py-8 shadow-[0_18px_50px_rgba(18,32,61,0.08)] sm:px-10 sm:py-10">
      <details className="group">
        <summary className="flex cursor-pointer list-none justify-center [&::-webkit-details-marker]:hidden">
          <span className={agendaButton}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue">
              <IconCalendar className="h-5 w-5" />
            </span>
            Agenda tu cita
          </span>
        </summary>
        <div className="mt-6 overflow-hidden rounded-3xl border border-line">
          <BiomexShortcode bare />
        </div>
      </details>
    </section>
  );
}
