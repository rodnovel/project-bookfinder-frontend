import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CurrentSessionContext } from '../../../contexts/sessionContext'; // Asegúrate de ajustar esta ruta hacia donde tengas exportado tu Contexto
import SessionForm from '../../SessionForm/SessionForm';
import './Register.css';

function Register() {
  const { handleRegister } = useContext(CurrentSessionContext);
  const navigate = useNavigate();

  const onFormSubmit = (name) => {
    // 1. Guardamos la sesión en el localStorage y en el estado global (Context)
    handleRegister(name);
    
    // 2. Redirigimos al usuario al explorador
    navigate('/');
  };

  return (
    <div className="register-page">
      <div className="register-page__container">
        <SessionForm onSubmit={onFormSubmit} />
      </div>
    </div>
  );
}

export default Register;