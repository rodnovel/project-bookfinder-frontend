import { getSession, SESSION_KEY } from './session';

const CACHE_EXPIRATION_TIME = 24 * 60 * 60 * 1000; // 24 horas

/**
 * Función auxiliar para realizar fetch gestionando la caché dentro de la sesión activa.
 */
const fetchWithCache = async (url, cacheKey) => {
  const session = getSession();

  // 1. Verificar si existe la sesión y si tiene el dato en caché
  if (session && session.cache && session.cache[cacheKey]) {
    const { data, timestamp } = session.cache[cacheKey];
    
    if (Date.now() - timestamp < CACHE_EXPIRATION_TIME) {
      console.log(`Retornando desde caché de sesión: ${cacheKey}`);
      return data;
    }
  }

  // 2. Si no hay caché válida, hacemos la petición a la API
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error en la API de Open Library: ${response.statusText}`);
  }
  
  const data = await response.json();
  
  // 3. Guardar el nuevo resultado dentro del objeto de sesión
  if (session) {
    // Si el objeto cache no existe en la sesión, lo inicializamos
    if (!session.cache) {
      session.cache = {};
    }
    
    // Agregamos o actualizamos la llave específica
    session.cache[cacheKey] = {
      data,
      timestamp: Date.now()
    };
    
    // Sobrescribimos la sesión en el localStorage con la caché actualizada
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  return data;
};

/**
 * Extrae el ID de la obra limpio de la llave que devuelve Open Library.
 */
const extractWorkId = (key) => {
  return key ? key.replace('/works/', '') : '';
};

/**
 * Buscar libros por término general (Search API)
 */
export const searchBooks = async (query) => {
  if (!query) return [];

  const formattedQuery = encodeURIComponent(query);
  const url = `https://openlibrary.org/search.json?q=${formattedQuery}&limit=16`;
  const cacheKey = `search_${formattedQuery}`;

  try {
    const data = await fetchWithCache(url, cacheKey);
    
    return data.docs.map(doc => ({
      key: extractWorkId(doc.key),
      title: doc.title || 'Título desconocido',
      author: doc.author_name ? doc.author_name.join(', ') : 'Autor desconocido',
      year: doc.first_publish_year || 'S/A',
      coverId: doc.cover_i || null,
      // NUEVO: Agregamos los temas (tomamos los primeros 5 para no saturar)
      subjects: doc.subject ? doc.subject.slice(0, 5) : [] 
    }));
  } catch (error) {
    console.error("Error buscando libros:", error);
    return [];
  }
};

// Inicializa o recupera los favoritos de la sesión
export const getFavorites = () => {
  const session = getSession();
  if (!session) return {};
  return session.favorites || {};
};

// Alterna el estado de favorito (Agregar/Eliminar)
// Ahora es asíncrona para asegurar que el campo subjects se guarde en la caché/localStorage
export const toggleFavorite = async (bookData) => {
  const session = getSession();
  if (!session) return false;

  if (!session.favorites) session.favorites = {};

  const isLiked = !!session.favorites[bookData.key];

  if (isLiked) {
    // Si ya existe, lo eliminamos
    delete session.favorites[bookData.key];
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return false; // Retorna false porque ya no es favorito
  } else {
    // Creamos una copia del libro para no mutar el objeto original de React
    let bookToSave = { ...bookData };

    // Validamos si le falta el campo subjects o si está vacío
    if (!bookToSave.subjects || bookToSave.subjects.length === 0) {
      // Hacemos la consulta a la API solo para rescatar los temas antes de guardar
      const details = await getBookDetails(bookToSave.key);
      bookToSave.subjects = details && details.subjects ? details.subjects : [];
    }

    // Guardamos en el localStorage el objeto garantizando que tiene los subjects
    session.favorites[bookToSave.key] = bookToSave;
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    
    return true; // Retorna true porque ahora es favorito
  }
};

// Verifica si un libro específico es favorito
export const isFavorite = (workId) => {
  const favorites = getFavorites();
  return !!favorites[workId];
};

/**
 * Extrae los temas más repetidos de los favoritos del usuario
 */
const getSubjectsFromFavorites = () => {
  const favorites = getFavorites();
  console.log("Favoritos actuales:", favorites);
  const books = Object.values(favorites);
  console.log("Libros favoritos extraídos:", books);
  
  if (books.length === 0) return [];

  // Contamos la frecuencia de cada tema usando un diccionario temporal
  const subjectCounts = {};
  books.forEach(book => {
    if (book.subjects) {
      book.subjects.forEach(sub => {
        const lowerSub = sub.toLowerCase().trim();
        subjectCounts[lowerSub] = (subjectCounts[lowerSub] || 0) + 1;
      });
    }
  });

  console.log("Conteo de temas:", subjectCounts);

  // Ordenamos por frecuencia y retornamos los 3 temas principales
  return Object.entries(subjectCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(entry => entry[0]);
};

/**
 * Obtener recomendaciones basadas en múltiples temas (subjects).
 * Extrae los temas de los favoritos actuales del usuario.
 * Utiliza paralelismo para mayor eficiencia.
 */
export const getRecommendations = async () => {
  // 1. Obtenemos los temas de los favoritos.
  const subjectsToFetch = getSubjectsFromFavorites();
  
  // Si no hay favoritos o no se pudieron extraer temas, retornamos un arreglo vacío
  if (subjectsToFetch.length === 0) {
    return [];
  }

  try {
    // 2. Disparamos todas las peticiones en paralelo usando Promise.all
    const promises = subjectsToFetch.map(subject => {
      const url = `https://openlibrary.org/subjects/${encodeURIComponent(subject)}.json?limit=3`;
      return fetchWithCache(url, `subject_${subject}`);
    });

    const results = await Promise.all(promises);

    // 3. Procesamos y aplanamos (flatten) los resultados
    const allRecommendations = [];
    const seenKeys = new Set(); 

    results.forEach(subjectData => {
      if (subjectData && subjectData.works) {
        subjectData.works.forEach(work => {
          console.log("Procesando obra:", work);
          const key = extractWorkId(work.key);
          if (!seenKeys.has(key)) {
            seenKeys.add(key);
            allRecommendations.push({
              key: key,
              title: work.title,
              author: work.authors ? work.authors.map(a => a.name).join(', ') : 'Autor desconocido',
              year: work.first_publish_year || 'S/A',
              coverId: work.cover_id || null,
              // Si el libro tiene temas propios los usamos, si no, usamos el tema de la búsqueda
              subjects: work.subject ? work.subject.slice(0, 5) : (subjectData.name ? [subjectData.name] : [])
            });
          }
        });
      }
    });

    return allRecommendations;
  } catch (error) {
    console.error("Error obteniendo recomendaciones múltiples:", error);
    return [];
  }
};

/**
 * Obtener detalles profundos de una obra (Works API)
 */
export const getBookDetails = async (workId) => {
  if (!workId) return null;

  const url = `https://openlibrary.org/works/${workId}.json`;
  const cacheKey = `work_${workId}`;

  try {
    const data = await fetchWithCache(url, cacheKey);
    
    let description = 'Sin descripción disponible para esta obra.';
    if (data.description) {
      description = typeof data.description === 'string' 
        ? data.description 
        : data.description.value;
    }

    return {
      title: data.title,
      description: description,
      subjects: data.subjects ? data.subjects.slice(0, 5) : [],
    };
  } catch (error) {
    console.error("Error obteniendo detalles del libro:", error);
    return null;
  }
};