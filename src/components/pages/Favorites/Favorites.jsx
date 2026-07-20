import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../../SearchBar/SearchBar';
import BookCard from '../../BookCard/BookCard';
import Modal from '../../Modal/Modal';
import BookDetail from '../../BookDetail/BookDetail';
import Preloader from '../../Preloader/Preloader';
// Importamos las funciones de nuestro servicio
import { getFavorites, toggleFavorite, isFavorite, getBookDetails } from '../../../utils/openlibrary';
import './Favorites.css';

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [filteredFavorites, setFilteredFavorites] = useState([]);
  const [currentQuery, setCurrentQuery] = useState('');

  // === ESTADOS PARA EL MODAL ===
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);

  // Función para cargar/recargar los favoritos desde localStorage
  const loadFavorites = () => {
    const favsDict = getFavorites();
    const favsArray = Object.values(favsDict); // Convertimos el objeto a un arreglo
    setFavorites(favsArray);

    // Mantenemos el filtro aplicado si el usuario quitó un like mientras buscaba
    if (currentQuery) {
      const lowerCaseQuery = currentQuery.toLowerCase();
      setFilteredFavorites(favsArray.filter((book) => 
        book.title.toLowerCase().includes(lowerCaseQuery) || 
        book.author.toLowerCase().includes(lowerCaseQuery)
      ));
    } else {
      setFilteredFavorites(favsArray);
    }
  };

  // Cargamos los favoritos al montar el componente
  useEffect(() => {
    loadFavorites();
  }, []);

  // Callback del SearchBar para filtrar los favoritos locales
  const handleSearch = (query) => {
    setCurrentQuery(query);
    
    if (!query) {
      setFilteredFavorites(favorites);
      return;
    }
    
    const lowerCaseQuery = query.toLowerCase();
    const results = favorites.filter((book) => 
      book.title.toLowerCase().includes(lowerCaseQuery) || 
      book.author.toLowerCase().includes(lowerCaseQuery)
    );
    
    setFilteredFavorites(results);
  };

  // === MANEJADOR PARA QUITAR DE FAVORITOS ===
  const handleLikeToggle = async(bookData, e) => {
    e.stopPropagation(); 
    await toggleFavorite(bookData);
    loadFavorites(); // Recargamos la lista para que la tarjeta desaparezca inmediatamente
  };

  // === MANEJADOR DEL CLIC EN LA TARJETA (MODAL) ===
  const handleCardClick = async (bookData) => {
    setSelectedBook(bookData);
    setIsModalOpen(true);
    setIsDetailLoading(true);

    try {
      const details = await getBookDetails(bookData.key);
      if (details) {
        setSelectedBook(prev => ({ ...prev, ...details }));
      }
    } catch (error) {
      console.error("Error al cargar detalles profundos:", error);
    } finally {
      setIsDetailLoading(false);
    }
  };

  return (
    <div className="favorites">
      <div className="favorites__container">
        
        {/* Cabecera y Controles Centrados */}
        <header className="favorites__header">
          <h1 className="favorites__title">Tus Libros Favoritos</h1>
          <p className="favorites__subtitle">
            Busca entre tu colección personal o descubre nuevas lecturas.
          </p>
          
          <div className="favorites__search-wrapper">
            <SearchBar onSearch={handleSearch} debounceTime={200} />
          </div>

          <Link to="/explorer" className="favorites__explore-btn">
            Explorar más libros
          </Link>
        </header>

        {/* Cuadrícula de Favoritos */}
        <section className="favorites__content">
          {filteredFavorites.length > 0 ? (
            <div className="favorites__grid">
              {filteredFavorites.map((book) => (
                <BookCard 
                  key={book.key}
                  title={book.title}
                  author={book.author}
                  year={book.year}
                  coverId={book.coverId}
                  onClick={() => handleCardClick(book)}
                  isLiked={isFavorite(book.key)}
                  onLikeToggle={(e) => handleLikeToggle(book, e)}
                />
              ))}
            </div>
          ) : (
            <div className="favorites__empty-state">
              <p className="favorites__empty-text">No se encontraron libros en tus favoritos.</p>
              {favorites.length === 0 && (
                <span className="favorites__empty-subtext">Ve al explorador para añadir algunos.</span>
              )}
            </div>
          )}
        </section>

      </div>

      {/* === IMPLEMENTACIÓN DEL MODAL === */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title={isDetailLoading ? "Cargando detalles..." : "Detalles de la Obra"}
      >
        {isDetailLoading ? (
          <div style={{ padding: '3rem 0', textAlign: 'center' }}>
            <Preloader></Preloader>
          </div>
        ) : (
          <BookDetail book={selectedBook} />
        )}
      </Modal>

    </div>
  );
}

export default Favorites;