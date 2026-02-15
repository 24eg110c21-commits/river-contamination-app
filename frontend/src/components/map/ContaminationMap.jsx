import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import { MapPin, Droplet, AlertTriangle, Info } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

const ContaminationMap = () => {
  const [selectedZone, setSelectedZone] = useState(null)

  // Contamination zones data
  const zones = [
    { 
      id: 1, 
      name: 'Industrial District Alpha',
      position: [40.7128, -74.0060],
      severity: 'critical',
      contamination: 85,
      pollutants: ['Heavy Metals', 'Industrial Waste', 'Chemical Runoff'],
      treatment: 'Activated Carbon Filtration + Chemical Neutralization',
      color: '#ef4444'
    },
    { 
      id: 2, 
      name: 'Residential Area Beta',
      position: [40.7580, -73.9855],
      severity: 'warning',
      contamination: 45,
      pollutants: ['Organic Matter', 'Nitrogen Compounds'],
      treatment: 'Bioremediation + UV Disinfection',
      color: '#eab308'
    },
    { 
      id: 3, 
      name: 'Agricultural Belt Gamma',
      position: [40.6782, -73.9442],
      severity: 'safe',
      contamination: 15,
      pollutants: ['Minimal Sediment'],
      treatment: 'Basic Filtration',
      color: '#39ff14'
    },
    { 
      id: 4, 
      name: 'Forest Reserve Delta',
      position: [40.7489, -73.9680],
      severity: 'safe',
      contamination: 5,
      pollutants: ['None Detected'],
      treatment: 'No Treatment Required',
      color: '#00e6e6'
    },
  ]

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/20 border-red-500 text-red-400'
      case 'warning':
        return 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
      case 'safe':
        return 'bg-neon-green-500/20 border-neon-green-400 text-neon-green-400'
      default:
        return 'bg-gray-500/20 border-gray-500 text-gray-400'
    }
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 gradient-bg opacity-50" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold text-white mb-4">
            Interactive <span className="text-aqua-400">Contamination Map</span>
          </h2>
          <p className="text-xl text-gray-400 font-body">
            Real-time pollution monitoring across river zones
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 glass p-4 rounded-2xl border border-aqua-500/20 h-[600px]"
          >
            <MapContainer
              center={[40.7128, -74.0060]}
              zoom={12}
              style={{ height: '100%', width: '100%', borderRadius: '12px' }}
              className="z-0"
            >
              <TileLayer
                attribution='&copy; OpenStreetMap contributors'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              
              {zones.map(zone => (
                <React.Fragment key={zone.id}>
                  <Circle
                    center={zone.position}
                    radius={1000}
                    pathOptions={{
                      color: zone.color,
                      fillColor: zone.color,
                      fillOpacity: 0.3,
                      weight: 2
                    }}
                  />
                  <Marker 
                    position={zone.position}
                    eventHandlers={{
                      click: () => setSelectedZone(zone)
                    }}
                  >
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-display font-bold text-sm mb-1">
                          {zone.name}
                        </h3>
                        <p className="text-xs text-gray-600">
                          Contamination: {zone.contamination}%
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                </React.Fragment>
              ))}
            </MapContainer>
          </motion.div>

          {/* Zone Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="glass p-6 rounded-2xl border border-aqua-500/20">
              <h3 className="text-xl font-display font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-aqua-400" />
                Monitoring Zones
              </h3>
              
              <div className="space-y-3">
                {zones.map((zone, index) => (
                  <motion.div
                    key={zone.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedZone(zone)}
                    className={`p-4 rounded-xl cursor-pointer transition-all ${
                      selectedZone?.id === zone.id 
                        ? 'bg-aqua-500/20 border-2 border-aqua-500' 
                        : 'bg-gray-800/30 border border-gray-700 hover:border-aqua-500/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-body font-semibold text-white text-sm">
                        {zone.name}
                      </span>
                      <Droplet 
                        className="w-4 h-4" 
                        style={{ color: zone.color }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded text-xs font-body font-semibold uppercase border ${getSeverityStyle(zone.severity)}`}>
                        {zone.severity}
                      </span>
                      <span className="text-xs text-gray-400 font-mono">
                        {zone.contamination}%
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Selected Zone Details */}
            {selectedZone && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-6 rounded-2xl border border-aqua-500/20"
              >
                <h3 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-aqua-400" />
                  Zone Details
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-400 font-body mb-1">Location</p>
                    <p className="text-white font-body font-semibold">{selectedZone.name}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400 font-body mb-1">Contamination Level</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedZone.contamination}%` }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: selectedZone.color }}
                        />
                      </div>
                      <span className="text-white font-mono text-sm font-bold">
                        {selectedZone.contamination}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400 font-body mb-2">Detected Pollutants</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedZone.pollutants.map((pollutant, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 bg-red-500/20 border border-red-500/50 text-red-400 text-xs font-body rounded-full"
                        >
                          {pollutant}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400 font-body mb-2">Recommended Treatment</p>
                    <p className="text-white font-body text-sm leading-relaxed">
                      {selectedZone.treatment}
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-3 bg-gradient-to-r from-aqua-500 to-teal-500 text-white font-body font-semibold rounded-lg shadow-glow-aqua hover:shadow-glow-green transition-all"
                  >
                    View Treatment Plan
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Map Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass p-6 rounded-2xl border border-aqua-500/20"
        >
          <h3 className="text-lg font-display font-bold text-white mb-4">
            Contamination Severity Legend
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-red-500 rounded-full shadow-glow-aqua" />
              <span className="text-sm text-gray-300 font-body">Critical (70-100%)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-yellow-500 rounded-full" />
              <span className="text-sm text-gray-300 font-body">Warning (30-70%)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-neon-green-400 rounded-full shadow-glow-green" />
              <span className="text-sm text-gray-300 font-body">Safe (10-30%)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-aqua-400 rounded-full shadow-glow-aqua" />
              <span className="text-sm text-gray-300 font-body">Minimal (0-10%)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ContaminationMap
