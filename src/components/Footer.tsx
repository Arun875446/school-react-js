import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiMail, FiPhone } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Academics', path: '/academics' },
    { label: 'Admissions', path: '/contact' },
    { label: 'Facilities', path: '/facilities' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full gradient-accent flex items-center justify-center">
                <span className="text-foreground font-bold text-xl">EA</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Excellence Academy</h3>
                <p className="text-xs opacity-80">Shaping Tomorrow's Leaders</p>
              </div>
            </div>
            <p className="text-sm opacity-80">
              A premier CBSE institution committed to nurturing excellence and building futures.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link 
                    to={link.path}
                    className="text-sm opacity-80 hover:opacity-100 transition-smooth hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm opacity-80">
                <FiMail />
                <span>admissions@excellenceacademy.edu</span>
              </li>
              <li className="flex items-center gap-2 text-sm opacity-80">
                <FiPhone />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"
                aria-label="Facebook"
              >
                <FiFacebook />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"
                aria-label="Twitter"
              >
                <FiTwitter />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"
                aria-label="YouTube"
              >
                <FiYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm opacity-80">
            © {currentYear} Excellence Academy. All rights reserved. | CBSE Affiliation No: 123456
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
