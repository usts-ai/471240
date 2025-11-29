import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', href: '#' },
    { name: 'Discord', icon: '💬', href: '#' },
    { name: 'YouTube', icon: '▶', href: '#' },
    { name: 'Twitch', icon: '🎮', href: '#' },
  ];

  const footerLinks = {
    'Ligue': ['À propos', 'Règlement', 'Partenaires', 'Contact'],
    'Ressources': ['Documentation', 'API', 'Support', 'FAQ'],
    'Légal': ['Mentions légales', 'CGU', 'Confidentialité', 'Cookies'],
  };

  return (
    <footer className="bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold text-white">L</span>
              </div>
              <span className="text-xl font-bold">Ligue Esport</span>
            </div>
            <p className="text-gray-400 text-sm">
              Plateforme de gestion complète pour les ligues esport. Gérez vos équipes, joueurs et matchs en temps réel.
            </p>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="font-semibold mb-4 text-[#92FE9D]">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#92FE9D' }}
                      className="text-gray-400 text-sm hover:text-[#92FE9D] transition-colors block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Ligue Esport. Tous droits réservés.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] rounded-full flex items-center justify-center text-lg hover:from-[#00C9FF] hover:to-[#92FE9D] transition-all shadow-lg"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
