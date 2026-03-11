import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import About from './pages/About'
import Sessions from './pages/Sessions'
import Books from './pages/Books'
import Join from './pages/Join'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/books"    element={<Books />} />
          <Route path="/join"     element={<Join />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
