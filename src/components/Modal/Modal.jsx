import { useEffect } from 'react';
import './Modal.css';

function Modal({ isOpen, onClose, title, children, footer }) {
  // Efecto para manejar la tecla Escape y bloquear el scroll del body
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      // Previene que la página haga scroll cuando el modal está abierto
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Si no está abierto, no renderizamos nada
  if (!isOpen) return null;

  // Manejador para evitar que un clic DENTRO del modal lo cierre
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__container" onClick={handleModalClick}>
        
        {/* Cabecera del Modal */}
        <header className="modal__header">
          {title && <h3 className="modal__title">{title}</h3>}
          <button 
            className="modal__close-btn" 
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        {/* Contenido (Children) */}
        <div className="modal__content">
          {children}
        </div>

        {/* Pie del Modal */}
        {footer && (
          <footer className="modal__footer">
            {footer}
          </footer>
        )}
        
      </div>
    </div>
  );
}

export default Modal;