import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Team from './pages/Team';
import Health from './pages/Health';
import Career from './pages/Career';
import Contact  from './pages/Contact';

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/team" element={<Team />} />
              <Route path="/health" element={<Health />} />
              <Route path="/careers" element={<Career />} />
              <Route path="/contact"  element={<Contact />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}