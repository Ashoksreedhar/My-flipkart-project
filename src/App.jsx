
import './App.css'
import Footer from './components/Footer'

import Home from './components/Home'
import Navbar from './components/Navbar'
import Product from './components/Product'
import ProductBuypage from './components/ProductBuypage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {


  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<Product />} />
          <Route path='/product/:id' element={<ProductBuypage />} />

        </Routes>
        <Footer />
      </BrowserRouter>


    </>
  )
}

export default App

