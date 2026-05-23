import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const CharacterDetail = () => {
  const { id } = useParams(); // Obtiene el ID de la URL
  const [personaje, setPersonaje] = useState(null);

  
  const API_URL = 'http://localhost:3000/personajes';

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {

        const hero = data.find(p => p.id.toString() === id);
        setPersonaje(hero);
      });
  }, [id]);

  if (!personaje) return <h2 className="text-center mt-5 text-white">Cargando base de datos de S.H.I.E.L.D...</h2>;

  return (
    <div className="container text-center mt-5">
      <div className="card bg-dark text-white border-danger mx-auto" style={{ maxWidth: '600px' }}>
        <img src={personaje.imagen} className="card-img-top" alt={personaje.alias} />
        <div className="card-body">
          <h1 className="text-danger fw-bold">{personaje.alias}</h1>
          <h3>{personaje.nombre}</h3>
          <span className="badge bg-warning text-dark fs-5 mb-3">{personaje.rol}</span>
          <p className="fs-5">{personaje.descripcion}</p>
          <Link to="/" className="btn btn-danger mt-3">Volver a la base de datos</Link>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;