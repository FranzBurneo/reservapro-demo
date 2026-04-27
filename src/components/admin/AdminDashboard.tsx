"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  DollarSign,
  Eye,
  MessageCircle,
  Search,
  XCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  Appointment,
  AppointmentFilters,
  AppointmentStatus,
} from "@/types/appointment";
import { services } from "@/data/services";
import {
  calculateDailyMetrics,
  filterAppointments,
  getMostBookedServices,
  updateAppointmentStatus,
} from "@/lib/booking";
import { formatCurrency } from "@/lib/currency";
import { formatDate, toDateKey } from "@/lib/dates";
import { mergeMockAndStoredAppointments, updateStoredAppointment } from "@/lib/storage";
import {
  buildAppointmentConfirmationMessage,
  generateWhatsAppUrl,
} from "@/lib/whatsapp";
import { Card } from "@/components/shared/Card";
import { Button, LinkButton } from "@/components/shared/Button";
import { EmptyState } from "@/components/shared/EmptyState";
import {
  AppointmentStatusBadge,
  statusLabels,
} from "@/components/admin/AppointmentStatusBadge";

const statusOptions: Array<"all" | AppointmentStatus> = [
  "all",
  "pending",
  "confirmed",
  "cancelled",
  "completed",
];

export function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>(
    mergeMockAndStoredAppointments,
  );
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [filters, setFilters] = useState<AppointmentFilters>({
    status: "all",
    date: "",
    serviceId: "all",
    query: "",
  });

  const metrics = useMemo(
    () => calculateDailyMetrics(appointments),
    [appointments],
  );
  const filtered = useMemo(
    () => filterAppointments(appointments, filters),
    [appointments, filters],
  );
  const today = toDateKey(new Date());
  const todayAppointments = appointments
    .filter((appointment) => appointment.date === today)
    .sort((a, b) => a.time.localeCompare(b.time));
  const estimatedRevenue = appointments
    .filter((appointment) =>
      ["confirmed", "completed"].includes(appointment.status),
    )
    .reduce((total, appointment) => total + appointment.price, 0);
  const mostBooked = getMostBookedServices(appointments);
  const nextAppointments = appointments
    .filter(
      (appointment) =>
        appointment.date >= today &&
        !["cancelled", "completed"].includes(appointment.status),
    )
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
    .slice(0, 3);

  function setStatus(id: string, status: AppointmentStatus) {
    setAppointments((current) => updateAppointmentStatus(current, id, status));
    updateStoredAppointment(id, status);
    setSelected((current) =>
      current?.id === id ? { ...current, status } : current,
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F2EF] text-[#211C24]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-violet-100 bg-white p-6 lg:block">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#7C3AED] text-white">
            <CalendarCheck className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-lg font-black">ReservaPro</span>
            <span className="text-xs font-bold text-[#7C3AED]">
              Panel administrativo
            </span>
          </span>
        </Link>
        <nav className="mt-10 grid gap-2 text-sm font-bold">
          {["Dashboard", "Agenda del dia", "Citas", "Ingresos"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="rounded-xl px-3 py-2 hover:bg-violet-50">
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-40 border-b border-white/80 bg-[#F7F2EF]/90 px-4 py-4 backdrop-blur md:px-6">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold text-[#7C3AED]">
                Luma Beauty Studio · Loja
              </p>
              <h1 className="text-2xl font-black">Panel demo de citas</h1>
            </div>
            <div className="flex gap-3">
              <LinkButton href="/" variant="secondary">
                Ver sitio publico
              </LinkButton>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">
            Panel demo sin autenticacion. En una version real se incluiria
            inicio de sesion seguro.
          </div>

          <section id="dashboard" className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {(
              [
              ["Citas de hoy", metrics.todayCount, CalendarDays],
              ["Pendientes", metrics.pending, Clock3],
              ["Confirmadas", metrics.confirmed, CheckCircle2],
              ["Canceladas", metrics.cancelled, XCircle],
              ["Ingresos hoy", formatCurrency(metrics.estimatedRevenue), DollarSign],
            ] satisfies Array<[string, string | number, LucideIcon]>
            ).map(([label, value, Icon]) => (
              <Card key={label as string} className="p-4">
                <Icon className="mb-4 h-5 w-5 text-[#7C3AED]" />
                <p className="text-sm font-semibold text-[#6B7280]">
                  {label as string}
                </p>
                <p className="mt-1 text-2xl font-black">{value as string}</p>
              </Card>
            ))}
          </section>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.45fr]">
            <section id="agenda-del-dia">
              <Card>
                <h2 className="text-xl font-black">Agenda del dia</h2>
                <div className="mt-5 grid gap-3">
                  {todayAppointments.length ? (
                    todayAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="grid gap-3 rounded-2xl border border-gray-100 p-4 sm:grid-cols-[80px_1fr_auto] sm:items-center"
                      >
                        <span className="text-lg font-black text-[#7C3AED]">
                          {appointment.time}
                        </span>
                        <div>
                          <p className="font-black">{appointment.customerName}</p>
                          <p className="text-sm text-[#6B7280]">
                            {appointment.serviceName} ·{" "}
                            {formatCurrency(appointment.price)}
                          </p>
                        </div>
                        <AppointmentStatusBadge status={appointment.status} />
                      </div>
                    ))
                  ) : (
                    <EmptyState message="No hay citas programadas para hoy." />
                  )}
                </div>
              </Card>
            </section>

            <section id="ingresos">
              <Card>
                <h2 className="text-xl font-black">Resumen comercial</h2>
                <div className="mt-5 rounded-2xl bg-violet-50 p-4">
                  <p className="text-sm font-semibold text-[#6B7280]">
                    Ingresos estimados
                  </p>
                  <p className="mt-1 text-3xl font-black text-[#211C24]">
                    {formatCurrency(estimatedRevenue)}
                  </p>
                </div>
                <h3 className="mt-6 font-black">Servicios mas reservados</h3>
                <div className="mt-3 grid gap-2">
                  {mostBooked.map((item) => (
                    <div key={item.name} className="flex justify-between text-sm">
                      <span className="text-[#6B7280]">{item.name}</span>
                      <span className="font-black">{item.count}</span>
                    </div>
                  ))}
                </div>
                <h3 className="mt-6 font-black">Proximas citas</h3>
                <div className="mt-3 grid gap-2">
                  {nextAppointments.map((appointment) => (
                    <p key={appointment.id} className="text-sm text-[#6B7280]">
                      <strong className="text-[#211C24]">
                        {appointment.time}
                      </strong>{" "}
                      {formatDate(appointment.date)} · {appointment.customerName}
                    </p>
                  ))}
                </div>
              </Card>
            </section>
          </div>

          <section id="citas" className="mt-6">
            <Card>
              <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                <div>
                  <h2 className="text-xl font-black">Citas</h2>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    Filtra, revisa detalle y actualiza el estado de cada cita.
                  </p>
                </div>
                <div className="grid gap-3 md:grid-cols-4 xl:min-w-[760px]">
                  <label className="grid gap-1 text-xs font-bold text-[#6B7280]">
                    Estado
                    <select
                      value={filters.status}
                      onChange={(event) =>
                        setFilters({
                          ...filters,
                          status: event.target.value as AppointmentFilters["status"],
                        })
                      }
                      className="min-h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#211C24]"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status === "all" ? "Todos" : statusLabels[status]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="grid gap-1 text-xs font-bold text-[#6B7280]">
                    Fecha
                    <input
                      type="date"
                      value={filters.date}
                      onChange={(event) =>
                        setFilters({ ...filters, date: event.target.value })
                      }
                      className="min-h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#211C24]"
                    />
                  </label>
                  <label className="grid gap-1 text-xs font-bold text-[#6B7280]">
                    Servicio
                    <select
                      value={filters.serviceId}
                      onChange={(event) =>
                        setFilters({ ...filters, serviceId: event.target.value })
                      }
                      className="min-h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#211C24]"
                    >
                      <option value="all">Todos</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="grid gap-1 text-xs font-bold text-[#6B7280]">
                    Cliente
                    <span className="relative">
                      <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#6B7280]" />
                      <input
                        value={filters.query}
                        onChange={(event) =>
                          setFilters({ ...filters, query: event.target.value })
                        }
                        className="min-h-11 w-full rounded-xl border border-gray-200 bg-white px-9 text-sm text-[#211C24]"
                        placeholder="Buscar"
                      />
                    </span>
                  </label>
                </div>
              </div>

              <div className="mt-6 hidden overflow-x-auto lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs uppercase text-[#6B7280]">
                    <tr>
                      {[
                        "Fecha",
                        "Hora",
                        "Cliente",
                        "Servicio",
                        "Telefono",
                        "Estado",
                        "Precio",
                        "Acciones",
                      ].map((head) => (
                        <th key={head} className="border-b border-gray-100 py-3">
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((appointment) => (
                      <tr key={appointment.id} className="border-b border-gray-100">
                        <td className="py-4">{formatDate(appointment.date)}</td>
                        <td className="font-black">{appointment.time}</td>
                        <td>{appointment.customerName}</td>
                        <td>{appointment.serviceName}</td>
                        <td>{appointment.customerPhone}</td>
                        <td>
                          <AppointmentStatusBadge status={appointment.status} />
                        </td>
                        <td className="font-black">
                          {formatCurrency(appointment.price)}
                        </td>
                        <td>
                          <Actions
                            appointment={appointment}
                            setSelected={setSelected}
                            setStatus={setStatus}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 grid gap-4 lg:hidden">
                {filtered.map((appointment) => (
                  <div key={appointment.id} className="rounded-2xl border border-gray-100 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-black">{appointment.customerName}</p>
                        <p className="text-sm text-[#6B7280]">
                          {formatDate(appointment.date)} · {appointment.time}
                        </p>
                      </div>
                      <AppointmentStatusBadge status={appointment.status} />
                    </div>
                    <p className="mt-3 text-sm text-[#6B7280]">
                      {appointment.serviceName} ·{" "}
                      {formatCurrency(appointment.price)}
                    </p>
                    <div className="mt-4">
                      <Actions
                        appointment={appointment}
                        setSelected={setSelected}
                        setStatus={setStatus}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        </div>
      </main>

      {selected ? (
        <div className="fixed inset-0 z-50 bg-black/30 p-4 backdrop-blur-sm">
          <aside className="ml-auto h-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#7C3AED]">
                  Detalle de cita
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  {selected.customerName}
                </h2>
              </div>
              <Button
                aria-label="Cerrar detalle"
                variant="secondary"
                onClick={() => setSelected(null)}
              >
                X
              </Button>
            </div>
            <div className="mt-6 grid gap-3 rounded-2xl bg-[#FAF7F5] p-4">
              {[
                ["Telefono", selected.customerPhone],
                ["Correo", selected.customerEmail || "No registrado"],
                ["Servicio", selected.serviceName],
                ["Fecha", formatDate(selected.date)],
                ["Hora", selected.time],
                ["Duracion", `${selected.duration} min`],
                ["Precio", formatCurrency(selected.price)],
                ["Nota", selected.notes || "Sin nota"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 text-sm">
                  <span className="text-[#6B7280]">{label}</span>
                  <span className="text-right font-bold">{value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#6B7280]">Estado</span>
                <AppointmentStatusBadge status={selected.status} />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {(["pending", "confirmed", "cancelled", "completed"] as AppointmentStatus[]).map(
                (status) => (
                  <Button
                    key={status}
                    variant={status === "cancelled" ? "danger" : "secondary"}
                    onClick={() => setStatus(selected.id, status)}
                  >
                    {statusLabels[status]}
                  </Button>
                ),
              )}
            </div>
            <LinkButton
              className="mt-4 w-full"
              href={generateWhatsAppUrl(
                selected.customerPhone,
                buildAppointmentConfirmationMessage(selected),
              )}
              target="_blank"
            >
              <MessageCircle className="h-4 w-4" /> Escribir por WhatsApp
            </LinkButton>
          </aside>
        </div>
      ) : null}
    </div>
  );
}

function Actions({
  appointment,
  setSelected,
  setStatus,
}: {
  appointment: Appointment;
  setSelected: (appointment: Appointment) => void;
  setStatus: (id: string, status: AppointmentStatus) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        className="min-h-9 px-3"
        variant="secondary"
        onClick={() => setSelected(appointment)}
      >
        <Eye className="h-4 w-4" /> Ver
      </Button>
      <Button
        className="min-h-9 px-3"
        variant="success"
        onClick={() => setStatus(appointment.id, "confirmed")}
      >
        Confirmar
      </Button>
      <Button
        className="min-h-9 px-3"
        variant="secondary"
        onClick={() => setStatus(appointment.id, "completed")}
      >
        Completar
      </Button>
      <Button
        className="min-h-9 px-3"
        variant="danger"
        onClick={() => setStatus(appointment.id, "cancelled")}
      >
        Cancelar
      </Button>
    </div>
  );
}
