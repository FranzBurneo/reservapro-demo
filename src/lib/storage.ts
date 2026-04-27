import type { Appointment, AppointmentStatus } from "@/types/appointment";
import { mockAppointments } from "@/data/appointments";

const STORAGE_KEY = "reservapro-appointments";

function canUseStorage() {
  return typeof window !== "undefined" && "localStorage" in window;
}

export function getStoredAppointments(): Appointment[] {
  if (!canUseStorage()) return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Appointment[]) : [];
  } catch {
    return [];
  }
}

function setStoredAppointments(appointments: Appointment[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
}

export function saveAppointment(appointment: Appointment) {
  const stored = getStoredAppointments();
  setStoredAppointments([appointment, ...stored]);
}

export function updateStoredAppointment(id: string, status: AppointmentStatus) {
  const stored = getStoredAppointments();
  setStoredAppointments(
    stored.map((appointment) =>
      appointment.id === id ? { ...appointment, status } : appointment,
    ),
  );
}

export function mergeMockAndStoredAppointments() {
  const stored = getStoredAppointments();
  const storedIds = new Set(stored.map((appointment) => appointment.id));
  return [
    ...stored,
    ...mockAppointments.filter((appointment) => !storedIds.has(appointment.id)),
  ];
}
