import { useState, useRef } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, debounceTime = 500 }) {
  const [inputValue, setInputValue] = useState('');
  const debounceTimer = useRef(null);

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    // Limpiamos el temporizador anterior si el usuario sigue escribiendo
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    // Configuramos un nuevo temporizador
    debounceTimer.current = setTimeout(() => {
      // Evitamos hacer búsquedas vacías innecesarias
      if (value.trim() !== '') {
        onSearch(value.trim());
      }
    }, debounceTime);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Si el usuario hace submit manual, cancelamos el debounce pendiente
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (inputValue.trim() !== '') {
      onSearch(inputValue.trim());
    }
  };

  return (
    <div className="search-bar">
      <form className="search-bar__form" onSubmit={handleSubmit}>
        <div className="search-bar__input-wrapper">
          {/* Icono de Lupa decorativo */}
          <svg 
            className="search-bar__icon" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          
          <input
            type="search"
            className="search-bar__input"
            placeholder="Buscar por título, autor o palabra clave..."
            value={inputValue}
            onChange={handleChange}
            autoComplete="off"
          />
        </div>
        
        <button type="submit" className="search-bar__button">
          Buscar
        </button>
      </form>
    </div>
  );
}

export default SearchBar;