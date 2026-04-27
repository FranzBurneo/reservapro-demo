import type { Appointment } from "@/types/appointment";
import { business } from "@/data/business";
import { formatDate } from "@/lib/dates";

function normalizePhone(phone: string) {
  return phone.replace(/[^\d]/g, "");
}

export function generateWhatsAppUrl(phone: string, message: string) {
  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(message)}`;
}

export function buildBookingRequestMessage(appointment: Appointment) {
  return `Hola, quiero solicitar una cita en ${business.name}:

Servicio: ${appointment.serviceName}
Fecha: ${formatDate(appointment.date)}
Hora: ${appointment.time}
Nombre: ${appointment.customerName}
Telefono: ${appointment.customerPhone}
Nota: ${appointment.notes || "Sin nota"}

Quedo atento/a a la confirmacion.`;
}

export function buildAppointmentConfirmationMessage(appointment: Appointment) {
  return `Hola ${appointment.customerName}, te escribimos de ${business.name} para confirmar tu cita de ${appointment.serviceName} el ${formatDate(appointment.date)} a las ${appointment.time}.`;
}

export function buildDeveloperDemoMessage() {
  return "Hola, me interesa un sistema de agenda online como ReservaPro para mi negocio.";
}
