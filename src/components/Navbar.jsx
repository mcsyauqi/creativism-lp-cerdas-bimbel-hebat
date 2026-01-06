import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tentang', href: '#why-us' },
    { name: 'Program', href: '#programs' },
    { name: 'Biaya', href: '#pricing' },
    { name: 'Pengajar', href: '#teachers' },
    { name: 'Hasil', href: '#results' },
    { name: 'Lokasi', href: '#locations' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg font-[Nunito]">CP</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-[Nunito] font-bold text-xl text-primary-600">Cerdas</span>
              <span className="font-[Nunito] font-bold text-xl text-secondary-500"> Pintar</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-primary-600 font-medium transition-colors text-sm"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://wa.me/62812CERDAS"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-600 hover:text-primary-600 font-medium text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden lg:inline">0812-CERDAS</span>
            </a>
            <a
              href="#trial"
              className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
            >
              Daftar Trial Gratis
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-primary-600"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-slate-100">
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-600 hover:text-primary-600 font-medium py-2 px-2 rounded-lg hover:bg-primary-50 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-slate-100 mt-2">
                <a
                  href="https://wa.me/62812CERDAS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-600 font-medium py-2 px-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  0812-CERDAS
                </a>
                <a
                  href="#trial"
                  onClick={() => setIsOpen(false)}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-3 rounded-lg font-semibold text-center transition-colors"
                >
                  Daftar Trial Gratis
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
