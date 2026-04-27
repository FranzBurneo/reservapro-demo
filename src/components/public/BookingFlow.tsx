"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { services } from "@/data/services";
import type { Service } from "@/types/service";
import type { Appointment } from "@/types/appointment";
import {
  createAppointment,
  getAvailableDates,
  getAvailableTimeSlots,
} from "@/lib/booking";
import { formatCurrency } from "@/lib/currency";
import { formatDate } from "@/lib/dates";
import { buildBookingRequestMessage, generateWhatsAppUrl } from "@/lib/whatsapp";
import { business } from "@/data/business";
import {
  mergeMockAndStoredAppointments,
  saveAppointment,
} from "@/lib/storage";
import { Badge } from "@/components/shared/Badge";
import { Button, LinkButton } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { cn } from "@/lib/utils";

type CustomerForm = {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes: string;
};

export function BookingFlow({ initialServiceId }: { initialServiceId?: string }) {
  const [step, setStep] = useState(1);
  const [appointments, setAppointments] = useState<Appointment[]>(
    mergeMockAndStoredAppointments,
  );
  const [selectedService, setSelectedService] = useState<Service | null>(
    services.find((service) => service.id === initialServiceId) ?? null,
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [form, setForm] = useState<CustomerForm>({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedAppointment, setConfirmedAppointment] =
    useState<Appointment | null>(null);

  useEffect(() => {
    function selectFromServices(event: Event) {
      const serviceId = (event as CustomEvent<{ serviceId: string }>).detail
        ?.serviceId;
      const nextService = services.find((service) => service.id === serviceId);
      if (nextService) {
        setSelectedService(nextService);
        setStep(1);
      }
    }

    window.addEventListener("reservapro:service", selectFromServices);
    return () =>
      window.removeEventListener("reservapro:service", selectFromServices);
  }, []);

  const dates = useMemo(() => getAvailableDates(), []);
  const slots = useMemo(
    () => getAvailableTimeSlots(selectedDate, selectedService, appointments),
    [selectedDate, selectedService, appointments],
  );

  const draftAppointment = useMemo(() => {
    if (!selectedService || !selectedDate || !selectedTime) return null;
    return createAppointment({
      ...form,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
    });
  }, [form, selectedDate, selectedService, selectedTime]);

  function validateCustomerForm() {
    const nextErrors: Record<string, string> = {};
    if (!form.customerName.trim()) nextErrors.customerName = "Ingresa tu nombre.";
    if (!form.customerPhone.trim()) nextErrors.customerPhone = "Ingresa tu telefono.";
    if (
      form.customerEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail)
    ) {
      nextErrors.customerEmail = "Ingresa un correo valido.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function confirmBooking() {
    if (!selectedService || !selectedDate || !selectedTime || !validateCustomerForm()) {
      return;
    }

    const appointment = createAppointment({
      ...form,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
    });
    saveAppointment(appointment);
    setAppointments((current) => [appointment, ...current]);
    setConfirmedAppointment(appointment);
    setStep(5);
  }

  const whatsappAppointment = confirmedAppointment ?? draftAppointment;
  const whatsappUrl = whatsappAppointment
    ? generateWhatsAppUrl(
        business.phone,
        buildBookingRequestMessage(whatsappAppointment),
      )
    : "#";

  return (
    <section id="reservar" className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <Card className="h-fit lg:sticky lg:top-24">
          <p className="text-sm font-bold uppercase tracking-wide text-[#7C3AED]">
            Reserva demo
          </p>
          <h2 className="mt-3 text-3xl font-black text-[#211C24]">
            Agenda una cita en Luma Beauty Studio
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#6B7280]">
            Completa el flujo como lo haria un cliente real. La solicitud queda
            pendiente y tambien se puede enviar por WhatsApp.
          </p>
          <div className="mt-6 grid gap-2">
            {["Servicio", "Fecha", "Hora", "Datos", "Confirmacion"].map(
              (label, index) => (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-3 rounded-xl p-3 text-sm font-semibold",
                    step >= index + 1
                      ? "bg-violet-100 text-[#211C24]"
                      : "bg-gray-50 text-[#6B7280]",
                  )}
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-xs text-[#7C3AED]">
                    {index + 1}
                  </span>
                  {label}
                </div>
              ),
            )}
          </div>
        </Card>

        <Card>
          {step === 1 ? (
            <div>
              <h3 className="text-xl font-black text-[#211C24]">
                1. Selecciona un servicio
              </h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {services.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition",
                      selectedService?.id === service.id
                        ? "border-[#7C3AED] bg-violet-50"
                        : "border-gray-100 bg-white hover:border-violet-200",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <Badge tone={service.badge ? "pink" : "violet"}>
                        {service.badge ?? service.category}
                      </Badge>
                      <span className="font-black text-[#211C24]">
                        {formatCurrency(service.price)}
                      </span>
                    </div>
                    <h4 className="mt-3 font-black text-[#211C24]">
                      {service.name}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-[#6B7280]">
                      {service.description}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-[#7C3AED]">
                      {service.duration} min
                    </p>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <Button disabled={!selectedService} onClick={() => setStep(2)}>
                  Continuar
                </Button>
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <h3 className="text-xl font-black text-[#211C24]">
                2. Selecciona una fecha
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {dates.map((item) => (
                  <button
                    key={item.date}
                    type="button"
                    onClick={() => setSelectedDate(item.date)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition",
                      selectedDate === item.date
                        ? "border-[#7C3AED] bg-violet-50"
                        : "border-gray-100 bg-white hover:border-violet-200",
                    )}
                  >
                    <span className="block font-black text-[#211C24]">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs text-[#6B7280]">
                      {item.fullLabel}
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-between gap-3">
                <Button variant="secondary" onClick={() => setStep(1)}>
                  Volver
                </Button>
                <Button disabled={!selectedDate} onClick={() => setStep(3)}>
                  Continuar
                </Button>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <h3 className="text-xl font-black text-[#211C24]">
                3. Selecciona una hora
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {slots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setSelectedTime(slot.time)}
                    className={cn(
                      "rounded-2xl border p-4 text-center font-black transition",
                      selectedTime === slot.time
                        ? "border-[#7C3AED] bg-violet-50 text-[#7C3AED]"
                        : "border-gray-100 bg-white text-[#211C24] hover:border-violet-200",
                      !slot.available && "bg-gray-100 text-gray-400",
                    )}
                  >
                    {slot.time}
                    {!slot.available ? (
                      <span className="block text-xs font-semibold">Ocupado</span>
                    ) : null}
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-between gap-3">
                <Button variant="secondary" onClick={() => setStep(2)}>
                  Volver
                </Button>
                <Button disabled={!selectedTime} onClick={() => setStep(4)}>
                  Continuar
                </Button>
              </div>
            </div>
          ) : null}

          {step === 4 ? (
            <div>
              <h3 className="text-xl font-black text-[#211C24]">
                4. Ingresa tus datos
              </h3>
              <div className="mt-5 grid gap-4">
                <Field
                  label="Nombre completo"
                  value={form.customerName}
                  error={errors.customerName}
                  onChange={(value) => setForm({ ...form, customerName: value })}
                />
                <Field
                  label="Telefono"
                  value={form.customerPhone}
                  error={errors.customerPhone}
                  onChange={(value) => setForm({ ...form, customerPhone: value })}
                />
                <Field
                  label="Correo opcional"
                  type="email"
                  value={form.customerEmail}
                  error={errors.customerEmail}
                  onChange={(value) => setForm({ ...form, customerEmail: value })}
                />
                <label className="grid gap-2 text-sm font-semibold text-[#211C24]">
                  Nota opcional
                  <textarea
                    value={form.notes}
                    onChange={(event) =>
                      setForm({ ...form, notes: event.target.value })
                    }
                    className="min-h-24 rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-[#7C3AED]"
                    placeholder="Ej: Tengo piel sensible, prefiero horario puntual..."
                  />
                </label>
              </div>
              <div className="mt-6 flex justify-between gap-3">
                <Button variant="secondary" onClick={() => setStep(3)}>
                  Volver
                </Button>
                <Button onClick={() => validateCustomerForm() && setStep(5)}>
                  Ver resumen
                </Button>
              </div>
            </div>
          ) : null}

          {step === 5 && draftAppointment ? (
            <div>
              {confirmedAppointment ? (
                <div className="mb-5 rounded-2xl bg-green-50 p-4 text-sm font-semibold text-green-700">
                  <CheckCircle2 className="mr-2 inline h-5 w-5" />
                  Tu solicitud de cita fue registrada. El negocio confirmara la
                  disponibilidad por WhatsApp.
                </div>
              ) : null}
              <h3 className="text-xl font-black text-[#211C24]">
                5. Confirma tu solicitud
              </h3>
              <div className="mt-5 grid gap-3 rounded-2xl bg-[#FAF7F5] p-4">
                {[
                  ["Servicio", draftAppointment.serviceName],
                  ["Fecha", formatDate(draftAppointment.date)],
                  ["Hora", draftAppointment.time],
                  ["Duracion", `${draftAppointment.duration} min`],
                  ["Precio", formatCurrency(draftAppointment.price)],
                  ["Cliente", draftAppointment.customerName],
                  ["Telefono", draftAppointment.customerPhone],
                  ["Nota", draftAppointment.notes || "Sin nota"],
                  ["Estado inicial", "Pendiente"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 text-sm">
                    <span className="text-[#6B7280]">{label}</span>
                    <span className="text-right font-bold text-[#211C24]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                {!confirmedAppointment ? (
                  <>
                    <Button variant="secondary" onClick={() => setStep(4)}>
                      Volver
                    </Button>
                    <Button onClick={confirmBooking}>Confirmar solicitud</Button>
                  </>
                ) : null}
                <LinkButton href={whatsappUrl} target="_blank" rel="noreferrer">
                  <Send className="h-4 w-4" /> Enviar por WhatsApp
                </LinkButton>
              </div>
            </div>
          ) : null}
        </Card>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-[#211C24]">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 rounded-xl border border-gray-200 bg-white px-3 py-2 outline-none focus:border-[#7C3AED]"
      />
      {error ? <span className="text-xs font-semibold text-red-600">{error}</span> : null}
    </label>
  );
}
