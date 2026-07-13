import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="text-neutral-300 pt-16 pb-8" id="contact" style={{ backgroundColor: 'var(--color-primary-dark)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* About */}
          <div>
            <h5 className="text-white font-semibold mb-4">
              Museum Anatomi FKKMK UGM
            </h5>
            <p className="text-sm text-neutral-400 leading-relaxed">
              A leading educational resource for anatomical sciences, dedicated to supporting medical education and research excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold mb-4">
              Quick Links
            </h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Museum
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-white transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/virtual-tour" className="hover:text-white transition-colors">
                  Virtual Tour
                </Link>
              </li>
              <li>
                <Link to="/visit" className="hover:text-white transition-colors">
                  Plan Your Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h5 className="text-white font-semibold mb-4">
              Resources
            </h5>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                  Research Guidelines
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                  Student Resources
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                  Publications
                  <ExternalLink size={12} />
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                  FAQs
                  <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-semibold mb-4">
              Contact
            </h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-1" />
                <span>
                  FKKMK UGM, Jl. Farmako, Sekip Utara<br />
                  Yogyakarta 55281
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="flex-shrink-0" />
                <span>+62 274 588 688</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="flex-shrink-0" />
                <span>museum@ugm.ac.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
            <p>
              © {new Date().getFullYear()} Museum Anatomi FKKMK UGM. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}