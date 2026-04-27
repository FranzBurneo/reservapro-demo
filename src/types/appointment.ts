export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type Appointment = {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
};

export type AppointmentFilters = {
  status: "all" | AppointmentStatus;
  date: string;
  serviceId: string;
  query: string;
};
