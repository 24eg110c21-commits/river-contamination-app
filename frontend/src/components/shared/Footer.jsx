import React from 'react'
import { motion } from 'framer-motion'
import { Droplets, Mail, Github, Linkedin, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="relative bg-river-darker border-t border-aqua-500/20 py-12">
      <div className="absolute inset-0 hex-pattern opacity-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Droplets className="w-8 h-8 text-aqua-400" />
              <h3 className="text-xl font-display font-bold text-white">RCNMT</h3>
            </div>
            <p className="text-sm text-gray-400 font-body leading-relaxed">
              Advanced AI-powered river contamination monitoring and treatment solutions for a cleaner future.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2">
              {['Dashboard', 'AI Prediction', 'Map', 'Treatment'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-gray-400 hover:text-aqua-400 font-body transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2">
              {['Research', 'Documentation', 'API', 'Support'].map(link => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 hover:text-aqua-400 font-body transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-display font-semibold text-white mb-4">Connect</h4>
            <div className="flex gap-4">
              {[
                { icon: Mail, link: 'mailto:contact@rcnmt.com' },
                { icon: Github, link: '#' },
                { icon: Linkedin, link: '#' },
                { icon: Twitter, link: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.link}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 glass rounded-lg border border-aqua-500/20 hover:border-aqua-500/50 transition-colors"
                >
                  <social.icon className="w-5 h-5 text-gray-400 hover:text-aqua-400" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-aqua-500/10 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-500 font-body">
            © 2024 RCNMT. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-gray-500 hover:text-aqua-400 font-body transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-aqua-400 font-body transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
