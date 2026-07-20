import { useState } from 'react';
import './SessionForm.css';

function SessionForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación básica
    if (name.trim() === '') {
      setError('Por favor, ingresa tu nombre.');
      return;
    }

    setError('');
    onSubmit(name.trim());
  };

  return (
    <form className="session-form" onSubmit={handleSubmit}>
      <h2 className="session-form__title">Registrate</h2>
      <p className="session-form__subtitle">Crea una sesión local para guardar tus libros.</p>

      <div className="session-form__field">
        <label htmlFor="userName" className="session-form__label">
          Nombre
        </label>
        <input
          id="userName"
          type="text"
          className={`session-form__input ${error ? 'session-form__input--error' : ''}`}
          placeholder="Ej. Carlos"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
        />
        {error && <span className="session-form__error-text">{error}</span>}
      </div>

      <button type="submit" className="session-form__submit-btn">
        Continuar
      </button>
    </form>
  );
}

export default SessionForm;