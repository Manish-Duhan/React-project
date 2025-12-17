import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Product from './pages/product'
import Navbar from './Component/Navbar'
import { Cart } from './pages/cart'

const App = () => {
  return (
    <div className='bg-black min-h-screen'>
      <Navbar/>
      <Routes>
      <Route path='/' element={<Product/>}/>
      <Route path='/cart' element={<Cart/>}/>
      </Routes>
    </div>
  )
}

export default App