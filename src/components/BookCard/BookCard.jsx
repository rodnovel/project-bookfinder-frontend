import LikeButton from '../LikeButton/LikeButton';
import './BookCard.css';

function BookCard({ 
  title = "Título Desconocido", 
  author = "Autor Anónimo", 
  year = "Desconocido", 
  coverId,
  onClick,
  isLiked,
  onLikeToggle
}) {
  // Construimos la URL de la portada de Open Library (M = Medium size)
  const coverUrl = coverId 
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` 
    : null;

  // Lógica de ejemplo para manejar el clic (más adelante lo conectarás a tu Contexto)
  const handleLikeClick = (e) => {
    // Evitamos que el clic se propague si toda la tarjeta fuera clickeable después
    e.stopPropagation(); 
    console.log(`Clic en favorito: ${title}`);
    onLikeToggle();
  };

  return (
    <article className="book-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      {/* Contenedor de la Imagen */}
      <div className="book-card__image-wrapper">
        {coverUrl ? (
          <img 
            src={coverUrl} 
            alt={`Portada de ${title}`} 
            className="book-card__image" 
            loading="lazy"
          />
        ) : (
          <div className="book-card__image-placeholder">
            <span className="book-card__placeholder-text">Sin Portada</span>
          </div>
        )}
        
        {/* Botón flotante para favoritos */}
        <div className="book-card__favorite-container">
          <LikeButton isLiked={isLiked} onClick={onLikeToggle} />
        </div>
      </div>

      {/* Contenido de la Tarjeta */}
      <div className="book-card__content">
        <h3 className="book-card__title" title={title}>
          {title}
        </h3>
        <p className="book-card__author">
          {author}
        </p>
        <div className="book-card__meta">
          <span className="book-card__year">Año: {year}</span>
        </div>
      </div>
    </article>
  );
}

export default BookCard;