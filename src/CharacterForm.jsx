import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CharacterForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(false);
  const API_URL = 'http://localhost:3000/personajes';

  const [form, setForm] = useState({
    nombre: '', alias: '', rol: '', imagen: '', descripcion: ''
  });

  useEffect(() => {
    if (id) {
      fetch(`${API_URL}/${id}`)
        .then(res => res.json())
        .then(data => setForm(data));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/${id}` : API_URL;

    await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    setCargando(false);
    navigate('/');
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '600px' }}>
      <h2 className="text-danger mb-4 fw-bold">{id ? '⚡ Actualizar Datos del Vengador' : '🛡️ Registrar Nuevo Vengador'}</h2>
      <form onSubmit={handleSubmit} className="bg-dark p-4 rounded border border-danger shadow">
        <div className="mb-3">
          <label className="form-label fw-bold">Alias del Héroe</label>
          <input type="text" name="alias" value={form.alias} onChange={handleChange} className="form-control bg-secondary text-white border-0" required placeholder="Ej. Iron Man" />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Nombre Real</label>
          <input type="text" name="nombre" value={form.nombre} onChange={handleChange} className="form-control bg-secondary text-white border-0" required placeholder="Ej. Tony Stark" />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Rol en el Equipo</label>
          <input type="text" name="rol" value={form.rol} onChange={handleChange} className="form-control bg-secondary text-white border-0" required placeholder="Ej. Líder / Tecnología" />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">URL de la Imagen</label>
          <input type="text" name="imagen" value={form.imagen} onChange={handleChange} className="form-control bg-secondary text-white border-0" required placeholder="Pega un enlace de imagen" />
        </div>
        <div className="mb-3">
          <label className="form-label fw-bold">Descripción / Biografía</label>
          <textarea name="descripcion" value={form.descripcion} onChange={handleChange} className="form-control bg-secondary text-white border-0" rows="3" required placeholder="Escribe sus habilidades o historia..."></textarea>
        </div>
        <button type="submit" className="btn btn-danger w-100 fw-bold fs-5 mt-2" disabled={cargando}>
          {cargando ? 'Procesando con S.H.I.E.L.D...' : 'Guardar Héroe'}
        </button>
      </form>
    </div>
  );
};

export default CharacterForm;