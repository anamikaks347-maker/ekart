import './App.css'
import { useState } from 'react'
import Home from './assets/Home'
import Cart from './assets/Cart'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'

function App() {

  const [cart, setCart] = useState([])

  return (
    <>
      <Header cart={cart} />

      <Routes>
        <Route
          path="/"
          element={<Home setCart={setCart} />}
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart} />}
        />
      </Routes>
    </>
  )
}

export default App