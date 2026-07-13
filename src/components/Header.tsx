import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinkClass = (path: string) =>
    `${isActive(path) ? 'text-white font-semibold' : 'text-slate-200 hover:text-white'} transition-colors`;

  return (
    <header className="border-b sticky top-0 z-50" style={{
      backgroundColor: 'var(--color-primary-dark)',
      borderColor: 'rgba(255, 255, 255, 0.14)'
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 sm:py-3.5">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo-ugm.png"
              alt="Logo UGM"
              className="w-11 h-11 sm:w-12 sm:h-12 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="flex flex-col">
              <h1 className="text-base sm:text-lg font-semibold text-white">
                Museum Anatomi
              </h1>
              <p className="text-[10px] sm:text-xs leading-tight text-slate-200">
                Fakultas Kedokteran Kesehatan Masyarakat dan Keperawatan
              </p>
              <p className="text-[10px] sm:text-xs leading-tight text-slate-300">
                Universitas Gadjah Mada
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link to="/" className={navLinkClass('/')}>
              Home
            </Link>
            <Link to="/about" className={navLinkClass('/about')}>
              About
            </Link>
            <Link to="/collections" className={navLinkClass('/collections')}>
              Collections
            </Link>
            <Link to="/visit" className={navLinkClass('/visit')}>
              Visit
            </Link>
            <Link to="/virtual-tour" className={navLinkClass('/virtual-tour')}>
              Virtual Tour
            </Link>
            <Link to="/contact" className={navLinkClass('/contact')}>
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-200 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.14)' }}>
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className={`${navLinkClass('/')} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`${navLinkClass('/about')} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/collections"
                className={`${navLinkClass('/collections')} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Collections
              </Link>
              <Link
                to="/visit"
                className={`${navLinkClass('/visit')} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Visit
              </Link>
              <Link
                to="/virtual-tour"
                className={`${navLinkClass('/virtual-tour')} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Virtual Tour
              </Link>
              <Link
                to="/contact"
                className={`${navLinkClass('/contact')} py-2`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
