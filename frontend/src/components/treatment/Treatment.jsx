import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Beaker, Filter, Zap, DollarSign, Clock, CheckCircle2, AlertCircle } from 'lucide-react'

const Treatment = () => {
  const [selectedTreatment, setSelectedTreatment] = useState(null)

  const treatments = [
    {
      id: 1,
      name: 'Activated Carbon Filtration',
      icon: Filter,
      effectiveness: 95,
      cost: '$$$',
      duration: '24-48 hours',
      bestFor: 'Heavy Metals, Organic Compounds',
      process: 'Adsorption through porous carbon material',
      pros: ['Highly effective', 'Removes wide range of contaminants', 'Long-lasting'],
      cons: ['Higher cost', 'Requires regular replacement', 'Pre-filtration needed'],
      color: 'aqua'
    },
    {
      id: 2,
      name: 'Bioremediation',
      icon: Beaker,
      effectiveness: 85,
      cost: '$$',
      duration: '3-7 days',
      bestFor: 'Organic Pollutants, Nitrogen Compounds',
      process: 'Microorganisms break down contaminants',
      pros: ['Eco-friendly', 'Cost-effective', 'Sustainable solution'],
      cons: ['Slower process', 'Weather dependent', 'Requires monitoring'],
      color: 'neon-green'
    },
    {
      id: 3,
      name: 'Chemical Neutralization',
      icon: Zap,
      effectiveness: 90,
      cost: '$$$',
      duration: '12-24 hours',
      bestFor: 'pH Imbalance, Acidic/Alkaline Waste',
      process: 'Chemical reactions neutralize pollutants',
      pros: ['Fast acting', 'Precise control', 'Effective for extreme pH'],
      cons: ['Chemical handling required', 'Potential byproducts', 'Expertise needed'],
      color: 'yellow'
    },
    {
      id: 4,
      name: 'UV Disinfection',
      icon: Zap,
      effectiveness: 99,
      cost: '$$',
      duration: '1-2 hours',
      bestFor: 'Pathogens, Bacteria, Viruses',
      process: 'UV light destroys microorganism DNA',
      pros: ['No chemicals', 'Instant results', 'No byproducts'],
      cons: ['No residual protection', 'Turbidity affects efficiency', 'Energy intensive'],
      color: 'purple'
    },
  ]

  const costEstimator = {
    'Activated Carbon': { setup: 15000, monthly: 2000, unit: '1000 gallons' },
    'Bioremediation': { setup: 8000, monthly: 800, unit: '1000 gallons' },
    'Chemical Neutralization': { setup: 12000, monthly: 1500, unit: '1000 gallons' },
    'UV Disinfection': { setup: 10000, monthly: 1200, unit: '1000 gallons' },
  }

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative bg-river-darker">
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
            Treatment <span className="text-aqua-400">Recommendation Engine</span>
          </h2>
          <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
            AI-powered suggestions for optimal water treatment solutions
          </p>
        </motion.div>

        {/* Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {treatments.map((treatment, index) => (
            <motion.div
              key={treatment.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedTreatment(treatment)}
              className={`glass p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                selectedTreatment?.id === treatment.id
                  ? 'border-aqua-500 shadow-glow-aqua'
                  : 'border-aqua-500/20 hover:border-aqua-500/50'
              } card-hover`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-aqua-500/20 rounded-lg">
                    <treatment.icon className="w-6 h-6 text-aqua-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-white">
                      {treatment.name}
                    </h3>
                    <p className="text-sm text-gray-400 font-body mt-1">
                      {treatment.bestFor}
                    </p>
                  </div>
                </div>
              </div>

              {/* Effectiveness Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400 font-body">Effectiveness</span>
                  <span className="text-aqua-400 font-mono font-bold">{treatment.effectiveness}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${treatment.effectiveness}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className="h-full bg-gradient-to-r from-aqua-500 to-neon-green-400 rounded-full"
                  />
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-yellow-400" />
                  <div>
                    <p className="text-xs text-gray-400 font-body">Cost</p>
                    <p className="text-white font-mono text-sm font-bold">{treatment.cost}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-aqua-400" />
                  <div>
                    <p className="text-xs text-gray-400 font-body">Duration</p>
                    <p className="text-white font-mono text-sm font-bold">{treatment.duration}</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-gray-300 font-body leading-relaxed">
                {treatment.process}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Detailed Treatment Info */}
        {selectedTreatment && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-2xl border border-aqua-500/20 mb-12"
          >
            <h3 className="text-2xl font-display font-bold text-white mb-6">
              {selectedTreatment.name} - Detailed Analysis
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Pros */}
              <div>
                <h4 className="text-lg font-display font-semibold text-neon-green-400 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Advantages
                </h4>
                <ul className="space-y-2">
                  {selectedTreatment.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 font-body">
                      <CheckCircle2 className="w-4 h-4 text-neon-green-400 mt-1 flex-shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div>
                <h4 className="text-lg font-display font-semibold text-yellow-400 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Considerations
                </h4>
                <ul className="space-y-2">
                  {selectedTreatment.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 font-body">
                      <AlertCircle className="w-4 h-4 text-yellow-400 mt-1 flex-shrink-0" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Cost Estimator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl border border-aqua-500/20"
        >
          <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-yellow-400" />
            Cost Estimation Tool
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(costEstimator).map(([name, costs], index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-xl border border-gray-700"
              >
                <h4 className="text-sm font-body text-gray-400 mb-2">{name}</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500">Setup Cost</p>
                    <p className="text-2xl font-display font-bold text-aqua-400">
                      ${costs.setup.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Monthly Cost</p>
                    <p className="text-lg font-display font-bold text-white">
                      ${costs.monthly.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    per {costs.unit}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-aqua-500/5 border border-aqua-500/20 rounded-xl">
            <p className="text-sm text-gray-300 font-body leading-relaxed">
              <strong className="text-aqua-400">Note:</strong> Costs are estimated and may vary based on 
              contamination levels, water volume, local regulations, and implementation complexity. 
              Contact our specialists for a detailed quote.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Treatment
