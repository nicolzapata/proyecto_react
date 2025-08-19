import {Routes, Route} from 'react-router-dom';
// Routes S= Afrupa todas las rutas
// Route = Cada ruta individual
import Inicio from '../Pages/Inicio';
import Nosotros from '../Pages/Nosotros';

const Rutas = () => {
    return (
        <Routes>
            <Route path="/" element={<Inicio/>} /> 
            <Route path="/Nosotros" element={<Nosotros/>} />
        </Routes>


    
    )
}
export default Rutas;