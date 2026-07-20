import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Cierra el menú móvil al hacer clic en un enlace
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="nav">
      {/* Botón Hamburguesa para Móviles */}
      <button 
        className="nav__toggle" 
        onClick={toggleMenu}
        aria-label="Alternar menú"
      >
        <svg 
          className="nav__icon" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          {isOpen ? (
            // Icono "X"
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            // Icono Hamburguesa
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Lista de Navegación */}
      <ul className={`nav__list ${isOpen ? 'nav__list--open' : ''}`}>
        <li className="nav__item">
          <Link to="/explorer" className="nav__link" onClick={closeMenu}>
            Explorar
          </Link>
        </li>
        <li className="nav__item">
          <Link to="/favorites" className="nav__link" onClick={closeMenu}>
            Favoritos
          </Link>
        </li>
        <li className="nav__item">
          <Link to="/about" className="nav__link" onClick={closeMenu}>
            Sobre Nosotros
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;