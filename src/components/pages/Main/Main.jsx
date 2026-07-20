import { Link } from 'react-router-dom';
import './Main.css';

function Main() {
  return (
    <main className="main">
      {/* Hero Section */}
      <section className="main__hero">
        <h1 className="main__title">Descubre tu próxima gran lectura</h1>
        <p className="main__subtitle">
          Explora miles de libros, guarda tus favoritos y organiza tu biblioteca personal con la potencia de Open Library.
        </p>
        
        <div className="main__actions">
          <Link to="/explorer" className="main__button main__button--primary">
            Explorar Libros
          </Link>
          <Link to="/favorites" className="main__button main__button--secondary">
            Mis Favoritos
          </Link>
        </div>
      </section>

      {/* Características / Features */}
      <section className="main__features">
        <div className="main__feature-card">
          <h3 className="main__feature-title">Búsqueda Global</h3>
          <p className="main__feature-text">
            Encuentra cualquier obra por título o autor utilizando una inmensa base de datos literaria.
          </p>
        </div>
        <div className="main__feature-card">
          <h3 className="main__feature-title">Colección Propia</h3>
          <p className="main__feature-text">
            Guarda los libros que te encantan en tu lista de favoritos para acceder a ellos rápidamente.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Main;