import { HomePage } from './pages/Home-page'
import { Routes, Route } from 'react-router-dom'
import {CheckoutPage} from './pages/Checkout/CheckoutPage'
import {OrderPage} from './pages/OrderPage'
import { ErrorPage } from './pages/ErrorPage'
import { TrackingPage } from './pages/TrackingPage'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="orders" element={<OrderPage />} />
      <Route path="track" element={<TrackingPage />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  )
}

export default App
