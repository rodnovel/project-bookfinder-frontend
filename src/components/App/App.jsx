import { useState, useEffect } from 'react'
import { Route, Routes, Navigate, useNavigate } from 'react-router-dom';
import { CurrentSessionContext } from '../../contexts/sessionContext';
import * as session from '../../utils/session';
// import './App.css'
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Main from '../pages/Main/Main';
import About from '../pages/About/About';
import Explorer from '../pages/Explorer/Explorer';
import Favorites from '../pages/Favorites/Favorites';
import Register from '../pages/Register/Register';

function App() {
  const [currentSession, setCurrentUser] = useState({});
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // comprobamos session
    if (session.hasSession()) {
      // cargamos el perfil
      setCurrentUser(session.getSession());
    } else {
      // creamos un nuevo perfil en /register
      navigate('/register');
    }
  }, [navigate]);

  const handleRegister = name => {
    console.log('Creando session de', name);
    setCurrentUser(session.getNewSession(name));
    navigate('/');
  }

  return (
    <>
    <CurrentSessionContext.Provider
      value={{currentSession, favorites, handleRegister}}
    >
      <div className="app">
        <Header></Header>
        <Routes>
          <Route path="/" element={<Main></Main>} />
          <Route path="/about" element={<About></About>} />
          <Route path="/explorer" element={<Explorer></Explorer>} />
          <Route path="/favorites" element={<Favorites></Favorites>} />
          <Route path="/register" element={<Register></Register>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer></Footer>
      </div>
    </CurrentSessionContext.Provider>
    </>
  )
}

export default App
