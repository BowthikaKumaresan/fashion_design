import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Twitter, 
  Facebook,
  Heart,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    {
      title: 'Services',
      links: [
        { name: 'Custom Design', href: '/collections' },
        { name: 'Bridal Collection', href: '/collections' },
        { name: 'Evening Wear', href: '/collections' },
        { name: 'Business Attire', href: '/collections' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Portfolio', href: '/portfolio' },
        { name: 'Contact', href: '/contact' },
        { name: 'Careers', href: '#' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Size Guide', href: '#' },
        { name: 'Care Instructions', href: '#' },
        { name: 'Alterations', href: '#' },
        { name: 'Returns', href: '#' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Facebook, href: '#', name: 'Facebook' }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full" />
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-white rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-white rounded-full" />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <div className="relative">
                  <Scissors className="h-8 w-8 text-rose-400" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold-400 rounded-full" />
                </div>
                <div className="text-2xl font-bold">
                  <span className="text-white">Luxe</span>
                  <span className="text-rose-400">Couture</span>
                </div>
              </Link>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                Crafting dreams into fabrics since 2008. Every design tells a story, 
                every stitch whispers elegance.
              </p>
              
              <div className="space-y-3 text-sm">
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="h-4 w-4 text-rose-400" />
                  <span>123 Fashion District, New York, NY 10001</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone className="h-4 w-4 text-rose-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail className="h-4 w-4 text-rose-400" />
                  <span>hello@luxecouture.com</span>
                </div>
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerLinks.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg font-semibold mb-6">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-gray-300 hover:text-rose-400 transition-colors duration-200 text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-6 md:space-y-0">
              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4"
              >
                <span className="text-sm text-gray-400">Follow us:</span>
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="p-2 rounded-full bg-gray-800 text-gray-400 hover:text-rose-400 hover:bg-gray-700 transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </motion.div>

              {/* Copyright */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4 text-sm text-gray-400"
              >
                <span>© 2024 LuxeCouture. All rights reserved.</span>
                <div className="flex items-center space-x-1">
                  <span>Made with</span>
                  <Heart className="h-4 w-4 text-rose-400 fill-current" />
                  <span>for fashion</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true }}
          className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-full shadow-lg hover:shadow-xl hover:from-rose-600 hover:to-rose-700 transition-all duration-300 transform hover:-translate-y-1 z-50"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-6 w-6" />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;