import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Team } from './pages/Team'
import { Services } from './pages/Services'
import { Impact } from './pages/Impact'
import { CareersContact } from './pages/CareersContact'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="team" element={<Team />} />
          <Route path="services" element={<Services />} />
          <Route path="impact" element={<Impact />} />
          <Route path="careers-contact" element={<CareersContact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
