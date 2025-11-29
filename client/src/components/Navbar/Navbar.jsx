import React, { useState } from 'react';
import { Home, Users, Info, BookOpen, Mail, UserCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const navItems = [
    { name: 'Home', to: '/', icon: Home },
    { name: 'Who We Are', to: '/who-we-are', icon: Users },
    { name: 'About', to: '/about', icon: Info },
    { name: 'Blog', to: '/blog', icon: BookOpen },
    { name: 'Archive Sessions', to: '/archive', icon: BookOpen },
    { name: 'Collect Certificate', to: '/collect-certificate', icon: UserCircle },
    { name: 'Contact', to: '/contact', icon: Mail },
    { name: 'Our Team', to: '/our-team', icon: UserCircle },
  ];

  // Simulate active route (you can replace this with actual router logic)
  const [activeRoute, setActiveRoute] = useState('/');

  const handleNavClick = (to) => {
    setActiveRoute(to);
    setIsOpen(false);
  };

  return (
    <nav className="bg-linear-to-r from-white via-gray-50 to-white shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-20">

            <div className="absolute -inset-1  group-hover:opacity-75 transition duration-300"></div>
            <img src={logo}alt="" className='w-40 h-50 py-5'/>
          

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map(({ name, to, icon: Icon }) => {
              const isActive = activeRoute === to;
              return (
                <div
                  key={to}
                  className="relative"
                  onMouseEnter={() => setHoveredItem(to)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Link to={to}>

                    <button
                      onClick={() => handleNavClick(to)}
                      className={`
                      relative flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium
                      transition-all duration-300 ease-out group
                      ${isActive
                          ? 'text-white'
                          : 'text-gray-700 hover:text-teal-600'
                        }
                    `}
                    >
                      {/* Background with gradient */}
                      <div
                        className={`
                        absolute inset-0 rounded-xl transition-all duration-300
                        ${isActive
                            ? 'bg-linear-to-r from-teal-600 to-emerald-600 opacity-100 scale-100'
                            : 'bg-linear-to-r from-teal-500 to-emerald-500 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100'
                          }
                      `}
                      ></div>

                      {/* Icon with animation */}
                      <Icon
                        className={`
                        relative z-10 w-5 h-5 transition-transform duration-300
                        ${isActive || hoveredItem === to ? 'scale-110 rotate-6' : ''}
                      `}
                      />

                      {/* Text */}
                      <span className="relative z-10 text-sm">{name}</span>

                      {/* Active indicator dot */}
                      {isActive && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full shadow-lg"></div>
                      )}
                    </button>

                  </Link>

                  {/* Hover indicator line */}
                  <div
                    className={`
                      absolute -bottom-2 left-0 right-0 h-0.5 bg-linear-to-r from-teal-600 to-emerald-600 rounded-full
                      transition-all duration-300 origin-center
                      ${hoveredItem === to && !isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}
                    `}
                  ></div>
                </div>
              );
            })}
          </div>

          {/* Mobile Hamburger Button with animation */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
              className="relative w-12 h-12 rounded-xl bg-linear-to-br from-teal-50 to-emerald-50 text-teal-600 hover:from-teal-100 hover:to-emerald-100 focus:outline-none focus:ring-2 focus:ring-teal-600 transition-all duration-300 flex items-center justify-center group"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`w-full h-0.5 bg-teal-600 rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''
                    }`}
                ></span>
                <span
                  className={`w-full h-0.5 bg-teal-600 rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''
                    }`}
                ></span>
                <span
                  className={`w-full h-0.5 bg-teal-600 rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''
                    }`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu with slide animation */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <div className="bg-linear-to-b from-gray-50 to-white shadow-inner px-4 pt-2 pb-4 space-y-2">
          {navItems.map(({ name, to, icon: Icon }, index) => {
            const isActive = activeRoute === to;
            return (
              <button
                key={to}
                onClick={() => handleNavClick(to)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium
                  transition-all duration-300 group relative overflow-hidden
                  ${isActive
                    ? 'bg-linear-to-r from-teal-600 to-emerald-600 text-white shadow-lg'
                    : 'text-gray-700 hover:bg-linear-to-r hover:from-teal-50 hover:to-emerald-50'
                  }
                `}
                style={{
                  transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                  transform: isOpen ? 'translateX(0)' : 'translateX(-20px)',
                }}
              >
                {/* Shine effect on hover */}
                <div className="absolute inset-0 w-1/2 h-full bg-linear-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-all duration-700"></div>

                <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="text-base">{name}</span>

                {/* Active indicator */}
                {isActive && (
                  <div className="ml-auto flex items-center gap-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                )}

                {/* Arrow indicator on hover */}
                {!isActive && (
                  <div className="ml-auto opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-1 transition-all duration-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;