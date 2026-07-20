import './Footer.css';

function Footer() {
  // Obtenemos el año actual de forma dinámica
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__text">
          © {currentYear} Book Finder.
        </p>
        <p className="footer__text footer__text--small">
          Desarrollado usando la{' '}
          <a 
            href="https://openlibrary.org/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="footer__link"
          >
            Open Library API
          </a>.
        </p>
      </div>
    </footer>
  );
}

export default Footer;