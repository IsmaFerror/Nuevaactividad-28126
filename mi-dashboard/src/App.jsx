// src/App.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setCharacters } from './redux/characterSlice';
import './App.css'; // Asegúrate de tener estilos básicos

function App() {
  const dispatch = useDispatch();
  
  // Usamos useSelector para leer datos de Redux
  const { lista, estadisticas } = useSelector((state) => state.personajes);
  
  // Usamos useState para un estado local (ej: carga)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Consumo de API (Texto, Números, Imágenes)
        const response = await axios.get('https://rickandmortyapi.com/api/character');
        // Guardamos en Redux
        dispatch(setCharacters(response.data.results));
        setLoading(false);
      } catch (error) {
        console.error("Error cargando datos", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [dispatch]);

  if (loading) return <h1>Cargando Dashboard...</h1>;

  return (
    <div className="dashboard-container">
      <h1>- Rick and Morty Dashboard -</h1>
      
      {/* SECCIÓN DE ESTADÍSTICAS (NÚMEROS) */}
      <div className="stats-panel">
        <div className="card stat">
          <h3>Total Personajes</h3>
          <p>{estadisticas.total}</p>
        </div>
        <div className="card stat">
          <h3>Humanos</h3>
          <p>{estadisticas.humanos}</p>
        </div>
        <div className="card stat">
          <h3>Aliens</h3>
          <p>{estadisticas.aliens}</p>
        </div>
      </div>

      {/* SECCIÓN DE GALERÍA (IMÁGENES Y TEXTO) */}
      <div className="gallery-grid">
        {lista.map((char) => (
          <div key={char.id} className="char-card">
            <img src={char.image} alt={char.name} />
            <div className="info">
              <h3>{char.name}</h3>
              <p>Especie: {char.species}</p>
              <p>Estado: {char.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;