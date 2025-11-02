import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/", label: "Inicio" },
    { to: "/mm1", label: "M/M/1 — Un solo servidor" },
    { to: "/mms", label: "M/M/S — Varios servidores" },
    { to: "/about", label: "Guía y conceptos" },
  ];

  return (
    <nav className="bg-[#6145ED] text-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo simple */}
        <Link
          to="/"
          className="text-lg sm:text-xl font-semibold tracking-tight hover:text-[#00F9A6] transition-colors"
        >
          Calculadora de colas
        </Link>

        {/* Botón hamburguesa */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Links desktop */}
        <div className="hidden md:flex gap-8 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative group transition ${
                location.pathname === link.to
                  ? "text-[#00F9A6]"
                  : "hover:text-[#00F9A6]"
              }`}
            >
              {link.label}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-[#00F9A6] transition-all duration-300 ${
                  location.pathname === link.to
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              ></span>
            </Link>
          ))}
        </div>
      </div>

      {/* Menú móvil animado */}
      <div
        className={`md:hidden bg-[#533AD8] overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col divide-y divide-[#5b3ee0] text-sm">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={() => setOpen(false)}
                className={`block py-3 px-6 transition ${
                  location.pathname === link.to
                    ? "text-[#00F9A6]"
                    : "hover:text-[#00F9A6]"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
