import type { Service } from "@/types/service";

export const services: Service[] = [
  {
    id: "limpieza-facial",
    name: "Limpieza facial profunda",
    duration: 60,
    price: 25,
    category: "Facial",
    description:
      "Tratamiento de limpieza, exfoliacion e hidratacion para renovar la piel.",
  },
  {
    id: "masaje-relajante",
    name: "Masaje relajante",
    duration: 45,
    price: 30,
    category: "Spa",
    description: "Sesion de masaje corporal para reducir tension y estres.",
  },
  {
    id: "manicure-spa",
    name: "Manicure spa",
    duration: 40,
    price: 15,
    category: "Unas",
    description: "Cuidado completo de manos, limado, cuticula e hidratacion.",
  },
  {
    id: "pedicure-spa",
    name: "Pedicure spa",
    duration: 45,
    price: 18,
    category: "Unas",
    description: "Cuidado completo de pies con exfoliacion e hidratacion.",
  },
  {
    id: "diseno-cejas",
    name: "Diseno de cejas",
    duration: 30,
    price: 12,
    category: "Belleza",
    description: "Perfilado y diseno de cejas segun el rostro.",
  },
  {
    id: "maquillaje-social",
    name: "Maquillaje social",
    duration: 75,
    price: 35,
    category: "Maquillaje",
    description:
      "Maquillaje profesional para eventos, reuniones o sesiones fotograficas.",
  },
  {
    id: "depilacion-facial",
    name: "Depilacion facial",
    duration: 30,
    price: 10,
    category: "Facial",
    description: "Depilacion suave en zonas faciales seleccionadas.",
  },
  {
    id: "paquete-relax",
    name: "Paquete relax",
    duration: 90,
    price: 45,
    category: "Promo",
    description: "Masaje relajante + limpieza facial basica.",
    badge: "Popular",
  },
];
