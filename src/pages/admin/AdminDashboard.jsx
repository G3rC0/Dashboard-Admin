import { BookOpen, ClipboardList, Star, MessageSquare } from "lucide-react";
import StatCard from "../../components/admin/StatCard";
import { useApi } from "../../hooks/useApi";
import { statsService } from "../../services/api";

export default function AdminDashboard() {
  const { data: stats, loading } = useApi(statsService.getResumen, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display italic text-white">Resumen general</h1>
        <p className="text-muted text-sm mt-1">Vista general de la biblioteca digital</p>
      </div>

      {loading ? (
        <div className="text-muted text-sm">Cargando estadísticas...</div>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Libros totales" value={stats.totalLibros} icon={BookOpen} />
          <StatCard label="Préstamos activos" value={stats.prestamosActivos} icon={ClipboardList} />
          <StatCard label="Reseñas totales" value={stats.totalResenas} icon={MessageSquare} />
          <StatCard label="Calificación promedio" value={`${stats.calificacionPromedio}/10`} icon={Star} />
        </div>
      )}
    </div>
  );
}