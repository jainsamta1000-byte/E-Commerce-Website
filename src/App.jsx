import { HomePage } from './pages/Home-page'
import { Routes, Route } from 'react-router-dom'
import {CheckoutPage} from './pages/CheckoutPage'

import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="CheckoutPage" element={<CheckoutPage />} />
    </Routes>
  )
}

export default App
