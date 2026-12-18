
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Server,
  ShieldAlert,
  ClipboardCheck,
  Bell,
  Settings,
  Search,
  Activity,
  Database,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Inventario TI", icon: Server, href: "/inventario" },
  { label: "Riesgos", icon: ShieldAlert, href: null },
  { label: "Controles", icon: ClipboardCheck, href: null },
  { label: "Alertas", icon: Bell, href: null },
];

interface Asset {
  id: number;
  name: string;
  asset_type: string;
  environment: string;
  hostname: string | null;
  ip_address: string | null;
  description: string | null;
  criticality: string;
  status: string;
  created_at: string;
  updated_at: string;
}

const indicators = [
  {
    title: "Activos tecnológicos",
    value: "—",
    description: "Inventario registrado",
    icon: Server,
  },
  {
    title: "Riesgos identificados",
    value: "—",
    description: "Evaluaciones registradas",
    icon: ShieldAlert,
  },
  {
    title: "Controles activos",
    value: "—",
    description: "Controles implementados",
    icon: ShieldCheck,
  },
  {
    title: "Alertas pendientes",
    value: "—",
    description: "Eventos por revisar",
    icon: Bell,
  },
];

export default function Home() {

  const [assets, setAssets] = useState<Asset[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    apiFetch<Asset[]>("/assets/")
      .then((data) => {
        setAssets(data);
      })
      .catch((err: Error) => {
        setError(err.message);
      });
  }, []);

  return (
    <div className="flex min-h-screen bg-[#0b1120] text-slate-100">

      {/* SIDEBAR */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-[#0f172a] p-5 md:flex md:flex-col">

        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
            <Activity size={22} />
          </div>

          <div>
            <h1 className="text-lg font-bold">RADAR TI</h1>
            <p className="text-xs text-slate-500">
              Technology Risk Platform
            </p>
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            const className = `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${active
                ? "bg-blue-600/15 text-blue-400"
                : "text-slate-400 hover:bg-slate-800"
              }`;

            if (!item.href) {
              return (
                <div
                  key={item.label}
                  className={`${className} cursor-not-allowed opacity-50`}
                >
                  <Icon size={19} />
                  {item.label}
                </div>
              );
            }

            return (
              <Link key={item.label} href={item.href} className={className}>
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-slate-800 pt-5">
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Settings size={18} />
            Configuración
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="min-w-0 flex-1">

        {/* HEADER */}
        <header className="flex h-20 items-center justify-between border-b border-slate-800 px-5 md:px-8">
          <div>
            <p className="text-sm text-slate-400">
              Workspace / Overview
            </p>
            <h2 className="text-xl font-semibold">
              Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 sm:flex">
              <Search size={16} className="text-slate-500" />
              <span className="text-sm text-slate-500">
                Buscar...
              </span>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 font-semibold">
              A
            </div>
          </div>
        </header>

        {/* CONTENT */}
        <div className="space-y-8 p-5 md:p-8">

          <section className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold">
                Panorama tecnológico
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Visión general del estado de tu infraestructura TI.
              </p>
            </div>

            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
              ● Plataforma operativa
            </div>
          </section>

          {/* KPI CARDS */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {indicators.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-800 bg-[#111c31] p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">
                      {item.title}
                    </p>
                    <Icon size={20} className="text-blue-400" />
                  </div>

                  <p className="mt-5 text-3xl font-bold">
                    {item.title === "Activos tecnológicos"
                      ? assets === null
                        ? "..."
                        : assets.length
                      : item.value}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
            {error && (
              <p className="text-sm text-red-400">
                No se pudieron cargar los activos: {error}
              </p>
            )}
          </section>

          {/* MAIN PANELS */}
          <section className="grid gap-5 xl:grid-cols-3">

            <div className="rounded-xl border border-slate-800 bg-[#111c31] p-6 xl:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">
                    Exposición tecnológica
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Resumen de riesgos identificados
                  </p>
                </div>

                <ArrowUpRight size={19} className="text-slate-500" />
              </div>

              <div className="flex min-h-64 flex-col items-center justify-center text-center">
                <ShieldAlert size={42} className="text-slate-600" />

                <p className="mt-4 font-medium text-slate-300">
                  Sin evaluaciones de riesgo
                </p>

                <p className="mt-2 max-w-sm text-sm text-slate-500">
                  Cuando registremos y evaluemos riesgos,
                  aquí visualizaremos su distribución por criticidad.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#111c31] p-6">
              <h3 className="font-semibold">
                Estado de la plataforma
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Componentes de Radar TI
              </p>

              <div className="mt-6 space-y-5">
                {[
                  ["API Backend", "Operativo"],
                  ["Base de datos", "Operativa"],
                  ["Inventario TI", "Inicializado"],
                ].map(([name, status]) => (
                  <div key={name} className="flex justify-between gap-2">
                    <span className="text-sm text-slate-300">
                      {name}
                    </span>
                    <span className="text-xs text-emerald-400">
                      ● {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* INVENTORY PREVIEW */}
          <section className="rounded-xl border border-slate-800 bg-[#111c31] p-6">
            <div className="flex items-center gap-3">
              <Database className="text-blue-400" size={22} />

              <div>
                <h3 className="font-semibold">
                  Inventario tecnológico
                </h3>
                <p className="text-sm text-slate-500">
                  Próximamente: activos conectados a PostgreSQL.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-dashed border-slate-700 p-8 text-center">
              <Server size={30} className="mx-auto text-slate-600" />
              <p className="mt-3 text-sm text-slate-400">
                Preparando visualización de activos tecnológicos.
              </p>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

