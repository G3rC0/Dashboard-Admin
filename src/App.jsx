import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLibros from "./pages/admin/AdminLibros";
import AdminPrestamos from "./pages/admin/AdminPrestamos";
import AdminAuditoria from "./pages/admin/AdminAuditoria";
import AdminResenas from "./pages/admin/AdminResenas";
import LoginPlaceholder from "./pages/LoginPlaceholder";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/login" element={<LoginPlaceholder />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="libros" element={<AdminLibros />} />
          <Route path="prestamos" element={<AdminPrestamos />} />
          <Route path="auditoria" element={<AdminAuditoria />} />
          <Route path="resenas" element={<AdminResenas />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}