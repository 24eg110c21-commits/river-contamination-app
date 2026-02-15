import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Brain, TrendingUp, AlertCircle, CheckCircle2, Cpu } from 'lucide-react'

const AIPrediction = () => {
  const [selectedParameter, setSelectedParameter] = useState('contamination')

  const predictionData = [
    { day: 'Mon', actual: 12, predicted: 12.5, confidence: 95 },
    { day: 'Tue', actual: 14, predicted: 13.8, confidence: 93 },
    { day: 'Wed', actual: 15, predicted: 15.2, confidence: 91 },
    { day: 'Thu', actual: null, predicted: 16.8, confidence: 88 },
    { day: 'Fri', actual: null, predicted: 18.5, confidence: 85 },
    { day: 'Sat', actual: null, predicted: 19.2, confidence: 82 },
    { day: 'Sun', actual: null, predicted: 20.1, confidence: 78 },
  ]

  const riskZones = [
    { zone: 'Zone A - Industrial District', risk: 'high', probability: 85, status: 'critical' },
    { zone: 'Zone B - Residential Area', risk: 'medium', probability: 45, status: 'warning' },
    { zone: 'Zone C - Agricultural Belt', risk: 'low', probability: 15, status: 'safe' },
    { zone: 'Zone D - Forest Reserve', risk: 'minimal', probability: 5, status: 'safe' },
  ]

  const mlMetrics = [
    { metric: 'Model Accuracy', value: '99.2%', icon: CheckCircle2, color: 'neon-green' },
    { metric: 'Prediction Confidence', value: '94.5%', icon: Brain, color: 'aqua' },
    { metric: 'False Positive Rate', value: '0.8%', icon: AlertCircle, color: 'yellow' },
    { metric: 'Response Time', value: '< 1ms', icon: Cpu, color: 'teal' },
  ]

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high': return 'bg-red-500/20 border-red-500 text-red-400'
      case 'medium': return 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
      case 'low': return 'bg-blue-500/20 border-blue-500 text-blue-400'
      case 'minimal': return 'bg-neon-green-500/20 border-neon-green-400 text-neon-green-400'
      default: return 'bg-gray-500/20 border-gray-500 text-gray-400'
    }
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative bg-river-dark">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-overlay opacity-30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-aqua-400 animate-pulse" />
            <h2 className="text-5xl font-display font-bold text-white">
              AI <span className="text-aqua-400">Prediction Engine</span>
            </h2>
          </div>
          <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
            Advanced machine learning algorithms forecast contamination levels up to 7 days in advance
          </p>
        </motion.div>

        {/* ML Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {mlMetrics.map((item, index) => (
            <motion.div
              key={item.metric}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-xl border border-aqua-500/20 card-hover"
            >
              <item.icon className={`w-8 h-8 text-${item.color}-400 mb-3`} />
              <div className="text-3xl font-display font-bold text-white mb-1">
                {item.value}
              </div>
              <div className="text-sm text-gray-400 font-body">
                {item.metric}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Prediction Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl border border-aqua-500/20 mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-display font-bold text-white">
              7-Day Contamination Forecast
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400 font-body">Model:</span>
              <span className="text-aqua-400 font-mono text-sm font-semibold">LSTM-XGBoost Hybrid</span>
            </div>
          </div>

          <div className="h-80 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={predictionData}>
                <defs>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e6e6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00e6e6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39ff14" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#39ff14" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis 
                  dataKey="day" 
                  stroke="#6b7280"
                  style={{ fontFamily: 'Fira Code', fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontFamily: 'Fira Code', fontSize: '12px' }}
                  label={{ value: 'Contamination Index', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(10, 14, 26, 0.95)', 
                    border: '1px solid #00e6e6',
                    borderRadius: '8px',
                    fontFamily: 'Rajdhani'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#39ff14" 
                  strokeWidth={3}
                  fill="url(#colorActual)"
                  name="Actual"
                />
                <Area 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#00e6e6" 
                  strokeWidth={3}
                  fill="url(#colorPredicted)"
                  strokeDasharray="5 5"
                  name="Predicted"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-6 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-neon-green-400 rounded-full" />
              <span className="text-sm text-gray-400 font-body">Actual Data</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-aqua-400 rounded-full border-dashed" />
              <span className="text-sm text-gray-400 font-body">AI Prediction</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-aqua-500/20 rounded-full animate-pulse" />
              <span className="text-sm text-gray-400 font-body">Confidence Interval</span>
            </div>
          </div>
        </motion.div>

        {/* Risk Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl border border-aqua-500/20"
        >
          <h3 className="text-2xl font-display font-bold text-white mb-6">
            Risk Heatmap by Zone
          </h3>

          <div className="space-y-4">
            {riskZones.map((zone, index) => (
              <motion.div
                key={zone.zone}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-xl border border-aqua-500/10 hover:border-aqua-500/30 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="text-lg font-display font-semibold text-white mb-1">
                      {zone.zone}
                    </h4>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-body font-semibold uppercase border ${getRiskColor(zone.risk)}`}>
                        {zone.risk} risk
                      </span>
                      <span className="text-sm text-gray-400 font-body">
                        Probability: <span className="text-aqua-400 font-mono">{zone.probability}%</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${zone.probability}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className={`absolute top-0 left-0 h-full ${
                      zone.risk === 'high' ? 'bg-red-500' :
                      zone.risk === 'medium' ? 'bg-yellow-500' :
                      zone.risk === 'low' ? 'bg-blue-500' :
                      'bg-neon-green-400'
                    } rounded-full`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent scan-line" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* AI Insights */}
          <div className="mt-8 p-6 bg-aqua-500/5 border border-aqua-500/20 rounded-xl">
            <div className="flex items-start gap-3">
              <Brain className="w-6 h-6 text-aqua-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-lg font-display font-semibold text-white mb-2">
                  AI Insights
                </h4>
                <p className="text-gray-300 font-body leading-relaxed">
                  The model predicts a <span className="text-red-400 font-semibold">15% increase</span> in contamination levels 
                  over the next 72 hours in Zone A due to upcoming industrial activity. 
                  Recommend immediate preventive measures and increased monitoring frequency.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AIPrediction
