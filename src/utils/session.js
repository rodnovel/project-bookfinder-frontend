// Usamos una constante para la clave y evitar errores tipográficos
export const SESSION_KEY = 'bookfinder_session';

/**
 * Verifica si existe una sesión activa en el navegador.
 * @returns {boolean} true si hay una sesión, false en caso contrario.
 */
export const hasSession = () => {
  return localStorage.getItem(SESSION_KEY) !== null;
};

/**
 * Recupera la sesión actual del localStorage.
 * @returns {Object|null} El objeto de sesión o null si no existe/falla.
 */
export const getSession = () => {
  try {
    const sessionData = localStorage.getItem(SESSION_KEY);
    return sessionData ? JSON.parse(sessionData) : null;
  } catch (error) {
    console.error("Error al leer la sesión del localStorage:", error);
    return null;
  }
};

/**
 * Crea una nueva sesión, la guarda en localStorage y la devuelve.
 * @param {string} name - Nombre del usuario para la sesión.
 * @returns {Object|null} El objeto de la sesión guardada o null si falla.
 */
export const getNewSession = (name) => {
  const newSession = { 
    name: name
  };

  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
    return newSession;
  } catch (error) {
    console.error("Error al guardar la sesión en localStorage:", error);
    return null;
  }
};

/**
 * Opcional: Función para cerrar sesión y limpiar los datos.
 */
export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};