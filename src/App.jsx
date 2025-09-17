// src/App.jsx - VERSIÓN PARA VER EL CARRITO

import Navbar from './components/Navbar.jsx'
//import Home from './views/Home.jsx'; // 👈 1. Comenta esta línea
import Footer from './components/Footer.jsx'
import Cart from './components/Cart.jsx'; // 👈 2. Descomenta esta línea


const App = () => {
  return (
    <>
      <Navbar />
      {/* <Home /> */}  {/* Comenta el uso de Home */}
      <Cart />  {/* Y descomenta el uso de Cart */}
      <Footer />
    </>
  )
}

export default App