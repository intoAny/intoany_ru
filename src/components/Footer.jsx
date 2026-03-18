// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Mail, Send, Github } from 'lucide-react';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="bg-gray-900 text-gray-300">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {/* Brand Section with YOUR LOGO */}
//           <div className="md:col-span-1">
//             <div className="flex items-center space-x-3 mb-4">
//               {/* Your logo from public folder - same as navbar */}
//               <img 
//                 src="../../public/intoany.png" 
//                 alt="IntoAny Logo" 
//                 className="h-12 w-12 object-contain" 
//                 // Slightly larger in footer if needed
//               />
//               <span className="text-2xl font-bold text-white">
//                 Into<span className="text-purple-400">Any</span>
//               </span>
//             </div>
//             <p className="text-sm text-gray-400 mb-6">
//                Профессиональная платформа для веб-решений, фриланса и технических инструментов.
//             </p>
//             <div className="flex space-x-4">
//               {/* Social Media Icons */}
//               <a 
//                 href="https://vk.com/intoany" 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="p-2 bg-gray-800 hover:bg-blue-600 rounded-full transition-colors duration-300 flex items-center justify-center"
//                 aria-label="VK"
//               >
//                 <span className="text-white font-bold">VK</span>
//               </a>
//               <a 
//                 href="https://t.me/intoanyz" 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="p-2 bg-gray-800 hover:bg-blue-400 rounded-full transition-colors duration-300 flex items-center justify-center"
//                 aria-label="Telegram"
//               >
//                 <Send size={20} className="text-white" />
//               </a>
//               <a 
//                 href="https://github.com/intoany" 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="p-2 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors duration-300 flex items-center justify-center"
//                 aria-label="GitHub"
//               >
//                 <Github size={20} className="text-white" />
//               </a>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link to="/" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
//                   Домой
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
//                   о нас
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/privacy-policy" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
//                   политика конфиденциальности
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/contact" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">
//                   связаться с нами
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Services */}
//           <div>
//             <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
//             <ul className="space-y-2">
//               <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">Web Solutions</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">Freelancing Tools</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">Tech Consulting</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200">Development Resources</a></li>
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h3 className="text-lg font-semibold text-white mb-4">Контактная информация</h3>
//             <ul className="space-y-3">
//               <li className="flex items-start space-x-2">
//                 <Mail size={20} className="text-gray-400 mt-1 flex-shrink-0" />
//                 <div>
//                   <a href="mailto:intoany@vk.com" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 block">
//                     intoany@vk.com
//                   </a>
//                   <a href="mailto:intoany@mail.ru" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 block">
//                     intoany@mail.ru
//                   </a>
//                 </div>
//               </li>
//               <li className="text-gray-400">
//                 Visit us: <a href="https://www.intoany.ru" className="text-purple-400 hover:text-purple-300">www.intoany.ru</a>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-gray-800 mt-8 pt-8 text-center">
//           <p className="text-gray-400 text-sm">
//             © {currentYear} IntoAny. All rights reserved. | Made with ❤ for the developer community
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Send, Github } from 'lucide-react';
import purpleIcon from "../../public/purpleicon.png";
import footerIcon from "../../public/intoany.png";

const Footer = ({ darkMode = true }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`transition-colors duration-300 ${
      darkMode 
        ? 'bg-gray-900 text-gray-300' 
        : 'bg-gray-100 text-gray-700'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section with dark mode logo (since footer is always dark) */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              {/* Logo changes based on theme - correct public folder path */}
              <img 
                src={darkMode ? `${purpleIcon}` : `${footerIcon}`}
                alt="IntoAny Logo" 
                className="h-12 w-12 object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = {purpleIcon};
                }}
              />
              <span className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Into<span className={darkMode ? 'text-purple-400' : 'text-purple-600'}>Any</span>
              </span>
            </div>
            <p className={`text-sm mb-6 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              {/* Professional platform for web solutions, freelancing, and tech tools. */}
              Профессиональная платформа для веб-решений, фриланса и технических инструментов.
            </p>
            <div className="flex space-x-4">
                <a
                  href="https://vk.com/intoany"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full transition-colors duration-300 flex items-center justify-center font-bold ${
                    darkMode
                      ? 'bg-gray-800 hover:bg-blue-600 text-white'
                      : 'bg-gray-300 hover:bg-purple-600 text-gray-900 hover:text-white'
                  }`}
                  aria-label="VK"
                >
                  <span>VK</span>
                </a>
              <a
                href="https://t.me/intoanyz"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-full transition-colors duration-300 flex items-center justify-center ${
                  darkMode
                    ? 'bg-gray-800 hover:bg-blue-400 text-white'
                    : 'bg-gray-300 hover:bg-purple-500 text-gray-900 hover:text-white'
                }`}
                aria-label="Telegram"
              >
                <Send size={20} />
              </a>
              <a
                href="https://github.com/intoany"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded-full transition-colors duration-300 flex items-center justify-center ${
                  darkMode
                    ? 'bg-gray-800 hover:bg-gray-700 text-white'
                    : 'bg-gray-300 hover:bg-purple-500 text-gray-900 hover:text-white'
                }`}
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>Быстрые ссылки</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className={`glow-text-hover transition-colors duration-200 ${
                  darkMode 
                    ? 'text-gray-400 hover:text-purple-400' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}>
                  Домой
                </Link>
              </li>
              <li>
                <Link to="/about" className={`glow-text-hover transition-colors duration-200 ${
                  darkMode 
                    ? 'text-gray-400 hover:text-purple-400' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}>
                  о нас
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className={`glow-text-hover transition-colors duration-200 ${
                  darkMode 
                    ? 'text-gray-400 hover:text-purple-400' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}>
                  политика конфиденциальности
                </Link>
              </li>
              <li>
                <Link to="/contact" className={`glow-text-hover transition-colors duration-200 ${
                  darkMode 
                    ? 'text-gray-400 hover:text-purple-400' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}>
                  связаться с нами
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>Услуги</h3>
            <ul className="space-y-2">
              <li><a href="#" className={`glow-text-hover transition-colors duration-200 ${
                darkMode 
                  ? 'text-gray-400 hover:text-purple-400' 
                  : 'text-gray-600 hover:text-purple-600'
              }`}>скоро будет</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>Контактная информация</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail size={20} className={`mt-1 flex-shrink-0 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`} />
                <div>
                  <a href="mailto:intoany@vk.com" className={`glow-text-hover transition-colors duration-200 block ${
                    darkMode 
                      ? 'text-gray-400 hover:text-purple-400' 
                      : 'text-gray-600 hover:text-purple-600'
                  }`}>
                    intoany@vk.com
                  </a>
                  <a href="mailto:intoany@mail.ru" className={`glow-text-hover transition-colors duration-200 block ${
                    darkMode 
                      ? 'text-gray-400 hover:text-purple-400' 
                      : 'text-gray-600 hover:text-purple-600'
                  }`}>
                    intoany@mail.ru
                  </a>
                </div>
              </li>
                <li className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                Приходите к нам : <a href="https://www.intoany.ru" className={`glow-text-hover ${darkMode ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-500'}`}>www.intoany.ru</a>
              </li>
            </ul>
          </div>
        </div>

        <div className={`border-t mt-8 pt-8 text-center ${
          darkMode ? 'border-gray-800' : 'border-gray-300'
        }`}>
          <p className={`text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            © {currentYear} IntoAny. Все права защищены. | Сделано специально для сообщества разработчиков
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;