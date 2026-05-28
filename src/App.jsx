import { HomePage } from './pages/Home-page'
import { Routes, Route } from 'react-router-dom'
import {CheckoutPage} from './pages/Checkout/CheckoutPage'
import {OrderPage} from './pages/OrderPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="orders" element={<OrderPage />} />
    </Routes>
  )
}

export default App
