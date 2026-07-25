import { useState, useMemo } from "react";
import DataTable from "../../components/admin/DataTable";
import Badge from "../../components/admin/Badge";
import { useApi } from "../../hooks/useApi";
import { auditoriaService } from "../../services/api";

const filtros = ["Todos", "CREAR", "MODIFICAR", "ELIMINAR", "APROBAR"];

export default function AdminAuditoria() {
  const { data: registros, loading } = useApi(auditoriaService.getAll, []);
  const [filtroActivo, setFiltroActivo] = useState("Todos");

  const registrosFiltrados = useMemo(() => {
    if (!registros) return [];
    if (filtroActivo === "Todos") return registros;
    return registros.filter((r) => r.tipo === filtroActivo);
  }, [registros, filtroActivo]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display italic text-white">Historial de auditoría</h1>
        <p className="text-muted text-sm mt-1">CONTROLA — acciones de administradores sobre libros</p>
      </div>

      <div className="flex gap-2">
        {filtros.map((f) => (
          <button
            key={f}
            onClick={() => setFiltroActivo(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors
            ${filtroActivo === f
              ? "bg-brand-gradient text-white border-transparent"
              : "text-muted border-border hover:text-white hover:bg-bg-hover"}`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-muted text-sm py-10 text-center">Cargando historial...</div>
      ) : (
        <DataTable
          columns={["Acción", "Fecha", "Administrador", "Libro afectado"]}
          data={registrosFiltrados}
          renderRow={(c) => (
            <>
              <td className="px-5 py-3"><Badge status={c.tipo} /></td>
              <td className="px-5 py-3 text-muted">{c.fecha_control}</td>
              <td className="px-5 py-3 text-white">{c.admin}</td>
              <td className="px-5 py-3 text-muted">{c.libro}</td>
            </>
          )}
        />
      )}
    </div>
  );
}