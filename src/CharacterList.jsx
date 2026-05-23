import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CharacterList = () => {
  const [personajes, setPersonajes] = useState([]);
  
  // Estados para filtros y ordenamiento
  const [busqueda, setBusqueda] = useState('');
  const [filtroRol, setFiltroRol] = useState(''); 
  const [orden, setOrden] = useState('');
  
  // Estados para la paginación
  const [paginaActual, setPaginaActual] = useState(1);
  const personajesPorPagina = 3; 
  
  const API_URL = 'http://localhost:3000/personajes';

  const cargarPersonajes = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setPersonajes(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    cargarPersonajes();
  }, []);

  useEffect(() => {
    setPaginaActual(1);
  }, [busqueda, filtroRol, orden]);

  const eliminarPersonaje = async (id) => {
    if(window.confirm('¿Seguro que deseas eliminar a este héroe?')) {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setPersonajes(personajes.filter(p => p.id !== id));
    }
  };

  let personajesProcesados = personajes.filter(p => {
    const coincideTexto = p.alias?.toLowerCase().includes(busqueda.toLowerCase()) || 
                          p.nombre?.toLowerCase().includes(busqueda.toLowerCase());
    const coincideRol = filtroRol === '' || p.rol?.includes(filtroRol);
    return coincideTexto && coincideRol;
  });

  if (orden === 'az') {
    personajesProcesados.sort((a, b) => a.alias.localeCompare(b.alias));
  } else if (orden === 'za') {
    personajesProcesados.sort((a, b) => b.alias.localeCompare(a.alias));
  }

  const indiceUltimo = paginaActual * personajesPorPagina;
  const indicePrimero = indiceUltimo - personajesPorPagina;
  const personajesPaginados = personajesProcesados.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(personajesProcesados.length / personajesPorPagina);

  return (
    <div className="container pb-5">
      
      <div className="filter-panel row mb-5 p-4 mx-1 rounded-4 shadow align-items-center">
        

        <div className="col-md-5 mb-3 mb-md-0">
          <div className="input-group shadow-sm">
            <span className="input-group-text bg-dark border-secondary text-danger border-end-0">🔍</span>
            <input 
              type="text" 
              className="form-control custom-input border-start-0 ps-0" 
              placeholder="Buscar por alias o nombre..." 
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        </div>

        <div className="col-md-4 mb-3 mb-md-0">
          <select 
            className="form-select custom-input shadow-sm"
            value={filtroRol}
            onChange={(e) => setFiltroRol(e.target.value)}
          >
            <option value="">🛡️ Todos los Roles</option>
            <option value="Líder">⭐ Líderes</option>
            <option value="Fuerza Bruta">💪 Fuerza Bruta</option>
            <option value="Tecnología">⚙️ Tecnología</option>
            <option value="Espía">🕵️ Espías / Tiradores</option>
            <option value="Magia">✨ Magia</option>
          </select>
        </div>

        <div className="col-md-3">
          <select 
            className="form-select custom-input border-warning shadow-sm"
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
          >
            <option value="">🔃 Sin orden específico</option>
            <option value="az">Alias: A - Z</option>
            <option value="za">Alias: Z - A</option>
          </select>
        </div>
      </div>

      <div className="row">
        {personajesPaginados.length === 0 && (
          <div className="col-12 text-center mt-4">
            <h4 className="text-secondary">No se encontraron héroes con esos filtros.</h4>
          </div>
        )}
        
        {personajesPaginados.map(p => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card bg-dark text-white marvel-card h-100 shadow-lg">
              
              <div className="img-container">
                <img 
                  src={p.imagen} 
                  className="card-img-top marvel-img" 
                  style={{ height: '380px', objectFit: 'cover', objectPosition: 'top' }} 
                  alt={p.alias} 
                />
              </div>

              <div className="card-body text-center d-flex flex-column p-4">
                <h3 className="text-danger fw-bold mb-1">{p.alias}</h3>
                <p className="text-light mb-3 fs-5">({p.nombre}) <br/> 
                  <span className="badge bg-danger mt-2 py-2 px-3 rounded-pill shadow-sm">{p.rol}</span>
                </p>
                
                <div className="mt-auto">
                  <Link to={`/personaje/${p.id}`} className="btn btn-warning w-100 mb-3 fw-bold btn-animado text-dark">
                    Ver Expediente
                  </Link>
                  <div className="d-flex gap-2">
                    <Link to={`/editar/${p.id}`} className="btn btn-outline-light w-50 btn-animado">Editar</Link>
                    <button onClick={() => eliminarPersonaje(p.id)} className="btn btn-outline-danger w-50 btn-animado">Borrar</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPaginas > 1 && (
        <div className="d-flex justify-content-center mt-4">
          <button 
            className="btn btn-outline-danger me-2 fw-bold" 
            disabled={paginaActual === 1}
            onClick={() => setPaginaActual(paginaActual - 1)}
          >
            &laquo; Anterior
          </button>
          
          <span className="text-white align-self-center px-3 fs-5">
            Página <b className="text-danger">{paginaActual}</b> de <b>{totalPaginas}</b>
          </span>

          <button 
            className="btn btn-outline-danger ms-2 fw-bold" 
            disabled={paginaActual === totalPaginas}
            onClick={() => setPaginaActual(paginaActual + 1)}
          >
            Siguiente &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default CharacterList;