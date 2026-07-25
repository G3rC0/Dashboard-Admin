import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import DataTable from "../../components/admin/DataTable";
import Badge from "../../components/admin/Badge";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { useApi } from "../../hooks/useApi";
import { prestamoService, reservaService } from "../../services/api";
import { useToast } from "../../context/ToastContext";

export default function AdminPrestamos() {
  const { data: prestamos, loading: loadingPrestamos, setData: setPrestamos } = useApi(prestamoService.getAll, []);
  const { data: reservas, loading: loadingReservas, setData: setReservas } = useApi(reservaService.getAll, []);
  const { showToast } = useToast();

  const [saving, setSaving] = useState(false);
  const [cancelTarget, setCancelTarget] = useState(null);

  // --- Préstamos: marcar como devuelto ---
  const handleDevolver = async (prestamo) => {
    setSaving(true);
    try {
      await prestamoService.updateEstado(prestamo.prestamo_id, "Devuelto");
      setPrestamos((prev) =>
        prev.map((p) => (p.prestamo_id === prestamo.prestamo_id ? { ...p, estado: "Devuelto" } : p))
      );
      showToast(`"${prestamo.libro}" marcado como devuelto`);
    } catch (err) {
      console.error(err);
      showToast("Ocurrió un error al actualizar el préstamo", "error");
    } finally {
      setSaving(false);
    }
  };

  // --- Reservas: confirmar ---
  const handleConfirmar = async (reserva) => {
    setSaving(true);
    try {
      await reservaService.updateEstado(reserva.reserva_id, "Confirmada");
      setReservas((prev) =>
        prev.map((r) => (r.reserva_id === reserva.reserva_id ? { ...r, estado: "Confirmada" } : r))
      );
      showToast(`Reserva de "${reserva.libro}" confirmada`);
    } catch (err) {
      console.error(err);
      showToast("Ocurrió un error al confirmar la reserva", "error");
    } finally {
      setSaving(false);
    }
  };

  // --- Reservas: cancelar (con confirmación porque elimina el registro) ---
  const handleCancelar = async () => {
    setSaving(true);
    try {
      await reservaService.remove(cancelTarget.reserva_id);
      setReservas((prev) => prev.filter((r) => r.reserva_id !== cancelTarget.reserva_id));
      showToast("Reserva cancelada");
      setCancelTarget(null);
    } catch (err) {
      console.error(err);
      showToast("Ocurrió un error al cancelar", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display italic text-white">Préstamos y reservas</h1>
        <p className="text-muted text-sm mt-1">PRESTAMO · RESERVA</p>
      </div>

      {/* ---------- PRÉSTAMOS ---------- */}
      <section>
        <h2 className="text-white font-medium mb-3">Préstamos</h2>
        {loadingPrestamos ? (
          <div className="text-muted text-sm py-6 text-center">Cargando préstamos...</div>
        ) : (
          <DataTable
            columns={["Libro", "Usuario", "Prestado", "Vence", "Estado", "Acciones"]}
            data={prestamos || []}
            renderRow={(p) => (
              <>
                <td className="px-5 py-3 text-white">{p.libro}</td>
                <td className="px-5 py-3 text-muted">{p.usuario}</td>
                <td className="px-5 py-3 text-muted">{p.fecha_prestamo}</td>
                <td className="px-5 py-3 text-muted">{p.fecha_vencimiento}</td>
                <td className="px-5 py-3"><Badge status={p.estado} /></td>
                <td className="px-5 py-3">
                  {p.estado !== "Devuelto" && (
                    <button
                      onClick={() => handleDevolver(p)}
                      disabled={saving}
                      className="flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 disabled:opacity-50"
                    >
                      <RotateCcw size={14} /> Marcar devuelto
                    </button>
                  )}
                </td>
              </>
            )}
          />
        )}
      </section>

      {/* ---------- RESERVAS ---------- */}
      <section>
        <h2 className="text-white font-medium mb-3">Reservas</h2>
        {loadingReservas ? (
          <div className="text-muted text-sm py-6 text-center">Cargando reservas...</div>
        ) : (
          <DataTable
            columns={["Libro", "Usuario", "Fecha reserva", "Estado", "Acciones"]}
            data={reservas || []}
            renderRow={(r) => (
              <>
                <td className="px-5 py-3 text-white">{r.libro}</td>
                <td className="px-5 py-3 text-muted">{r.usuario}</td>
                <td className="px-5 py-3 text-muted">{r.fecha_reserva}</td>
                <td className="px-5 py-3"><Badge status={r.estado} /></td>
                <td className="px-5 py-3">
                  <div className="flex gap-3">
                    {r.estado === "Pendiente" && (
                      <button
                        onClick={() => handleConfirmar(r)}
                        disabled={saving}
                        className="text-emerald-400 hover:text-emerald-300 disabled:opacity-50"
                        title="Confirmar reserva"
                      >
                        <CheckCircle2 size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => setCancelTarget(r)}
                      disabled={saving}
                      className="text-red-400 hover:text-red-300 disabled:opacity-50"
                      title="Cancelar reserva"
                    >
                      <XCircle size={16} />
                    </button>
                  </div>
                </td>
              </>
            )}
          />
        )}
      </section>

      <ConfirmDialog
        open={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancelar}
        title="Cancelar reserva"
        message={`¿Seguro que quieres cancelar la reserva de "${cancelTarget?.libro}"?`}
        loading={saving}
      />
    </div>
  );
}