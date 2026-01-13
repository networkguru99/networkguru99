import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Wifi, Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg flex items-center justify-center transform transition-transform group-hover:scale-105">
              <Wifi className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-blue-900">Cenex Consult</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/">
              <Button
                variant="ghost"
                className={`${
                  isActive('/') ? 'text-blue-900 font-semibold' : 'text-gray-600'
                } hover:text-blue-900 transition-colors`}
              >
                Home
              </Button>
            </Link>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('packages')}
              className="text-gray-600 hover:text-blue-900 transition-colors"
            >
              Packages
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('about')}
              className="text-gray-600 hover:text-blue-900 transition-colors"
            >
              About
            </Button>
            <Link to="/contact">
              <Button
                variant="ghost"
                className={`${
                  isActive('/contact') ? 'text-blue-900 font-semibold' : 'text-gray-600'
                } hover:text-blue-900 transition-colors`}
              >
                Contact
              </Button>
            </Link>
            <Button
              onClick={() => scrollToSection('cta')}
              className="ml-4 bg-green-500 hover:bg-green-600 text-white transition-all transform hover:scale-105"
            >
              Get Connected
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-blue-900 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-gray-200 animate-in slide-in-from-top">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                className={`w-full justify-start ${
                  isActive('/') ? 'text-blue-900 font-semibold' : 'text-gray-600'
                }`}
              >
                Home
              </Button>
            </Link>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('packages')}
              className="w-full justify-start text-gray-600"
            >
              Packages
            </Button>
            <Button
              variant="ghost"
              onClick={() => scrollToSection('about')}
              className="w-full justify-start text-gray-600"
            >
              About
            </Button>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                className={`w-full justify-start ${
                  isActive('/contact') ? 'text-blue-900 font-semibold' : 'text-gray-600'
                }`}
              >
                Contact
              </Button>
            </Link>
            <Button
              onClick={() => scrollToSection('cta')}
              className="w-full bg-green-500 hover:bg-green-600 text-white"
            >
              Get Connected
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
