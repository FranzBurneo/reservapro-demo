"use client";

import { services } from "@/data/services";
import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { formatCurrency } from "@/lib/currency";

export function ServicesSection() {
  function reserve(serviceId: string) {
    window.dispatchEvent(
      new CustomEvent("reservapro:service", { detail: { serviceId } }),
    );
    document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="servicios" className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <SectionHeader
        eyebrow="Servicios disponibles"
        title="Tratamientos listos para reservar"
        description="Servicios mock realistas para mostrar precios, duracion, categorias y disponibilidad desde una experiencia comercial."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Card key={service.id} className="flex flex-col">
            <div className="flex items-start justify-between gap-2">
              <Badge tone={service.badge ? "pink" : "violet"}>
                {service.badge ?? service.category}
              </Badge>
              <span className="text-lg font-black text-[#211C24]">
                {formatCurrency(service.price)}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-black text-[#211C24]">
              {service.name}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-[#6B7280]">
              {service.description}
            </p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-[#7C3AED]">
                {service.duration} min
              </span>
              <Button className="min-h-10 px-3" onClick={() => reserve(service.id)}>
                Reservar
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
