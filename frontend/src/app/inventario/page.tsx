
"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    Search,
    Server,
    Database,
    Monitor,
    ShieldCheck,
    RefreshCw,
    Plus,
    X,
} from "lucide-react";

import { apiFetch } from "@/lib/api";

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

const typeLabels: Record<string, string> = {
    SERVER: "Servidor",
    DATABASE: "Base de datos",
    APPLICATION: "Aplicación",
    API: "API",
    NETWORK: "Red",
    SERVICE: "Servicio",
};

export default function InventoryPage() {
    const [assets, setAssets] = useState<Asset[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("ALL");
    const [environmentFilter, setEnvironmentFilter] = useState("ALL");
    const [criticalityFilter, setCriticalityFilter] = useState("ALL");

    const [formOpen, setFormOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        asset_type: "SERVER",
        environment: "PRODUCTION",
        hostname: "",
        ip_address: "",
        description: "",
        criticality: "MEDIUM",
        status: "ACTIVE",
    });

    async function loadAssets() {
        try {
            setLoading(true);
            setError(null);

            const data = await apiFetch<Asset[]>("/assets/");
            setAssets(data);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Error al cargar los activos"
            );
        } finally {
            setLoading(false);
        }
    }

    async function handleCreateAsset(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            setSaving(true);
            setFormError(null);
            setSuccessMessage("");

            await apiFetch<Asset>("/assets/", {
                method: "POST",
                body: JSON.stringify({
                    ...formData,
                    hostname: formData.hostname || null,
                    ip_address: formData.ip_address || null,
                    description: formData.description || null,
                }),
            });

            await loadAssets();

            setFormData({
                name: "",
                asset_type: "SERVER",
                environment: "PRODUCTION",
                hostname: "",
                ip_address: "",
                description: "",
                criticality: "MEDIUM",
                status: "ACTIVE",
            });

            setFormOpen(false);
            setSuccessMessage("Activo tecnológico registrado correctamente.");
        } catch (err) {
            setFormError(
                err instanceof Error ? err.message : "No se pudo registrar el activo."
            );
        } finally {
            setSaving(false);
        }
    }

    useEffect(() => {
        loadAssets();
    }, []);

    const filteredAssets = useMemo(() => {
        return assets.filter((asset) => {
            const searchMatch =
                `${asset.name} ${asset.hostname ?? ""} ${asset.ip_address ?? ""}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const typeMatch =
                typeFilter === "ALL" || asset.asset_type === typeFilter;

            const environmentMatch =
                environmentFilter === "ALL" ||
                asset.environment === environmentFilter;

            const criticalityMatch =
                criticalityFilter === "ALL" ||
                asset.criticality === criticalityFilter;

            return (
                searchMatch &&
                typeMatch &&
                environmentMatch &&
                criticalityMatch
            );
        });
    }, [assets, search, typeFilter, environmentFilter, criticalityFilter]);

    const criticalAssets = assets.filter(
        (asset) =>
            asset.criticality === "CRITICAL" ||
            asset.criticality === "HIGH"
    ).length;

    const activeAssets = assets.filter(
        (asset) => asset.status === "ACTIVE"
    ).length;

    const environments = Array.from(
        new Set(assets.map((asset) => asset.environment))
    );

    return (
        <div className="min-h-screen bg-[#0b1120] text-slate-100">
            <header className="flex h-20 items-center justify-between border-b border-slate-800 px-5 md:px-8">
                <div>
                    <p className="text-sm text-slate-400">
                        Workspace / Inventario TI
                    </p>
                    <h1 className="text-xl font-semibold">
                        Inventario tecnológico
                    </h1>
                </div>

                <Link
                    href="/"
                    className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
                >
                    <ArrowLeft size={16} />
                    Dashboard
                </Link>
            </header>

            <main className="space-y-7 p-5 md:p-8">
                <section>
                    <h2 className="text-2xl font-bold">
                        Activos tecnológicos
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                        Administración y consulta de los activos registrados en Radar TI.
                    </p>
                </section>

                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {[
                        {
                            label: "Total de activos",
                            value: assets.length,
                            icon: Server,
                        },
                        {
                            label: "Activos activos",
                            value: activeAssets,
                            icon: ShieldCheck,
                        },
                        {
                            label: "Alta criticidad",
                            value: criticalAssets,
                            icon: Database,
                        },
                        {
                            label: "Tipos registrados",
                            value: new Set(assets.map((a) => a.asset_type)).size,
                            icon: Monitor,
                        },
                    ].map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className="rounded-xl border border-slate-800 bg-[#111c31] p-5"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-slate-400">
                                        {item.label}
                                    </p>
                                    <Icon size={20} className="text-blue-400" />
                                </div>
                                <p className="mt-4 text-3xl font-bold">
                                    {loading ? "..." : item.value}
                                </p>
                            </div>
                        );
                    })}
                </section>

                {successMessage && (
                    <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-400">
                        {successMessage}
                    </div>
                )}

                <section className="rounded-xl border border-slate-800 bg-[#111c31] p-5">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="font-semibold">Listado de activos</h3>
                            <p className="mt-1 text-sm text-slate-500">
                                {filteredAssets.length} resultados encontrados
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => {
                                    setFormOpen(!formOpen);
                                    setFormError(null);
                                }}
                                className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-500"
                            >
                                {formOpen ? <X size={16} /> : <Plus size={16} />}
                                {formOpen ? "Cerrar formulario" : "Nuevo activo"}
                            </button>

                            <button
                                onClick={loadAssets}
                                disabled={loading}
                                className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-50"
                            >
                                <RefreshCw size={15} />
                                Actualizar
                            </button>
                        </div>
                    </div>

                    {formOpen && (
                        <form
                            onSubmit={handleCreateAsset}
                            className="mb-6 rounded-xl border border-blue-500/20 bg-[#0b1120] p-5"
                        >
                            <h4 className="mb-5 font-semibold">
                                Registrar nuevo activo tecnológico
                            </h4>

                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                <div>
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Nombre del activo *
                                    </label>
                                    <input
                                        required
                                        minLength={2}
                                        maxLength={150}
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        placeholder="Ej: Servidor de aplicaciones"
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Tipo de activo *
                                    </label>
                                    <select
                                        value={formData.asset_type}
                                        onChange={(e) =>
                                            setFormData({ ...formData, asset_type: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm"
                                    >
                                        <option value="SERVER">Servidor</option>
                                        <option value="DATABASE">Base de datos</option>
                                        <option value="APPLICATION">Aplicación</option>
                                        <option value="API">API</option>
                                        <option value="NETWORK">Red</option>
                                        <option value="SERVICE">Servicio</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Entorno *
                                    </label>
                                    <select
                                        value={formData.environment}
                                        onChange={(e) =>
                                            setFormData({ ...formData, environment: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm"
                                    >
                                        <option value="PRODUCTION">Producción</option>
                                        <option value="DEVELOPMENT">Desarrollo</option>
                                        <option value="TEST">Pruebas</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Hostname
                                    </label>
                                    <input
                                        value={formData.hostname}
                                        onChange={(e) =>
                                            setFormData({ ...formData, hostname: e.target.value })
                                        }
                                        placeholder="SRV-APP-01"
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Dirección IP
                                    </label>
                                    <input
                                        value={formData.ip_address}
                                        onChange={(e) =>
                                            setFormData({ ...formData, ip_address: e.target.value })
                                        }
                                        placeholder="192.168.1.20"
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Criticidad *
                                    </label>
                                    <select
                                        value={formData.criticality}
                                        onChange={(e) =>
                                            setFormData({ ...formData, criticality: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm"
                                    >
                                        <option value="CRITICAL">Crítica</option>
                                        <option value="HIGH">Alta</option>
                                        <option value="MEDIUM">Media</option>
                                        <option value="LOW">Baja</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Estado *
                                    </label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) =>
                                            setFormData({ ...formData, status: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm"
                                    >
                                        <option value="ACTIVE">Activo</option>
                                        <option value="INACTIVE">Inactivo</option>
                                        <option value="MAINTENANCE">En mantenimiento</option>
                                    </select>
                                </div>

                                <div className="md:col-span-2 xl:col-span-3">
                                    <label className="mb-2 block text-sm text-slate-400">
                                        Descripción
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={formData.description}
                                        onChange={(e) =>
                                            setFormData({ ...formData, description: e.target.value })
                                        }
                                        placeholder="Describe la función del activo tecnológico..."
                                        className="w-full rounded-lg border border-slate-700 bg-[#111c31] px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            {formError && (
                                <p className="mt-4 text-sm text-red-400">{formError}</p>
                            )}

                            <div className="mt-5 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 disabled:opacity-50"
                                >
                                    {saving ? "Registrando..." : "Guardar activo"}
                                </button>
                            </div>
                        </form>
                    )}

                    <div className="mb-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                        <div className="relative">
                            <Search
                                size={16}
                                className="absolute left-3 top-3 text-slate-500"
                            />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar activo..."
                                className="w-full rounded-lg border border-slate-700 bg-[#0b1120] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="rounded-lg border border-slate-700 bg-[#0b1120] px-3 py-2.5 text-sm"
                        >
                            <option value="ALL">Todos los tipos</option>
                            {Object.entries(typeLabels).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>

                        <select
                            value={environmentFilter}
                            onChange={(e) => setEnvironmentFilter(e.target.value)}
                            className="rounded-lg border border-slate-700 bg-[#0b1120] px-3 py-2.5 text-sm"
                        >
                            <option value="ALL">Todos los entornos</option>
                            {environments.map((environment) => (
                                <option key={environment} value={environment}>
                                    {environment}
                                </option>
                            ))}
                        </select>

                        <select
                            value={criticalityFilter}
                            onChange={(e) => setCriticalityFilter(e.target.value)}
                            className="rounded-lg border border-slate-700 bg-[#0b1120] px-3 py-2.5 text-sm"
                        >
                            <option value="ALL">Todas las criticidades</option>
                            <option value="CRITICAL">Crítica</option>
                            <option value="HIGH">Alta</option>
                            <option value="MEDIUM">Media</option>
                            <option value="LOW">Baja</option>
                        </select>
                    </div>

                    {error && (
                        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                            No se pudieron cargar los activos: {error}
                        </div>
                    )}

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-slate-700 text-xs uppercase text-slate-500">
                                <tr>
                                    <th className="px-4 py-3">Activo</th>
                                    <th className="px-4 py-3">Tipo</th>
                                    <th className="px-4 py-3">Entorno</th>
                                    <th className="px-4 py-3">Hostname / IP</th>
                                    <th className="px-4 py-3">Criticidad</th>
                                    <th className="px-4 py-3">Estado</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-800">
                                {loading ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                                            Cargando activos...
                                        </td>
                                    </tr>
                                ) : filteredAssets.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                                            No se encontraron activos.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredAssets.map((asset) => (
                                        <tr
                                            key={asset.id}
                                            className="hover:bg-slate-800/40"
                                        >
                                            <td className="px-4 py-4 font-medium">
                                                {asset.name}
                                                <p className="mt-1 text-xs text-slate-500">
                                                    ID: {asset.id}
                                                </p>
                                            </td>
                                            <td className="px-4 py-4 text-slate-300">
                                                {typeLabels[asset.asset_type] ?? asset.asset_type}
                                            </td>
                                            <td className="px-4 py-4 text-slate-300">
                                                {asset.environment}
                                            </td>
                                            <td className="px-4 py-4 text-slate-400">
                                                {asset.hostname ?? "—"}
                                                <p className="mt-1 text-xs">
                                                    {asset.ip_address ?? "—"}
                                                </p>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className={`rounded-full px-2.5 py-1 text-xs ${asset.criticality === "CRITICAL"
                                                    ? "bg-red-500/15 text-red-400"
                                                    : asset.criticality === "HIGH"
                                                        ? "bg-orange-500/15 text-orange-400"
                                                        : asset.criticality === "MEDIUM"
                                                            ? "bg-yellow-500/15 text-yellow-400"
                                                            : "bg-slate-700 text-slate-300"
                                                    }`}>
                                                    {asset.criticality}
                                                </span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className={`text-xs ${asset.status === "ACTIVE"
                                                    ? "text-emerald-400"
                                                    : "text-slate-400"
                                                    }`}>
                                                    {asset.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}
