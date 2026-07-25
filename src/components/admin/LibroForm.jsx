import { useState } from "react";

const initialForm = {
  titulo: "", isbn: "", formato: "PDF", idioma: "Español",
  anio_publicacion: "", copias_disponibles: "", editorial_id: "",
};

export default function LibroForm({ initialData, editoriales, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialData || initialForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      anio_publicacion: Number(form.anio_publicacion),
      copias_disponibles: Number(form.copias_disponibles),
      editorial_id: Number(form.editorial_id),
    });
  };

  const inputClass = "w-full bg-bg-hover border border-border rounded-lg px-3 py-2 text-sm text-white placeholder:text-muted focus:outline-none focus:border-purple";
  const labelClass = "block text-xs text-muted mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={labelClass}>Título</label>
        <input name="titulo" value={form.titulo} onChange={handleChange} required className={inputClass} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>ISBN</label>
          <input name="isbn" value={form.isbn} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Formato</label>
          <select name="formato" value={form.formato} onChange={handleChange} className={inputClass}>
            <option value="PDF">PDF</option>
            <option value="EPUB">EPUB</option>
            <option value="AUDIOLIBRO">Audiolibro</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Año de publicación</label>
          <input type="number" name="anio_publicacion" value={form.anio_publicacion} onChange={handleChange} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Copias disponibles</label>
          <input type="number" name="copias_disponibles" value={form.copias_disponibles} onChange={handleChange} required className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Editorial</label>
        <select name="editorial_id" value={form.editorial_id} onChange={handleChange} required className={inputClass}>
          <option value="">Selecciona una editorial</option>
          {editoriales.map((ed) => (
            <option key={ed.editorial_id} value={ed.editorial_id}>{ed.nombre}</option>
          ))}
        </select>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-sm text-muted border border-border hover:text-white">
          Cancelar
        </button>
        <button type="submit" disabled={loading} className="px-4 py-2 rounded-lg text-sm bg-brand-gradient text-white font-medium disabled:opacity-50">
          {loading ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </form>
  );
}