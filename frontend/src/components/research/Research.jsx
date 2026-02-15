import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, ExternalLink, Calendar } from 'lucide-react'

const Research = () => {
  const papers = [
    {
      title: 'Machine Learning Approaches for River Contamination Prediction',
      authors: 'Dr. Sarah Chen, Dr. Michael Roberts',
      date: '2024-02-15',
      journal: 'Environmental Science & Technology',
      abstract: 'Novel LSTM-based approach for predicting contamination levels with 99.2% accuracy.',
      downloads: 1243,
      citations: 45
    },
    {
      title: 'Real-time Water Quality Monitoring Using IoT Sensors',
      authors: 'Prof. James Anderson, Dr. Emily Watson',
      date: '2024-01-10',
      journal: 'Water Research',
      abstract: 'Comprehensive study on deploying IoT sensor networks for continuous monitoring.',
      downloads: 892,
      citations: 32
    },
  ]

  const reports = [
    { name: 'Q4 2024 Water Quality Report', size: '2.4 MB', date: '2024-01-15' },
    { name: 'Annual Contamination Analysis 2023', size: '5.1 MB', date: '2024-01-01' },
    { name: 'Treatment Effectiveness Study', size: '3.8 MB', date: '2023-12-20' },
  ]

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative bg-river-dark">
      <div className="absolute inset-0 grid-overlay opacity-20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-display font-bold text-white mb-4">
            Research & <span className="text-aqua-400">Publications</span>
          </h2>
          <p className="text-xl text-gray-400 font-body">
            Latest findings in water contamination monitoring and treatment
          </p>
        </motion.div>

        {/* Published Papers */}
        <div className="mb-12 space-y-6">
          {papers.map((paper, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl border border-aqua-500/20 card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="text-xl font-display font-bold text-white mb-2">
                    {paper.title}
                  </h4>
                  <p className="text-sm text-gray-400 font-body">{paper.authors}</p>
                </div>
                <FileText className="w-6 h-6 text-aqua-400" />
              </div>
              
              <p className="text-gray-300 font-body leading-relaxed mb-4">
                {paper.abstract}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-4 text-sm text-gray-400 font-body">
                  <span>Downloads: {paper.downloads}</span>
                  <span>Citations: {paper.citations}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-aqua-500/20 border border-aqua-500 text-aqua-400 rounded-lg font-body font-semibold flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  PDF
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Downloadable Reports */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-2xl border border-aqua-500/20"
        >
          <h3 className="text-2xl font-display font-bold text-white mb-6">
            Downloadable Reports
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reports.map((report, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 p-6 rounded-xl border border-gray-700 card-hover"
              >
                <FileText className="w-8 h-8 text-aqua-400 mb-4" />
                <h4 className="text-lg font-display font-semibold text-white mb-2">
                  {report.name}
                </h4>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="w-full px-4 py-2 bg-gradient-to-r from-aqua-500 to-teal-500 text-white font-body font-semibold rounded-lg flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Research
