import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Fleet', path: '/fleet' },
  { name: 'Contact', path: '/contact' },
  { name: 'Book Now', path: 'https://wa.me/27724260375', highlight: true, external: true },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 bg-dark text-white nav-height flex items-center shadow-md shadow-black/10"
    >
      <div className="container mx-auto px-10 flex justify-between items-center">
        <Link to="/" className="text-2xl font-extrabold tracking-tighter logo">
          QLTY<span className="text-gold">SHUTTLES</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.external ? (
              <a
                key={link.path}
                href={link.path}
                className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-gold ${link.highlight ? 'text-gold font-bold ml-2' : ''}`}
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-gold ${
                  location.pathname === link.path ? 'text-gold' : 'text-white/80'
                } ${link.highlight ? 'text-gold font-bold ml-2' : ''}`}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 top-[70px] bg-dark z-40 md:hidden flex flex-col items-center justify-center gap-6 p-6"
          >
            {navLinks.map((link) => (
              link.external ? (
                <a
                  key={link.path}
                  href={link.path}
                  className={`text-xl font-medium uppercase tracking-widest text-white`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xl font-medium uppercase tracking-widest ${
                    location.pathname === link.path ? 'text-gold' : 'text-white'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              )
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
