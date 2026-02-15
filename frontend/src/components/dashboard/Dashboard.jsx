import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Droplet, Thermometer, Activity, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react'

const Dashboard = () => {
  const [sensorData, setSensorData] = useState({
    ph: { value: 7.2, status: 'safe', trend: 'up' },
    turbidity: { value: 12.5, status: 'warning', trend: 'down' },
    dissolvedOxygen: { value: 8.3, status: 'safe', trend: 'up' },
    heavyMetals: { value: 0.05, status: 'safe', trend: 'stable' },
    temperature: { value: 22.4, status: 'safe', trend: 'up' },
    conductivity: { value: 450, status: 'warning', trend: 'up' },
  })

  const [chartData, setChartData] = useState([
    { time: '00:00', ph: 7.1, turbidity: 15, dissolvedOxygen: 8.1 },
    { time: '04:00', ph: 7.0, turbidity: 14, dissolvedOxygen: 8.2 },
    { time: '08:00', ph: 7.2, turbidity: 13, dissolvedOxygen: 8.4 },
    { time: '12:00', ph: 7.3, turbidity: 12, dissolvedOxygen: 8.3 },
    { time: '16:00', ph: 7.2, turbidity: 11, dissolvedOxygen: 8.5 },
    { time: '20:00', ph: 7.1, turbidity: 12, dissolvedOxygen: 8.3 },
  ])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prev => ({
        ...prev,
        ph: { 
          value: (Math.random() * 2 + 6.5).toFixed(1), 
          status: Math.random() > 0.3 ? 'safe' : 'warning',
          trend: Math.random() > 0.5 ? 'up' : 'down'
        },
        turbidity: { 
          value: (Math.random() * 10 + 8).toFixed(1), 
          status: Math.random() > 0.4 ? 'safe' : 'warning',
          trend: Math.random() > 0.5 ? 'up' : 'down'
        },
        dissolvedOxygen: { 
          value: (Math.random() * 2 + 7.5).toFixed(1), 
          status: 'safe',
          trend: 'up'
        },
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'safe': return 'text-neon-green-400 border-neon-green-400 shadow-glow-green'
      case 'warning': return 'text-yellow-400 border-yellow-400 shadow-[0_0_20px_rgba(234,179,8,0.5)]'
      case 'critical': return 'text-red-400 border-red-400 pulse-critical'
      default: return 'text-gray-400 border-gray-400'
    }
  }

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-aqua-400" />
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-400" />
    return <Activity className="w-4 h-4 text-gray-400" />
  }

  const sensorCards = [
    { 
      id: 'ph', 
      icon: Droplet, 
      label: 'pH Level', 
      unit: 'pH',
      description: 'Acidity/Alkalinity',
      normalRange: '6.5-8.5'
    },
    { 
      id: 'turbidity', 
      icon: AlertTriangle, 
      label: 'Turbidity', 
      unit: 'NTU',
      description: 'Water Clarity',
      normalRange: '< 5 NTU'
    },
    { 
      id: 'dissolvedOxygen', 
      icon: Activity, 
      label: 'Dissolved Oxygen', 
      unit: 'mg/L',
      description: 'Oxygen Content',
      normalRange: '> 6 mg/L'
    },
    { 
      id: 'heavyMetals', 
      icon: AlertTriangle, 
      label: 'Heavy Metals', 
      unit: 'ppm',
      description: 'Metal Contamination',
      normalRange: '< 0.1 ppm'
    },
    { 
      id: 'temperature', 
      icon: Thermometer, 
      label: 'Temperature', 
      unit: '°C',
      description: 'Water Temperature',
      normalRange: '15-25°C'
    },
    { 
      id: 'conductivity', 
      icon: Activity, 
      label: 'Conductivity', 
      unit: 'µS/cm',
      description: 'Ionic Content',
      normalRange: '< 500 µS/cm'
    },
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 hex-pattern opacity-20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold text-white mb-4">
            Live Monitoring <span className="text-aqua-400">Dashboard</span>
          </h2>
          <p className="text-xl text-gray-400 font-body">
            Real-time water quality parameters updated every 5 seconds
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-3 h-3 bg-neon-green-400 rounded-full shadow-glow-green"
            />
            <span className="text-sm text-gray-400 font-mono">LIVE</span>
          </div>
        </motion.div>

        {/* Sensor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sensorCards.map((card, index) => {
            const data = sensorData[card.id]
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`glass p-6 rounded-2xl border-2 ${getStatusColor(data.status)} card-hover scan-line`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-aqua-500/20 rounded-lg">
                      <card.icon className="w-6 h-6 text-aqua-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-semibold text-white">
                        {card.label}
                      </h3>
                      <p className="text-xs text-gray-400 font-body">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  {getTrendIcon(data.trend)}
                </div>

                <div className="mb-4">
                  <div className="flex items-baseline gap-2">
                    <motion.span
                      key={data.value}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      className="text-4xl font-display font-bold text-white"
                    >
                      {data.value}
                    </motion.span>
                    <span className="text-lg text-gray-400 font-mono">
                      {card.unit}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-gray-500 font-body">
                    Normal: {card.normalRange}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className={`text-sm font-body font-semibold uppercase ${getStatusColor(data.status)}`}>
                    {data.status}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: Math.random() * 20 + 10 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="w-1 bg-aqua-400 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Real-time Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl border border-aqua-500/20"
        >
          <h3 className="text-2xl font-display font-bold text-white mb-6">
            24-Hour Trend Analysis
          </h3>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <defs>
                  <linearGradient id="colorPh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e6e6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00e6e6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTurbidity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39ff14" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#39ff14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280" 
                  style={{ fontFamily: 'Fira Code', fontSize: '12px' }}
                />
                <YAxis 
                  stroke="#6b7280"
                  style={{ fontFamily: 'Fira Code', fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(10, 14, 26, 0.9)', 
                    border: '1px solid #00e6e6',
                    borderRadius: '8px',
                    fontFamily: 'Rajdhani'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="ph" 
                  stroke="#00e6e6" 
                  strokeWidth={3}
                  dot={{ fill: '#00e6e6', r: 5 }}
                  activeDot={{ r: 8 }}
                  name="pH Level"
                />
                <Line 
                  type="monotone" 
                  dataKey="turbidity" 
                  stroke="#39ff14" 
                  strokeWidth={3}
                  dot={{ fill: '#39ff14', r: 5 }}
                  activeDot={{ r: 8 }}
                  name="Turbidity"
                />
                <Line 
                  type="monotone" 
                  dataKey="dissolvedOxygen" 
                  stroke="#00ced1" 
                  strokeWidth={3}
                  dot={{ fill: '#00ced1', r: 5 }}
                  activeDot={{ r: 8 }}
                  name="Dissolved Oxygen"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-6 mt-6 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-aqua-400 rounded-full" />
              <span className="text-sm text-gray-400 font-body">pH Level</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-neon-green-400 rounded-full" />
              <span className="text-sm text-gray-400 font-body">Turbidity (NTU)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-teal-400 rounded-full" />
              <span className="text-sm text-gray-400 font-body">Dissolved Oxygen (mg/L)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
