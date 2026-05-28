import { HomePage } from './pages/Home-page'
import { Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/checkout" element={<h1>Checkout Page</h1>} />
    </Routes>
  )
}

export default App
