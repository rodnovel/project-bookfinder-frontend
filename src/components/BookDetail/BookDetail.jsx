import './BookDetail.css';

function BookDetail({ book }) {
  if (!book) return null;

  // Para el detalle, pedimos la imagen en tamaño grande (L)
  const coverUrl = book.coverId 
    ? `https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg` 
    : null;

  return (
    <div className="book-detail">
      <div className="book-detail__header">
        <div className="book-detail__cover-wrapper">
          {coverUrl ? (
            <img 
              src={coverUrl} 
              alt={`Portada de ${book.title}`} 
              className="book-detail__cover" 
            />
          ) : (
            <div className="book-detail__no-cover">Sin Portada</div>
          )}
        </div>
        
        <div className="book-detail__main-info">
          <h2 className="book-detail__title">{book.title}</h2>
          <p className="book-detail__author">Por: <strong>{book.author}</strong></p>
          <p className="book-detail__year">Año de publicación: {book.year}</p>
        </div>
      </div>

      <div className="book-detail__body">
        <h3 className="book-detail__section-title">Sinopsis</h3>
        <p className="book-detail__description">
          {book.description || 'No hay descripción disponible para este libro en Open Library.'}
        </p>

        {book.subjects && book.subjects.length > 0 && (
          <div className="book-detail__subjects">
            <h3 className="book-detail__section-title">Temas</h3>
            <ul className="book-detail__tags">
              {book.subjects.map((subject, index) => (
                <li key={index} className="book-detail__tag">{subject}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookDetail;