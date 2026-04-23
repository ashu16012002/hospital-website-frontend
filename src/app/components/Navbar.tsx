import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown, Settings, Moon, Sun, Type, LogIn, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useSettings } from "../contexts/SettingsContext";
import { useAuth } from "../contexts/AuthContext";
import logo from "@/assets/logo.png";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showPortals, setShowPortals] = useState(false);
  const location = useLocation();
  const { theme, textSize, toggleTheme, setTextSize } = useSettings();
  const { token, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close settings/portals when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowSettings(false);
      setShowPortals(false);
    };

    if (showSettings || showPortals) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showSettings, showPortals]);

  const navGroups = [
    {
      title: "About",
      links: [
        { name: "About Us", path: "/about" },
        { name: "Investor Relations", path: "/investor-relations" },
      ],
    },
    {
      title: "Services",
      links: [
        { name: "Specialities", path: "/specialities" },
        { name: "Our Doctors", path: "/doctors" },
        { name: "Health Packages", path: "/health-packages" },
      ],
    },
    {
      title: "Locations",
      links: [
        { name: "Our Branches", path: "/locations" },
        { name: "Contact Us", path: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { name: "Blogs", path: "/blogs" },
        { name: "Events", path: "/events" },
      ],
    },
  ];

  const textSizeOptions = [
    { value: 'small' as const, label: 'Small', size: '14px' },
    { value: 'default' as const, label: 'Default', size: '16px' },
    { value: 'large' as const, label: 'Large', size: '18px' },
    { value: 'xlarge' as const, label: 'Extra Large', size: '20px' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white dark:bg-gray-900 shadow-lg" : "bg-white/98 dark:bg-gray-900/98 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img src={logo} alt="Shanti Hospital Logo" className="w-12 h-12 object-contain" />
            <div>
              <div className="text-lg font-bold text-gray-900 dark:text-white uppercase tracking-tight">Shanti</div>
              <div className="text-xs text-green-600 dark:text-green-400 font-medium uppercase tracking-widest">Multispeciality</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === "/"
                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30"
                  : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              Home
            </Link>
            {navGroups.map((group) => (
              <div
                key={group.title}
                className="relative"
                onMouseEnter={() => setActiveDropdown(group.title)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={`flex items-center space-x-1 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeDropdown === group.title || group.links.some(link => link.path === location.pathname)
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30"
                      : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                >
                  <span>{group.title}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === group.title ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === group.title && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 overflow-hidden"
                    >
                      {group.links.map((link) => (
                        <Link
                          key={link.path}
                          to={link.path}
                          className={`block px-4 py-2.5 text-sm transition-colors ${
                            location.pathname === link.path
                              ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 font-medium"
                              : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                          }`}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

            {/* Settings & Auth */}
            <div className="flex items-center space-x-2">
              {token ? (
                <div className="flex items-center space-x-2">
                  <Link 
                    to="/dashboard"
                    className="hidden sm:flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-all"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2.5 text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Logout"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowPortals(!showPortals);
                      setShowSettings(false);
                    }}
                    className="flex items-center space-x-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all transform active:scale-95"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Portals</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showPortals ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {showPortals && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setShowPortals(false)}
                        className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 p-2 overflow-hidden"
                      >
                        <div className="p-2">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-2">Patient Portal</p>
                          <Link to="/login?role=patient" className="flex items-center space-x-3 p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg text-sm transition-colors group">
                            <LogIn className="w-4 h-4 text-blue-600" />
                            <span className="font-medium text-gray-700 dark:text-gray-200">Patient Login</span>
                          </Link>
                          <Link to="/signup" className="flex items-center space-x-3 p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg text-sm transition-colors group mt-1">
                            <Plus className="w-4 h-4 text-green-600" />
                            <span className="font-medium text-gray-700 dark:text-gray-200">Join Now (Create Account)</span>
                          </Link>

                          <div className="h-px bg-gray-100 dark:bg-gray-700 my-2" />
                          
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-2">Staff Portal</p>
                          <Link to="/login?role=admin" className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg text-sm transition-colors group">
                            <Settings className="w-4 h-4 text-gray-600" />
                            <span className="font-medium text-gray-700 dark:text-gray-200">Admin Login</span>
                          </Link>
                          <Link to="/login?role=doctor" className="flex items-center space-x-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg text-sm transition-colors group mt-1">
                            <LogIn className="w-4 h-4 text-purple-600" />
                            <span className="font-medium text-gray-700 dark:text-gray-200">Doctor Desk</span>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
              
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSettings(!showSettings);
                  }}
                  className="p-2.5 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  aria-label="Settings"
                >
                  <Settings className="w-5 h-5" />
                </button>

              {/* Settings Dropdown */}
              <AnimatePresence>
                {showSettings && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 p-4 overflow-hidden"
                  >
                    {/* Theme Toggle */}
                    <div className="mb-4">
                      <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Theme
                      </div>
                      <button
                        onClick={toggleTheme}
                        className="w-full flex items-center justify-between px-3 py-2.5 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors"
                      >
                        <div className="flex items-center space-x-2">
                          {theme === 'light' ? (
                            <Sun className="w-4 h-4 text-yellow-500" />
                          ) : (
                            <Moon className="w-4 h-4 text-blue-400" />
                          )}
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
                          </span>
                        </div>
                        <div className={`w-10 h-5 rounded-full transition-colors ${theme === 'dark' ? 'bg-blue-600' : 'bg-gray-300'}`}>
                          <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${theme === 'dark' ? 'translate-x-5' : 'translate-x-0.5'} mt-0.5`} />
                        </div>
                      </button>
                    </div>

                    {/* Text Size */}
                    <div>
                      <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                        Text Size
                      </div>
                      <div className="space-y-1.5">
                        {textSizeOptions.map((option) => (
                          <button
                            key={option.value}
                            onClick={() => setTextSize(option.value)}
                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                              textSize === option.value
                                ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                                : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                            }`}
                          >
                            <div className="flex items-center space-x-2">
                              <Type className="w-4 h-4" />
                              <span className="text-sm font-medium">{option.label}</span>
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{option.size}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-lg overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-2.5 px-3 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === "/"
                    ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                Home
              </Link>
              {navGroups.map((group) => (
                <div key={group.title} className="space-y-1">
                  <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-3 py-2">
                    {group.title}
                  </div>
                  {group.links.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block py-2.5 px-3 text-sm font-medium rounded-lg transition-colors ${
                        location.pathname === link.path
                          ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30"
                          : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}