import React from 'react';

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href === '#contact') {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent('open-contact-modal'));
    } else if (href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
    // For non-# links, do nothing and let default browser behavior handle it.
  };

  return (
    <li>
      <a href={href} onClick={handleClick} className="text-gray-400 hover:text-white transition-colors duration-200">
        {children}
      </a>
    </li>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand and Newsletter */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-2">AIONUS</h3>
            <p className="text-gray-400 mb-4">The AI platform for builders.</p>
            <form>
              <label htmlFor="newsletter-email" className="font-semibold text-gray-200">Stay updated</label>
              <div className="flex mt-2">
                <input 
                  type="email" 
                  id="newsletter-email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                />
                <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-r-md transition-colors duration-300">
                  &rarr;
                </button>
              </div>
            </form>
          </div>

          {/* Column 2: Product Links */}
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Product</h4>
            <ul className="space-y-2">
              <FooterLink href="#services">Services</FooterLink>
              <FooterLink href="#features">Features</FooterLink>
              <FooterLink href="#pricing">Pricing</FooterLink>
              <FooterLink href="#">Documentation</FooterLink>
            </ul>
          </div>

          {/* Column 3: Company Links */}
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Company</h4>
            <ul className="space-y-2">
              <FooterLink href="#">About Us</FooterLink>
              <FooterLink href="#">Blog</FooterLink>
              <FooterLink href="#">Careers</FooterLink>
              <FooterLink href="#contact">Contact</FooterLink>
            </ul>
          </div>

          {/* Column 4: Legal Links */}
          <div>
            <h4 className="font-semibold text-white tracking-wider uppercase mb-4">Legal</h4>
            <ul className="space-y-2">
              <FooterLink href="#">Privacy Policy</FooterLink>
              <FooterLink href="#">Terms of Service</FooterLink>
              <FooterLink href="#">Acceptable Use</FooterLink>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500">&copy; {new Date().getFullYear()} AIONUS, Inc. All rights reserved.</p>
          {/* Social media icons can be added here */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;