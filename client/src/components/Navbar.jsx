import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-blue-400" onClick={() => setIsOpen(false)}>
            Roua Bejaoui
          </Link>
          
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="hover:text-blue-400 transition">Home</Link>
            <Link to="/projects" className="hover:text-blue-400 transition">Projects</Link>
            <Link to="/contact" className="hover:text-blue-400 transition">Contact</Link>
          </div>

          <button 
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/projects" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Projects</Link>
            <Link to="/contact" className="block hover:text-blue-400" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
