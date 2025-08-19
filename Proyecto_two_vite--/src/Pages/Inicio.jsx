import Footer from '../Componentes/Footer';

const Inicio =()=> {
    return(
        <section>
                <div className="container">
      <h1>Inicio</h1>
      <ul>
        <li>
          <strong>Componentes React:</strong> Son piezas reutilizables de código
          que representan una parte de la interfaz. Pueden ser funciones o clases
          que retornan elementos JSX.
        </li>
        <li>
          <strong>¿Qué es Layout?:</strong> Es la estructura base de una página
          o aplicación, que define cómo se organizan y distribuyen los
          componentes en la interfaz.
        </li>
        <li>
          <strong>¿Qué es JSX?:</strong> Es una extensión de JavaScript que
          permite escribir código similar a HTML dentro de React, lo que facilita
          la creación de interfaces de usuario.
        </li>
        <li>
          <strong>Diferencia entre JS y JSX:</strong> JavaScript es un lenguaje
          de programación, mientras que JSX es una sintaxis que mezcla
          JavaScript con estructuras similares a HTML para usar en React.
        </li>
      </ul>
    </div>
        <Footer />
        </section>
    )
}
export default Inicio;