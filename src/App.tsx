import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { AppProvider } from './context/AppContext';

// Placeholder components for other pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
    <div className="text-center">
      <h1 className="text-4xl font-black text-slate-900 mb-4">{title}</h1>
      <p className="text-slate-500 italic">This page is under construction for the Synavix Logistics platform.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-white font-sans selection:bg-orange-500 selection:text-white">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Placeholder title="Our Services" />} />
              <Route path="/services/logistics" element={<Placeholder title="Logistics & Freight" />} />
              <Route path="/services/distribution" element={<Placeholder title="Warehousing & Distribution" />} />
              <Route path="/services/supply" element={<Placeholder title="Product Supply" />} />
              <Route path="/technology" element={<Placeholder title="Technology & Tracking" />} />
              <Route path="/about" element={<Placeholder title="About Synavix" />} />
              <Route path="/contact" element={<Placeholder title="Contact Us" />} />
              <Route path="/quote" element={<Placeholder title="Request a Quote" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}
