import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Activity, Zap, Shield } from 'lucide-react'

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 grid-overlay" />
      
      {/* Animated particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-aqua-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>

      {/* Flowing water effect */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e6e6" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#00ced1" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#39ff14" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z"
            fill="url(#wave-gradient)"
            animate={{
              d: [
                "M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z",
                "M0,100 Q250,150 500,100 T1000,100 L1000,200 L0,200 Z",
                "M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z",
              ],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-aqua-500/30"
          >
            <Zap className="w-4 h-4 text-neon-green-400 animate-pulse" />
            <span className="text-sm font-body text-aqua-400">
              AI-Powered Environmental Intelligence
            </span>
          </motion.div>

          {/* Main Headline */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-8xl font-display font-black text-white mb-6"
            >
              <span className="text-glow">River Contamination</span>
              <br />
              <span className="bg-gradient-to-r from-aqua-400 via-teal-400 to-neon-green-400 bg-clip-text text-transparent">
                Needs Monitoring
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 font-body max-w-3xl mx-auto leading-relaxed"
            >
              Real-time water quality monitoring powered by advanced AI algorithms.
              Predict contamination, prevent disasters, protect aquatic ecosystems.
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-gradient-to-r from-aqua-500 to-teal-500 text-white font-body font-bold text-lg rounded-lg shadow-glow-aqua hover:shadow-glow-green transition-all flex items-center gap-2"
            >
              View Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass border border-aqua-500/50 text-aqua-400 font-body font-bold text-lg rounded-lg hover:bg-aqua-500/10 transition-all"
            >
              Explore Research
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
          >
            {[
              { icon: Activity, label: 'Rivers Monitored', value: '150+', color: 'aqua' },
              { icon: Shield, label: 'Alerts Prevented', value: '5,000+', color: 'neon-green' },
              { icon: Zap, label: 'AI Accuracy', value: '99.2%', color: 'teal' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="glass p-6 rounded-xl border border-aqua-500/20 card-hover"
              >
                <stat.icon className={`w-8 h-8 text-${stat.color}-400 mx-auto mb-3`} />
                <div className={`text-4xl font-display font-bold text-${stat.color}-400 mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-400 font-body text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-aqua-400 rounded-full flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-aqua-400 rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Hero
