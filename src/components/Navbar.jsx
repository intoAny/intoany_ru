// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Sun, Moon, Menu, X } from 'lucide-react';

// const Navbar = ({ darkMode, setDarkMode }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navItems = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Privacy Policy', path: '/privacy-policy' },
//     { name: 'Contact', path: '/contact' },
//   ];

//   return (
//     <nav className={`fixed w-full z-50 transition-all duration-300 ${darkMode ? 'bg-gray-900/95 backdrop-blur-sm' : 'bg-white/95 backdrop-blur-sm'} shadow-lg`}>
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo with YOUR IMAGE */}
//           <div className="flex items-center">
//             <Link to="/" className="flex items-center space-x-3">
//               {/* Your logo from public folder */}
//               <img 
//                 src="../../public/intoany.png" 
//                 alt="IntoAny Logo" 
//                 className="h-10 w-10 object-contain" 
//                 // If logo doesn't show, try these:
//                 // className="h-10 w-auto" 
//                 // Or adjust size as needed
//               />
              
//               {/* Optional: If you want text next to logo */}
//               <span className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
//                 Into<span className="text-purple-600 dark:text-purple-400">Any</span>
//               </span>
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             {navItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.path}
//                 className={`font-medium transition-colors duration-200 hover:text-purple-600 ${
//                   darkMode ? 'text-gray-300 hover:text-purple-400' : 'text-gray-700'
//                 }`}
//               >
//                 {item.name}
//               </Link>
//             ))}
            
//             {/* Theme Toggle */}
//             <button
//               onClick={() => setDarkMode(!darkMode)}
//               className={`p-2 rounded-full transition-all duration-300 ${
//                 darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//               }`}
//               aria-label="Toggle theme"
//             >
//               {darkMode ? <Sun size={20} /> : <Moon size={20} />}
//             </button>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center space-x-4">
//             <button
//               onClick={() => setDarkMode(!darkMode)}
//               className={`p-2 rounded-full transition-all duration-300 ${
//                 darkMode ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
//               }`}
//               aria-label="Toggle theme"
//             >
//               {darkMode ? <Sun size={20} /> : <Moon size={20} />}
//             </button>
            
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className={`p-2 rounded-md ${
//                 darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'
//               }`}
//               aria-label="Toggle menu"
//             >
//               {isOpen ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isOpen && (
//           <div className={`md:hidden ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {navItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
//                     darkMode 
//                       ? 'text-gray-300 hover:bg-gray-700 hover:text-white' 
//                       : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
//                   }`}
//                   onClick={() => setIsOpen(false)}
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import navLogo from "../../public/intoany.png";
import purpleIcon from "../../public/purpleicon.png"

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Домой', path: '/' },
    { name: 'О нас', path: '/about' },
    { name: 'политика конфиденциальности', path: '/privacy-policy' },
    { name: 'Контакт', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      darkMode 
        ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' 
        : 'bg-white/95 backdrop-blur-sm shadow-lg'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with different images for light/dark mode */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              {/* Light mode logo */}
              {!darkMode ? (
                <img 
                  src={navLogo}
                  alt="IntoAny Logo" 
                  className="h-10 w-10 object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = {navLogo};
                  }}
                />
              ) : (
                // Dark mode logo
                <img 
                  src={purpleIcon}
                  alt="IntoAny Logo" 
                  className="h-10 w-10 object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = {purpleIcon};
                  }}
                />
              )}
              
              <span className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Into<span className="text-purple-600 dark:text-purple-400">Any</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - hidden at <=1020px via .nav-links-desktop */}
          <div className="nav-links-desktop items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-medium transition-colors duration-200 ${
                  darkMode 
                    ? 'text-gray-300 hover:text-purple-400' 
                    : 'text-gray-700 hover:text-purple-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Controls: theme toggle (always visible) and hamburger (only <=1020px) */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-all duration-300 ${
                darkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors duration-200 show-below-1020 ${
                darkMode 
                  ? 'text-white bg-purple-600 hover:bg-purple-700' 
                  : 'text-gray-700 bg-white hover:bg-gray-100'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation with proper dark/light colors */}
        {isOpen && (
          <div className={`show-below-1020 transition-all duration-300 ${
            darkMode 
              ? 'bg-gray-800 border-gray-700' 
              : 'bg-white border-gray-200'
          } border-t`}>
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                    darkMode 
                      ? 'text-gray-300 hover:bg-purple-600 hover:text-white' 
                      : 'text-gray-700 hover:bg-purple-100 hover:text-purple-700'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;