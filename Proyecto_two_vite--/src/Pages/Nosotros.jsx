import Footer from '../Componentes/Footer';

const Nosotros =()=>{
    return(
        <section>
                <div className="container">
      <h1>Nosotros</h1>
      <p>
        <strong>Vite:</strong> Es un entorno de desarrollo rápido para
        aplicaciones modernas de JavaScript y React.
      </p>
      <h3>Características:</h3>
      <ul>
        <li>Inicio de servidor de desarrollo ultrarrápido.</li>
        <li>Hot Module Replacement (HMR) eficiente.</li>
        <li>Compatibilidad con ESModules nativos.</li>
        <li>Optimización de dependencias.</li>
      </ul>
      <h3>Ventajas:</h3>
      <ul>
        <li>Mayor velocidad en desarrollo.</li>
        <li>Configuración sencilla.</li>
        <li>Compilación rápida para producción.</li>
        <li>Mejor experiencia de desarrollador.</li>
      </ul>
    </div>
    <Footer />
        </section>
    )
}
export default Nosotros