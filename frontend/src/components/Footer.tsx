import { Link } from 'react-router-dom';
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Sparkles,
  Heart,
} from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    company: [
      { name: 'À propos', to: '/about' },
      { name: 'Événements', to: '/events' },
      { name: 'Contact', to: '/contact' },
      { name: 'Blog', to: '/blog' },
    ],
    legal: [
      { name: 'Mentions légales', to: '/legal' },
      { name: 'Politique de confidentialité', to: '/privacy' },
      { name: 'Conditions d\'utilisation', to: '/terms' },
      { name: 'Cookies', to: '/cookies' },
    ],
    resources: [
      { name: 'Documentation', to: '/docs' },
      { name: 'API', to: '/api' },
      { name: 'Support', to: '/support' },
      { name: 'FAQ', to: '/faq' },
    ],
  };

  const social = [
    { name: 'GitHub', icon: Github, url: 'https://github.com' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com' },
    { name: 'Email', icon: Mail, url: 'mailto:contact@aidevclub.com' },
  ];

  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                AI Dev Club
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
              Rejoignez notre communauté de développeurs passionnés par l'intelligence artificielle.
              Apprenez, partagez et construisez des projets innovants ensemble.
            </p>
            <div className="flex space-x-4">
              {social.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  aria-label={item.name}
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Entreprise
            </h3>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Ressources
            </h3>
            <ul className="space-y-3">
              {links.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Légal
            </h3>
            <ul className="space-y-3">
              {links.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-600 dark:text-gray-400 text-sm flex items-center">
              © {currentYear} AI Dev Club. Fait avec
              <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" />
              par la communauté
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
              <span>Français</span>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                English
              </button>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                العربية
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
