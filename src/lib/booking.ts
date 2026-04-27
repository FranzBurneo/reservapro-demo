import type {
  Appointment,
  AppointmentFilters,
  AppointmentStatus,
} from "@/types/appointment";
import type { Service } from "@/types/service";
import { getNextAvailableDays, toDateKey } from "@/lib/dates";

export const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

export function getAvailableDates() {
  return getNextAvailableDays(14);
}

export function getAvailableTimeSlots(
  date: string,
  _service: Service | null,
  appointments: Appointment[],
) {
  const busySlots = new Set(
    appointments
      .filter(
        (appointment) =>
          appointment.date === date && appointment.status !== "cancelled",
      )
      .map((appointment) => appointment.time),
  );

  return timeSlots.map((time) => ({
    time,
    available: !busySlots.has(time),
  }));
}

export function createAppointment(input: {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  service: Service;
  date: string;
  time: string;
  notes?: string;
}): Appointment {
  return {
    id: `apt-${Date.now()}`,
    customerName: input.customerName.trim(),
    customerPhone: input.customerPhone.trim(),
    customerEmail: input.customerEmail?.trim() || undefined,
    serviceId: input.service.id,
    serviceName: input.service.name,
    date: input.date,
    time: input.time,
    duration: input.service.duration,
    price: input.service.price,
    notes: input.notes?.trim() || undefined,
    status: "pending",
    createdAt: new Date().toISOString(),
  };
}

export function updateAppointmentStatus(
  appointments: Appointment[],
  id: string,
  status: AppointmentStatus,
) {
  return appointments.map((appointment) =>
    appointment.id === id ? { ...appointment, status } : appointment,
  );
}

export function calculateDailyMetrics(appointments: Appointment[]) {
  const today = toDateKey(new Date());
  const todayAppointments = appointments.filter(
    (appointment) => appointment.date === today,
  );
  const countByStatus = (status: AppointmentStatus) =>
    todayAppointments.filter((appointment) => appointment.status === status)
      .length;

  return {
    todayCount: todayAppointments.length,
    pending: countByStatus("pending"),
    confirmed: countByStatus("confirmed"),
    cancelled: countByStatus("cancelled"),
    estimatedRevenue: todayAppointments
      .filter((appointment) =>
        ["confirmed", "completed"].includes(appointment.status),
      )
      .reduce((total, appointment) => total + appointment.price, 0),
  };
}

export function filterAppointments(
  appointments: Appointment[],
  filters: AppointmentFilters,
) {
  return appointments.filter((appointment) => {
    const matchesStatus =
      filters.status === "all" || appointment.status === filters.status;
    const matchesDate = !filters.date || appointment.date === filters.date;
    const matchesService =
      filters.serviceId === "all" || appointment.serviceId === filters.serviceId;
    const query = filters.query.trim().toLowerCase();
    const matchesQuery =
      !query ||
      appointment.customerName.toLowerCase().includes(query) ||
      appointment.customerPhone.toLowerCase().includes(query);

    return matchesStatus && matchesDate && matchesService && matchesQuery;
  });
}

export function getMostBookedServices(appointments: Appointment[]) {
  const totals = appointments.reduce<Record<string, { name: string; count: number }>>(
    (acc, appointment) => {
      acc[appointment.serviceId] = acc[appointment.serviceId] ?? {
        name: appointment.serviceName,
        count: 0,
      };
      acc[appointment.serviceId].count += 1;
      return acc;
    },
    {},
  );

  return Object.values(totals)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);
}
