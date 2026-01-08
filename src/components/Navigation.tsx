'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, Mail } from 'lucide-react';
import Image from 'next/image';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Incineration', href: '#incineration' },
    { name: 'Products', href: '#products' },
    { name: 'Environment', href: '#environment' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-navy-blue text-pure-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 XXX XXX XXXX</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>info@ssolindia.com</span>
            </div>
          </div>
          <div className="hidden md:block text-light-gray">
            RSPCB Authorized Facility
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <motion.nav
        className={`fixed top-8 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-pure-white/95 backdrop-blur-md shadow-xl border border-pale-blue'
            : 'bg-pure-white/90 backdrop-blur-sm border border-pale-blue/50'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Image
                src="/ssol_logo_red.png"
                alt="SSOL India Logo"
                width={140}
                height={45}
                className="h-12 w-auto"
                priority
              />
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-navy-blue hover:text-accent-red transition-colors duration-200 font-montserrat font-medium relative group px-3 py-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-3 w-0 h-0.5 bg-accent-red transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <motion.button
                className="border-2 border-navy-blue text-navy-blue px-6 py-2 rounded-full font-montserrat font-semibold hover:bg-navy-blue hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                Contact Us
              </motion.button>
              <motion.button
                className="bg-red-gradient text-white px-6 py-2 rounded-full font-montserrat font-semibold hover:shadow-lg transition-all duration-200"
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 10px 25px rgba(196, 22, 28, 0.3)" 
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                Get Quote
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden text-navy-blue p-2 rounded-lg hover:bg-light-blue transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <motion.div
            className={`md:hidden overflow-hidden ${isMobileMenuOpen ? 'max-h-96' : 'max-h-0'}`}
            initial={false}
            animate={{ height: isMobileMenuOpen ? 'auto' : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="py-4 space-y-4 border-t border-pale-blue">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="block text-navy-blue hover:text-accent-red transition-colors duration-200 font-montserrat font-medium py-2 px-4 rounded-lg hover:bg-light-blue"
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.name}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 px-4 pt-4">
                <motion.button
                  className="w-full border-2 border-navy-blue text-navy-blue px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-navy-blue hover:text-white transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Contact Us
                </motion.button>
                <motion.button
                  className="w-full bg-red-gradient text-white px-6 py-3 rounded-full font-montserrat font-semibold"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Get Quote
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.nav>
    </>
  );
};

export default Navigation;