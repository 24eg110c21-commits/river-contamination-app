import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, Play, Bell, Settings, Database, Shield } from 'lucide-react'

const Admin = () => {
  const [file, setFile] = useState(null)

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 hex-pattern opacity-20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-aqua-400" />
            <h2 className="text-5xl font-display font-bold text-white">
              Admin <span className="text-aqua-400">Panel</span>
            </h2>
          </div>
          <p className="text-xl text-gray-400 font-body">
            Manage sensors, train models, and configure alerts
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Data Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl border border-aqua-500/20"
          >
            <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
              <Upload className="w-6 h-6 text-aqua-400" />
              Upload Sensor Data
            </h3>
            
            <div className="border-2 border-dashed border-aqua-500/30 rounded-xl p-12 text-center hover:border-aqua-500/60 transition-colors cursor-pointer">
              <Upload className="w-12 h-12 text-aqua-400 mx-auto mb-4" />
              <p className="text-gray-300 font-body mb-2">
                Drop CSV file here or click to browse
              </p>
              <p className="text-sm text-gray-500 font-body">
                Supported format: CSV with timestamp, pH, turbidity, DO, etc.
              </p>
              <input type="file" accept=".csv" className="hidden" />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-aqua-500 to-teal-500 text-white font-body font-bold rounded-lg shadow-glow-aqua"
            >
              Upload & Process
            </motion.button>
          </motion.div>

          {/* ML Model Training */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl border border-aqua-500/20"
          >
            <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
              <Database className="w-6 h-6 text-aqua-400" />
              Train ML Model
            </h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="text-sm text-gray-400 font-body mb-2 block">Model Type</label>
                <select className="w-full px-4 py-3 glass border border-aqua-500/30 rounded-lg text-white font-body focus:border-aqua-500 focus:outline-none">
                  <option>LSTM (Time Series)</option>
                  <option>Random Forest</option>
                  <option>XGBoost</option>
                  <option>Hybrid Model</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 font-body mb-2 block">Training Epochs</label>
                <input type="number" defaultValue={100} className="w-full px-4 py-3 glass border border-aqua-500/30 rounded-lg text-white font-mono focus:border-aqua-500 focus:outline-none" />
              </div>

              <div>
                <label className="text-sm text-gray-400 font-body mb-2 block">Batch Size</label>
                <input type="number" defaultValue={32} className="w-full px-4 py-3 glass border border-aqua-500/30 rounded-lg text-white font-mono focus:border-aqua-500 focus:outline-none" />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-3 bg-gradient-to-r from-neon-green-400 to-teal-500 text-river-darker font-body font-bold rounded-lg shadow-glow-green flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Start Training
            </motion.button>
          </motion.div>
        </div>

        {/* Alert System */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass p-8 rounded-2xl border border-aqua-500/20"
        >
          <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
            <Bell className="w-6 h-6 text-aqua-400" />
            Alert Configuration
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['pH Level', 'Turbidity', 'Heavy Metals'].map((param, index) => (
              <div key={param} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-xl border border-gray-700">
                <h4 className="text-lg font-display font-semibold text-white mb-4">{param}</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-400 font-body">Critical Threshold</label>
                    <input type="number" className="w-full px-3 py-2 glass border border-aqua-500/30 rounded-lg text-white font-mono text-sm mt-1" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 font-body">Warning Threshold</label>
                    <input type="number" className="w-full px-3 py-2 glass border border-yellow-500/30 rounded-lg text-white font-mono text-sm mt-1" />
                  </div>
                  <label className="flex items-center gap-2 text-sm text-gray-300 font-body cursor-pointer">
                    <input type="checkbox" className="w-4 h-4" defaultChecked />
                    Email Notifications
                  </label>
                </div>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 px-6 py-3 bg-aqua-500/20 border border-aqua-500 text-aqua-400 font-body font-semibold rounded-lg hover:bg-aqua-500/30 transition-colors"
          >
            <Settings className="w-5 h-5 inline mr-2" />
            Save Configuration
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default Admin
