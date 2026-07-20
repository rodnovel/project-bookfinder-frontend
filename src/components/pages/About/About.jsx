import './About.css';

function About() {
  return (
    <section className="about">
      <div className="about__container">
        <h2 className="about__title">Sobre el Proyecto</h2>
        
        <div className="about__content">
          <p className="about__text">
            Este proyecto nació de una idea muy simple: hacer que descubrir un nuevo libro sea tan fácil como encontrar una película o una canción. En un mundo donde existe una enorme cantidad de títulos, autores y géneros, muchas personas no saben por dónde empezar a buscar su próxima lectura. Por ello, decidí desarrollar una plataforma que centralizara esa información y la hiciera accesible de una forma rápida, intuitiva y atractiva.
            Este explorador de libros fue creado como proyecto final para mi certificación en Programación en Diseño de Páginas Web, con el objetivo de aplicar los conocimientos adquiridos en desarrollo frontend, consumo de APIs, manejo de datos y diseño de interfaces enfocadas en la experiencia del usuario.
          </p>
          <p className="about__text">
            La plataforma permite explorar un amplio catálogo de libros, consultar información detallada sobre cada obra, descubrir nuevos autores y encontrar lecturas de acuerdo con los intereses de cada usuario. Más que un simple buscador, busca convertirse en un espacio donde la curiosidad y el gusto por la lectura puedan crecer a través de una experiencia moderna, dinámica y fácil de usar.
            Este proyecto representa la combinación entre tecnología y cultura, demostrando cómo el desarrollo web puede utilizarse para crear herramientas útiles que acerquen a las personas al conocimiento y fomenten el hábito de la lectura.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;