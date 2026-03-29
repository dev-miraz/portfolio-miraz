import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";
import profileImage from "../assets/Semi formal Photos.jpg";

const Navbar = () => {
  const [theme, setTheme] = useState(() => {
    return typeof window !== "undefined" ? localStorage.getItem("theme") || "light" : "light";
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.querySelector("html").setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-lg dark:shadow-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img 
              src={profileImage} 
              alt="Miraz Hossain" 
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-500 shadow-lg"
            />
            <div className="hidden sm:block">
              <p className="font-bold text-gray-900 dark:text-white">Miraz Hossain</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Support Specialist</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ color: "rgb(59, 130, 246)" }}
                  className="text-gray-700 dark:text-gray-300 font-medium hover:text-blue-600 transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
              {theme === "light" ? (
                <FiMoon size={20} className="text-gray-700" />
              ) : (
                <FiSun size={20} className="text-yellow-400" />
              )}
            </motion.button>

            {/* CTA Button */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 20px rgba(59, 130, 246, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              Get in Touch
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? (
              <FiX size={24} className="text-gray-900 dark:text-white" />
            ) : (
              <FiMenu size={24} className="text-gray-900 dark:text-white" />
            )}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden md:hidden mt-4 border-t border-gray-200 dark:border-slate-700 pt-4"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                whileHover={{ x: 8 }}
                className="text-gray-700 dark:text-gray-300 font-medium hover:text-blue-600 transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setIsOpen(false)}
              whileHover={{ scale: 1.02 }}
              className="px-6 py-2.5 bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-lg font-semibold text-center mt-2"
            >
              Get in Touch
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;