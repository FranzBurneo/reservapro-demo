"use client";

import Link from "next/link";
import { CalendarCheck, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button, LinkButton } from "@/components/shared/Button";

const links = [
  ["Inicio", "#inicio"],
  ["Servicios", "#servicios"],
  ["Reservar", "#reservar"],
  ["Como funciona", "#como-funciona"],
  ["Para negocios", "#negocios"],
  ["Preguntas", "#preguntas"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/80 bg-[#FAF7F5]/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#7C3AED] text-white">
            <CalendarCheck className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-base font-black text-[#211C24]">
              ReservaPro
            </span>
            <span className="text-xs font-semibold text-[#7C3AED]">
              Demo agenda online
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-semibold text-[#6B7280] hover:text-[#211C24]"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <LinkButton href="#reservar" className="min-h-10 px-3">
            Reservar cita
          </LinkButton>
          <LinkButton href="/admin" variant="secondary" className="min-h-10 px-3">
            Ver panel demo
          </LinkButton>
        </div>

        <Button
          aria-label="Abrir menu"
          className="md:hidden"
          variant="secondary"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {open ? (
        <div className="border-t border-violet-100 bg-white px-4 py-4 md:hidden">
          <div className="grid gap-2">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[#211C24] hover:bg-violet-50"
              >
                {label}
              </a>
            ))}
            <LinkButton href="/admin" variant="secondary" className="mt-2">
              Ver panel demo
            </LinkButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
