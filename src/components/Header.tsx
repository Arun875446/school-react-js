import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Academics', path: '/academics' },
    { label: 'Facilities', path: '/facilities' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-smooth ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-card' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">EA</span>
          </div>
          <div>
            <h2 className="font-bold text-lg text-foreground">Excellence Academy</h2>
            <p className="text-xs text-muted-foreground">Shaping Tomorrow's Leaders</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="text-foreground hover:text-primary transition-smooth font-medium"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link to="/contact">
          <Button className="hidden md:flex gradient-accent shadow-glow hover:scale-105 transition-smooth">
            Enroll Now
          </Button>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground text-2xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-0 top-[72px] bg-background/98 backdrop-blur-lg transition-smooth ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <ul className="container mx-auto px-4 py-8 space-y-6">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground hover:text-primary transition-smooth text-xl font-medium block w-full text-left"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full gradient-accent shadow-glow">
                Enroll Now
              </Button>
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
