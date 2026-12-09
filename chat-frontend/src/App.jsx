import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Header from './components/header/header'
import Body from './components/body/body'
import About from './components/about/about'
import Contact from './components/contact/contact'
import Help from './components/help/help'
import AuthPage from './components/auth/auth-page'
import { useAuth } from './auth/AuthContext'

// function App() {
//   const [count, setCount] = useState(0)
//   const [authenticated, setAuthenticated] = useState(false)
  
//   return (
//     <>
//       <Header 
//         authenticated={authenticated}
//         setAuthenticated={setAuthenticated}
//       />
//       <Body 
//         authenticated={authenticated}
//         setAuthenticated={setAuthenticated}
//       />
//     </>
//   )
// }

function App() {
  const { authenticated, loading } = useAuth()
  if (loading) return <div className="app-loading">Loading...</div>
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/help" element={<Help />} />
        <Route path="/login" element={authenticated ? <Navigate to="/" replace /> : <AuthPage />} />
      </Routes>
    </>
  )
}
export default App
