import { CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { business } from "@/data/business";
import { Card } from "@/components/shared/Card";
import { LinkButton } from "@/components/shared/Button";
import { SectionHeader } from "@/components/shared/SectionHeader";
import {
  buildDeveloperDemoMessage,
  generateWhatsAppUrl,
} from "@/lib/whatsapp";

const developerUrl = generateWhatsAppUrl(
  business.developerPhone,
  buildDeveloperDemoMessage(),
);

export function BusinessDemoSection() {
  return (
    <section className="bg-white/70 py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-[0.85fr_1.15fr] md:px-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-[#7C3AED]">
            Negocio ficticio
          </p>
          <h2 className="mt-3 text-3xl font-black text-[#211C24]">
            Demo para Luma Beauty Studio
          </h2>
          <p className="mt-4 leading-7 text-[#6B7280]">
            Esta demo simula la agenda online de un centro estetico donde los
            clientes pueden reservar tratamientos y el negocio puede gestionar
            sus citas desde un panel administrativo.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Luma Beauty Studio", "Centro estetico en Loja"],
            ["Atencion", "Lunes a sabado"],
            ["Reservas", "Sujetas a confirmacion"],
            ["Canal", "Solicitud por WhatsApp"],
          ].map(([title, text]) => (
            <Card key={title}>
              <p className="font-black text-[#211C24]">{title}</p>
              <p className="mt-2 text-sm text-[#6B7280]">{text}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <SectionHeader
        title="Reserva sin llamadas ni esperas"
        description="Una experiencia clara para clientes que quieren elegir rapido y dejar toda la informacion lista para el negocio."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-5">
        {[
          "Elige el servicio que necesitas",
          "Consulta horarios disponibles",
          "Envia tu solicitud por WhatsApp",
          "Recibe confirmacion del negocio",
          "Revisa detalles antes de confirmar",
        ].map((item) => (
          <Card key={item} className="p-4">
            <CheckCircle2 className="mb-3 h-5 w-5 text-green-600" />
            <p className="text-sm font-bold text-[#211C24]">{item}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-[#211C24] py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-violet-200">
            Como funciona
          </p>
          <h2 className="mt-3 text-3xl font-black">
            Un flujo simple para clientes y facil de administrar
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {[
            "El cliente elige un servicio",
            "Selecciona fecha y hora",
            "Ingresa sus datos",
            "Envia la solicitud",
            "El negocio confirma la cita",
          ].map((item, index) => (
            <div key={item} className="rounded-2xl bg-white/10 p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white font-black text-[#7C3AED]">
                {index + 1}
              </span>
              <p className="mt-5 font-bold">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BusinessValueSection() {
  return (
    <section id="negocios" className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-[#7C3AED]">
            Para negocios
          </p>
          <h2 className="mt-3 text-3xl font-black text-[#211C24]">
            Organiza tus citas y atiende mejor a tus clientes
          </h2>
          <p className="mt-4 leading-7 text-[#6B7280]">
            ReservaPro ayuda a negocios locales a recibir solicitudes de citas,
            ordenar su agenda y reducir mensajes repetitivos por WhatsApp.
          </p>
          <LinkButton href={developerUrl} target="_blank" className="mt-6">
            <MessageCircle className="h-4 w-4" /> Quiero un sistema como este
          </LinkButton>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Menos tiempo respondiendo horarios manualmente",
            "Agenda visual de citas",
            "Estados de atencion",
            "Confirmacion por WhatsApp",
            "Mejor experiencia para clientes",
            "Ideal para negocios pequenos y profesionales independientes",
          ].map((item) => (
            <Card key={item} className="p-4">
              <Sparkles className="mb-3 h-5 w-5 text-[#F4A6B8]" />
              <p className="text-sm font-bold text-[#211C24]">{item}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const faqs = [
    [
      "La cita queda confirmada automaticamente?",
      "En esta demo la solicitud queda pendiente y el negocio confirma por WhatsApp.",
    ],
    [
      "Se puede conectar con Google Calendar?",
      "Si, en una version real se podria integrar con Google Calendar.",
    ],
    [
      "Se pueden enviar recordatorios?",
      "Si, se pueden agregar recordatorios por WhatsApp o correo.",
    ],
    [
      "Se puede adaptar a mi negocio?",
      "Si, el sistema puede adaptarse a consultorios, barberias, centros esteticos, talleres, veterinarias y otros negocios con citas.",
    ],
    [
      "Tiene panel administrativo?",
      "Si, esta demo incluye un panel administrativo basico para gestionar citas.",
    ],
    [
      "Se puede agregar pagos en linea?",
      "Si, podria agregarse como mejora en una version avanzada.",
    ],
  ];

  return (
    <section id="preguntas" className="bg-white/70 py-16">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <SectionHeader title="Preguntas frecuentes" />
        <div className="mt-10 grid gap-4">
          {faqs.map(([question, answer]) => (
            <Card key={question}>
              <h3 className="font-black text-[#211C24]">{question}</h3>
              <p className="mt-2 text-sm leading-6 text-[#6B7280]">{answer}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DeveloperPromoSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
      <div className="rounded-3xl bg-[#7C3AED] p-6 text-white shadow-xl shadow-violet-200 md:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-3xl font-black">
              Tienes un negocio y necesitas agenda online?
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-violet-100">
              Desarrollo sistemas web para negocios que necesitan organizar
              citas, mostrar servicios, recibir solicitudes y automatizar
              procesos simples.
            </p>
            <p className="mt-4 text-sm font-semibold text-white">
              WhatsApp: {business.developerPhone} · Correo:{" "}
              {business.developerEmail}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <LinkButton href={developerUrl} target="_blank" variant="secondary">
              Solicitar demo
            </LinkButton>
            <LinkButton href={developerUrl} target="_blank" variant="secondary">
              Escribir por WhatsApp
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-violet-100 bg-white py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm text-[#6B7280] md:flex-row md:items-center md:justify-between md:px-6">
        <p className="font-bold text-[#211C24]">ReservaPro · Demo agenda online</p>
        <p>Luma Beauty Studio · Loja, Ecuador</p>
      </div>
    </footer>
  );
}
