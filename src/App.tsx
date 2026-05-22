import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.js'
import UsersPage from './pages/UsersPage.js'
import UserDetail from './pages/UserDetail.js'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/usuarios" element={<UsersPage />} />
      <Route path="/usuarios/:id" element={<UserDetail />} />
    </Routes>
  )
}

export default App