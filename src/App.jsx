import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Conference from './pages/Conference'
import Agenda from './pages/Agenda'
import Team from './pages/Team'
import Attend from './pages/Attend'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/conference" element={<Conference />} />
        <Route path="/agenda"     element={<Agenda />} />
        <Route path="/team"       element={<Team />} />
        <Route path="/attend"     element={<Attend />} />
      </Routes>
      <Footer />
    </>
  )
}
