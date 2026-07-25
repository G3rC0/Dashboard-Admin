// ============================================
// CAPA DE SERVICIOS - Simula el backend
// Cuando tengas la API real, SOLO cambias el
// contenido de estas funciones por fetch/axios.
// Los componentes NUNCA se enteran del cambio.
// ============================================

const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms));

// --- "Base de datos" en memoria (mock) ---
let libros = [
  { libro_id: 1, titulo: "Sapiens", isbn: "978-8499926225", formato: "EPUB", idioma: "Español", anio_publicacion: 2011, copias_disponibles: 12, editorial_id: 1 },
  { libro_id: 2, titulo: "1984", isbn: "978-0451524935", formato: "PDF", idioma: "Español", anio_publicacion: 1949, copias_disponibles: 5, editorial_id: 2 },
];

let editoriales = [
  { editorial_id: 1, nombre: "Debate" },
  { editorial_id: 2, nombre: "Signet Classics" },
];

let prestamos = [
  { prestamo_id: 1, libro_id: 1, libro: "Sapiens", persona_id: 10, usuario: "ana@mail.com", fecha_prestamo: "2026-07-01", fecha_vencimiento: "2026-07-15", estado: "Activo" },
  { prestamo_id: 2, libro_id: 2, libro: "1984", persona_id: 11, usuario: "luis@mail.com", fecha_prestamo: "2026-06-20", fecha_vencimiento: "2026-07-04", estado: "Vencido" },
];

let reservas = [
  { reserva_id: 1, libro_id: 3, libro: "El Alquimista", persona_id: 12, usuario: "maria@mail.com", fecha_reserva: "2026-07-20", estado: "Pendiente" },
];

let resenas = [
  { resena_id: 1, libro: "Sapiens", usuario: "ana@mail.com", calificacion: 9, comentario: "Excelente análisis histórico." },
  { resena_id: 2, libro: "1984", usuario: "luis@mail.com", calificacion: 3, comentario: "Contenido reportado por otro usuario." },
];

let auditoria = [
  { control_id: 1, tipo: "CREAR", fecha_control: "2026-07-20 14:32", admin: "jperez", libro: "Sapiens" },
];

let nextId = { libro: 3, prestamo: 3, reserva: 2, resena: 3, control: 2 };

// ---------- LIBROS ----------
export const libroService = {
  getAll: async () => {
    await delay();
    // FUTURO: return fetch("/api/libros").then(r => r.json())
    return [...libros];
  },
  search: async (query) => {
    await delay(200);
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return libros.filter(
      (l) => l.titulo.toLowerCase().includes(q) || l.isbn.toLowerCase().includes(q)
    );
    // FUTURO: return fetch(`/api/libros/search?q=${query}`).then(r => r.json())
  },

  create: async (data) => {
    await delay();
    const nuevo = { ...data, libro_id: nextId.libro++ };
    libros.push(nuevo);
    auditoria.unshift({
      control_id: nextId.control++,
      tipo: "CREAR",
      fecha_control: new Date().toISOString().slice(0, 16).replace("T", " "),
      admin: "admin_actual",
      libro: nuevo.titulo,
    });
    // FUTURO: return fetch("/api/libros", { method: "POST", body: JSON.stringify(data) }).then(r => r.json())
    return nuevo;
  },

  update: async (id, data) => {
    await delay();
    libros = libros.map((l) => (l.libro_id === id ? { ...l, ...data } : l));
    auditoria.unshift({
      control_id: nextId.control++,
      tipo: "MODIFICAR",
      fecha_control: new Date().toISOString().slice(0, 16).replace("T", " "),
      admin: "admin_actual",
      libro: data.titulo,
    });
    // FUTURO: return fetch(`/api/libros/${id}`, { method: "PUT", body: JSON.stringify(data) }).then(r => r.json())
    return libros.find((l) => l.libro_id === id);
  },

  remove: async (id) => {
    await delay();
    const libro = libros.find((l) => l.libro_id === id);
    libros = libros.filter((l) => l.libro_id !== id);
    auditoria.unshift({
      control_id: nextId.control++,
      tipo: "ELIMINAR",
      fecha_control: new Date().toISOString().slice(0, 16).replace("T", " "),
      admin: "admin_actual",
      libro: libro?.titulo || "N/D",
    });
    // FUTURO: return fetch(`/api/libros/${id}`, { method: "DELETE" })
    return true;
  },
};

export const editorialService = {
  getAll: async () => {
    await delay(200);
    return [...editoriales];
  },
};

// ---------- PRÉSTAMOS ----------
export const prestamoService = {
  getAll: async () => {
    await delay();
    return [...prestamos];
  },
  updateEstado: async (id, estado) => {
    await delay();
    prestamos = prestamos.map((p) => (p.prestamo_id === id ? { ...p, estado } : p));
    return prestamos.find((p) => p.prestamo_id === id);
  },
};

// ---------- RESERVAS ----------
export const reservaService = {
  getAll: async () => {
    await delay();
    return [...reservas];
  },
  updateEstado: async (id, estado) => {
    await delay();
    reservas = reservas.map((r) => (r.reserva_id === id ? { ...r, estado } : r));
    return reservas.find((r) => r.reserva_id === id);
  },
  // NUEVO: cancelar/eliminar reserva
  remove: async (id) => {
    await delay();
    reservas = reservas.filter((r) => r.reserva_id !== id);
    return true;
  },
};

// ---------- RESEÑAS ----------
    export const resenaService = {
    getAll: async () => {
        await delay();
        return [...resenas];
    },
    remove: async (id) => {
        await delay();
        resenas = resenas.filter((r) => r.resena_id !== id);
        return true;
    },
    };

// ---------- AUDITORÍA ----------
export const auditoriaService = {
  getAll: async () => {
    await delay();
    return [...auditoria];
  },
};

// ---------- ESTADÍSTICAS ----------
export const statsService = {
  getResumen: async () => {
    await delay();
    return {
      totalLibros: libros.length,
      prestamosActivos: prestamos.filter((p) => p.estado === "Activo").length,
      totalResenas: resenas.length,
      calificacionPromedio: (
        resenas.reduce((acc, r) => acc + r.calificacion, 0) / (resenas.length || 1)
      ).toFixed(1),
    };
  },
};
// ---------- AUTENTICACIÓN (simulada por ahora) ----------
const currentAdmin = {
  persona_id: 1,
  nombre: "Gerson",
  apellido: "Admin",
  email: "admin@libris.com",
  cargo: "Administrador General",
};

export const authService = {
  getCurrentAdmin: async () => {
    await delay(200);
    // FUTURO: return fetch("/api/auth/me").then(r => r.json())
    return currentAdmin;
  },

  logout: async () => {
    await delay(300);
    localStorage.removeItem("libris_admin_token");
    // FUTURO: return fetch("/api/auth/logout", { method: "POST" })
    return true;
  },
};