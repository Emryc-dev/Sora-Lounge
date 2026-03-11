import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { MenuPage } from './pages/MenuPage';
import { ScrollToHash } from './components/ScrollToHash';

function App() {
  return (
    <Router>
      <ScrollToHash />
      <div className="min-h-screen bg-rich-black text-white selection:bg-gold selection:text-rich-black">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
