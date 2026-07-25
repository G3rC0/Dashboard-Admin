import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, ChevronDown } from "lucide-react";
import { authService } from "../../services/api";
import { useApi } from "../../hooks/useApi";
import { useToast } from "../../context/ToastContext";

export default function ProfileMenu() {
  const { data: admin } = useApi(authService.getCurrentAdmin, []);
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authService.logout();
      showToast("Sesión cerrada correctamente");
      navigate("/login");
    } catch (err) {
      console.error(err);
      showToast("Ocurrió un error al cerrar sesión", "error");
    } finally {
      setLoggingOut(false);
    }
  };

  const inicial = admin?.nombre?.charAt(0)?.toUpperCase() || "A";

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg hover:bg-bg-hover px-2 py-1.5 transition-colors"
      >
        <div className="w-9 h-9 rounded-full bg-brand-gradient flex items-center justify-center
          text-sm font-semibold text-white shrink-0">
          {inicial}
        </div>
        <ChevronDown size={14} className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-bg-card border border-border
          rounded-lg shadow-lg overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-border">
            <p className="text-sm text-white font-medium">
              {admin ? `${admin.nombre} ${admin.apellido}` : "Cargando..."}
            </p>
            <p className="text-xs text-muted mt-0.5">{admin?.email}</p>
            <p className="text-xs text-purple mt-1">{admin?.cargo}</p>
          </div>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-400
            hover:bg-bg-hover transition-colors disabled:opacity-50"
          >
            <LogOut size={16} />
            {loggingOut ? "Cerrando sesión..." : "Cerrar sesión"}
          </button>
        </div>
      )}
    </div>
  );
}