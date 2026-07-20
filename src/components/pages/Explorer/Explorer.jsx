import { useState, useEffect } from 'react';
import SearchBar from '../../SearchBar/SearchBar';
import BookCard from '../../BookCard/BookCard';
import Modal from '../../Modal/Modal';
import BookDetail from '../../BookDetail/BookDetail';
import Preloader from '../../Preloader/Preloader';
import { searchBooks, getRecommendations, getBookDetails, isFavorite, toggleFavorite } from '../../../utils/openlibrary';
import './Explorer.css';

function Explorer() {
  const [searchResults, setSearchResults] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  
  // Estados de carga para mejorar la UX
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingRecs, setIsLoadingRecs] = useState(true);
  
  // === NUEVOS ESTADOS PARA EL MODAL ===
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);

  // Estado auxiliar para forzar el re-render al dar "Like"
  const [favoritesTrigger, setFavoritesTrigger] = useState(0);

  // Efecto para cargar las recomendaciones al montar el componente
  useEffect(() => {
    const fetchRecommendations = async () => {
      setIsLoadingRecs(true);
      try {
        // Consultamos libros de programación para el sidebar
        const recs = await getRecommendations();
        console.log(recs);
        setRecommendations(recs);
      } catch (error) {
        console.error("Error al cargar recomendaciones:", error);
      } finally {
        setIsLoadingRecs(false);
      }
    };

    fetchRecommendations();
  }, []);

  // Callback del SearchBar conectado a la API
  const handleSearch = async (query) => {
    if (!query) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchBooks(query);
      setSearchResults(results);
    } catch (error) {
      console.error("Error en la búsqueda:", error);
    } finally {
      setIsSearching(false);
    }
  };

  // === MANEJADOR DEL CLIC EN LA TARJETA ===
  const handleCardClick = async (bookData) => {
    // 1. Abrimos el modal e inyectamos los datos básicos que ya tenemos
    setSelectedBook(bookData);
    setIsModalOpen(true);
    setIsDetailLoading(true);

    // 2. Hacemos la petición para obtener la descripción y temas
    try {
      const details = await getBookDetails(bookData.key);
      if (details) {
        // 3. Fusionamos los datos básicos con los nuevos detalles profundos
        setSelectedBook(prev => ({ ...prev, ...details }));
      }
    } catch (error) {
      console.error("Error al cargar detalles profundos:", error);
    } finally {
      setIsDetailLoading(false);
    }
  };

  // === NUEVO: Manejador para el botón de Like ===
  const handleLikeToggle = async(bookData, e) => {
    e.stopPropagation(); // Evita que se abra el modal al hacer clic en el corazón
    await toggleFavorite(bookData);
    setFavoritesTrigger(prev => prev + 1); // Fuerza la actualización visual
  };

  return (
    <div className="explorer">
      <div className="explorer__container">
        
        {/* Lado Izquierdo: Buscador y Resultados */}
        <section className="explorer__main">
          <header className="explorer__header">
            <h1 className="explorer__title">Explorador de Libros</h1>
            <SearchBar onSearch={handleSearch} debounceTime={600} />
          </header>

          <div className="explorer__results">
            <h2 className="explorer__subtitle">Resultados de Búsqueda</h2>
            
            {isSearching ? (
              <div className="explorer__empty-state">
                {/* <p>Buscando en Open Library...</p> */}
                <Preloader></Preloader>
              </div>
            ) : searchResults.length > 0 ? (
              <div className="explorer__grid">
                {searchResults.map((book) => (
                  <BookCard 
                    key={book.key}
                    title={book.title}
                    author={book.author}
                    year={book.year}
                    coverId={book.coverId}
                    onClick={() => handleCardClick(book)}
                    // Nuevas props para el sistema de favoritos
                    isLiked={isFavorite(book.key)}
                    onLikeToggle={(e) => handleLikeToggle(book, e)}
                  />
                ))}
              </div>
            ) : (
              <div className="explorer__empty-state">
                <p>Ingresa un término arriba para comenzar a buscar.</p>
              </div>
            )}
          </div>
        </section>

        {/* Lado Derecho: Recomendaciones */}
        <aside className="explorer__sidebar">
          <div className="explorer__sidebar-content">
            <h2 className="explorer__sidebar-title">Recomendados para ti</h2>
            <p className="explorer__sidebar-desc">Basado en tendencias de ingeniería y tecnología.</p>
            
            {isLoadingRecs ? (
              <p style={{ textAlign: 'center', color: '#a0a0a0', padding: '2rem 0' }}>
                Cargando recomendaciones...
              </p>
            ) : (
              <div className="explorer__recommendations-list">
                {recommendations.map((book) => (
                  <BookCard 
                    key={book.key}
                    title={book.title}
                    author={book.author}
                    year={book.year}
                    coverId={book.coverId}
                    // Nuevas props para el sistema de favoritos
                    isLiked={isFavorite(book.key)}
                    onLikeToggle={(e) => handleLikeToggle(book, e)}
                  />
                ))}
              </div>
            )}
          </div>
        </aside>

      </div>

      {/* === IMPLEMENTACIÓN DEL MODAL === */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={isDetailLoading ? "Cargando detalles..." : "Detalles de la Obra"}
      >
        {isDetailLoading ? (
          <div style={{ padding: '3rem 0', textAlign: 'center' }}>
            <div className="explorer__loader"></div>
          </div>
        ) : (
          <BookDetail book={selectedBook} />
        )}
      </Modal>
      
    </div>
  );
}

export default Explorer;