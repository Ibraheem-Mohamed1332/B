import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Withdraw from './pages/Withdraw'
import Deposit from './pages/Deposit'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/withdraw" element={<Withdraw />} />
      <Route path="/deposit" element={<Deposit />} />
    </Routes>
  )
}

export default App
