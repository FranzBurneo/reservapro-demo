import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  ClipboardCheck,
  MessageCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/shared/Card";
import { LinkButton } from "@/components/shared/Button";
import { formatCurrency } from "@/lib/currency";

const bookingPreviewSteps = [
  ["Servicio", "Limpieza facial profunda"],
  ["Fecha", "Miercoles, 29 de abril"],
  ["Hora", "10:00 AM"],
  ["Estado", "Pendiente de confirmacion"],
] satisfies Array<[string, string]>;

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20"
    >
      <div className="flex flex-col justify-center">
        <div className="mb-5 inline-flex w-fit rounded-full bg-white px-3 py-1 text-sm font-bold text-[#7C3AED] shadow-sm">
          ReservaPro para negocios locales
        </div>
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-[#211C24] md:text-6xl">
          Agenda online para negocios que trabajan con citas
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B7280]">
          Permite que tus clientes reserven servicios, elijan horarios
          disponibles y confirmen su cita por WhatsApp desde una experiencia
          simple y profesional.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton href="#reservar">
            Reservar cita demo <ArrowRight className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="/admin" variant="secondary">
            Ver panel administrativo
          </LinkButton>
        </div>
      </div>

      <div className="grid gap-4">
        <Card className="relative overflow-hidden border-violet-100 bg-white p-4 shadow-xl shadow-violet-100/80 sm:p-5">
          <div className="absolute right-4 top-4 h-16 w-16 rounded-full bg-[#F4A6B8]/25" />
          <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-[#EDE9FE]" />

          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-black text-[#211C24]">
                Flujo de reserva
              </p>
              <p className="mt-1 text-sm font-semibold text-[#6B7280]">
                Solicitud lista para confirmar
              </p>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#7C3AED] text-white shadow-sm shadow-violet-200">
              <ClipboardCheck className="h-5 w-5" />
            </span>
          </div>

          <div className="relative mt-5 grid gap-3">
            {bookingPreviewSteps.map(([label, value], index) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-[#FAF7F5] p-3"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-sm font-black text-[#7C3AED] shadow-sm">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold uppercase tracking-wide text-[#6B7280]">
                    {label}
                  </span>
                  <span className="block truncate text-sm font-black text-[#211C24] sm:text-base">
                    {value}
                  </span>
                </span>
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#16A34A]" />
              </div>
            ))}
          </div>

          <div className="relative mt-4 rounded-2xl border border-pink-100 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#F4A6B8]/30 text-[#7C3AED]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-black text-[#211C24]">
                    Solicitud registrada
                  </p>
                  <p className="mt-1 text-sm leading-5 text-[#6B7280]">
                    Tu cliente recibira confirmacion por WhatsApp.
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-700">
                Pendiente
              </span>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          {(
            [
              ["Citas hoy", "3", CalendarDays],
              ["Pendientes", "1", Clock3],
              ["Confirmadas", "2", CheckCircle2],
              ["Ingresos", formatCurrency(55), CheckCircle2],
            ] satisfies Array<[string, string, LucideIcon]>
          ).map(([label, value, Icon]) => (
            <Card
              key={label}
              className="border-violet-100 p-4 shadow-md shadow-violet-100/60"
            >
              <span className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-violet-50 text-[#7C3AED]">
                <Icon className="h-5 w-5" />
              </span>
              <p className="text-sm font-semibold text-[#6B7280]">{label}</p>
              <p className="text-2xl font-black text-[#211C24]">{value}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
