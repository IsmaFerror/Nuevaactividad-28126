// src/App.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setCharacters } from './redux/characterSlice';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { lista, estadisticas } = useSelector((state) => state.personajes);
  const [loading, setLoading] = useState(true);
  
  // Estado para el modal del personaje seleccionado
  const [selectedChar, setSelectedChar] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://rickandmortyapi.com/api/character');
        dispatch(setCharacters(response.data.results));
        setLoading(false);
      } catch (error) {
        console.error("Error cargando datos", error);
        setLoading(false);
      }
    };
    fetchData();
  }, [dispatch]);

  if (loading) return <div className="loading-screen"><h1>Cargando Multiverso... 🛸</h1></div>;

  return (
    <div className="app-wrapper">
      <div className="dashboard-container">
        <header className="app-header">
          <h1 className="title">🛸 Rick and Morty Dashboard</h1>
          <p className="subtitle">Explora los personajes del multiverso</p>
        </header>
        
        {/* Panel de Estadísticas con Iconos */}
        <div className="stats-panel">
          <div className="card stat-card total">
            <span className="stat-icon">👥</span>
            <div className="stat-info">
              <h3>Total</h3>
              <p>{estadisticas.total}</p>
            </div>
          </div>
          <div className="card stat-card human">
            <span className="stat-icon">🧑‍🚀</span>
            <div className="stat-info">
              <h3>Humanos</h3>
              <p>{estadisticas.humanos}</p>
            </div>
          </div>
          <div className="card stat-card alien">
            <span className="stat-icon">👽</span>
            <div className="stat-info">
              <h3>Aliens</h3>
              <p>{estadisticas.aliens}</p>
            </div>
          </div>
        </div>

        <p className="hint-text">✨ Haz click en una tarjeta para ver detalles ✨</p>

        {/* Galería de Personajes */}
        <div className="gallery-grid">
          {lista.map((char) => (
            <div 
              key={char.id} 
              className="char-card"
              onClick={() => setSelectedChar(char)}
            >
              <div className="card-image-container">
                <img src={char.image} alt={char.name} />
              </div>
              <div className="card-info">
                <h2>{char.name}</h2>
                <div className="status-indicator">
                  <span className={`status-dot ${char.status.toLowerCase()}`}></span>
                  {char.status} - {char.species}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL (Ventana Emergente con más info) */}
      {selectedChar && (
        <div className="modal-overlay" onClick={() => setSelectedChar(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedChar(null)}>✕</button>
            
            <div className="modal-header">
              <img src={selectedChar.image} alt={selectedChar.name} className="modal-img" />
              <h2>{selectedChar.name}</h2>
              <span className={`modal-status ${selectedChar.status.toLowerCase()}`}>
                {selectedChar.status}
              </span>
            </div>
            
            <div className="modal-body">
              <div className="detail-item">
                <strong>🧬 Especie:</strong> <span>{selectedChar.species}</span>
              </div>
              <div className="detail-item">
                <strong>🚻 Género:</strong> <span>{selectedChar.gender}</span>
              </div>
              <div className="detail-item">
                <strong>🌍 Origen:</strong> <span>{selectedChar.origin.name}</span>
              </div>
              <div className="detail-item">
                <strong>📍 Ubicación:</strong> <span>{selectedChar.location.name}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;