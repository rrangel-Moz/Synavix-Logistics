import { Link } from 'react-router-dom';
import { Truck, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60 border-b border-slate-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="bg-orange-500 p-2 rounded-lg group-hover:bg-orange-400 transition-colors">
            <Truck className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">
            SYNAVIX<span className="text-orange-500">LOGISTICS</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/services" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">Services</Link>
          <Link to="/technology" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">Technology</Link>
          <Link to="/about" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">About</Link>
          <Link to="/contact" className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors">Contact</Link>
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Track ID..." 
              className="bg-slate-800 border border-slate-700 text-white text-sm rounded-full py-2 pl-10 pr-4 w-40 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            />
          </div>
          <Link 
            to="/quote" 
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-orange-500/20"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              <Link to="/services" className="text-lg font-medium text-slate-300" onClick={() => setIsMenuOpen(false)}>Services</Link>
              <Link to="/technology" className="text-lg font-medium text-slate-300" onClick={() => setIsMenuOpen(false)}>Technology</Link>
              <Link to="/about" className="text-lg font-medium text-slate-300" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/contact" className="text-lg font-medium text-slate-300" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              <Link to="/quote" className="bg-orange-500 text-white text-center py-3 rounded-lg font-bold" onClick={() => setIsMenuOpen(false)}>Get a Quote</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
