{/* Se imporata Header, Menu, Footer*/}

import Header from './Header';
import Menu from './Menu';


const Layout =({ Children })=> {
    return (
        <div className='container'>
        <Header />
        <Menu />
       
            {Children}
        </div>      
    )
}
export default Layout;