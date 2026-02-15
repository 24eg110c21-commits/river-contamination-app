import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Droplets, Menu, X } from 'lucide-react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'AI Prediction', href: '#ai-prediction' },
    { name: 'Map', href: '#map' },
    { name: 'Treatment', href: '#treatment' },
    { name: 'Research', href: '#research' },
    { name: 'Admin', href: '#admin' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="#hero"
            className="flex items-center space-x-3 group"
            whileHover={{ scale: 1.05 }}
          >
            <div className="relative">
              <Droplets className="w-10 h-10 text-aqua-400 group-hover:text-neon-green-400 transition-colors" />
              <motion.div
                className="absolute inset-0 bg-aqua-400 opacity-20 blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-white group-hover:text-aqua-400 transition-colors">
                RCNMT
              </h1>
              <p className="text-xs text-gray-400 font-body">
                River Monitoring System
              </p>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="px-4 py-2 rounded-lg text-gray-300 hover:text-aqua-400 font-body font-medium transition-colors relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-aqua-400 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-4 px-6 py-2 bg-gradient-to-r from-aqua-500 to-teal-500 text-white font-body font-semibold rounded-lg shadow-glow-aqua hover:shadow-glow-green transition-all"
            >
              Sign In
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass border-t border-aqua-500/20"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-4 py-3 rounded-lg text-gray-300 hover:text-aqua-400 hover:bg-aqua-500/10 font-body transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <button className="w-full px-6 py-3 bg-gradient-to-r from-aqua-500 to-teal-500 text-white font-body font-semibold rounded-lg">
              Sign In
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default Navbar
