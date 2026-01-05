import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Search, CheckCircle, XCircle, FileText, ExternalLink, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import axios from 'axios'

const WelfareSchemes = () => {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedScheme, setSelectedScheme] = useState(null)
  const [eligibilityChecked, setEligibilityChecked] = useState(false)

  const schemes = [
    {
      id: 1,
      name: 'Pradhan Mantri Shram Yogi Maan-Dhan (PM-SYM)',
      description: 'Pension scheme for unorganized sector workers',
      eligibility: ['Age 18-40 years', 'Monthly income below Rs. 15,000', 'Unorganized sector worker'],
      benefits: 'Monthly pension of Rs. 3,000 after 60 years',
      category: 'Pension'
    },
    {
      id: 2,
      name: 'Pradhan Mantri Jeevan Jyoti Bima Yojana',
      description: 'Life insurance scheme for workers',
      eligibility: ['Age 18-50 years', 'Bank account holder', 'Annual premium Rs. 436'],
      benefits: 'Life cover of Rs. 2 lakh',
      category: 'Insurance'
    },
    {
      id: 3,
      name: 'Pradhan Mantri Suraksha Bima Yojana',
      description: 'Accident insurance scheme',
      eligibility: ['Age 18-70 years', 'Bank account holder', 'Annual premium Rs. 20'],
      benefits: 'Accident cover of Rs. 2 lakh',
      category: 'Insurance'
    },
    {
      id: 4,
      name: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana',
      description: 'Health insurance for poor and vulnerable families',
      eligibility: ['Below poverty line', 'No existing health insurance', 'Family coverage'],
      benefits: 'Health cover of Rs. 5 lakh per family per year',
      category: 'Health'
    },
    {
      id: 5,
      name: 'Building and Other Construction Workers Welfare Board',
      description: 'Welfare benefits for construction workers',
      eligibility: ['Construction worker', 'Registered with BOCW Board', 'Age 18-60 years'],
      benefits: 'Education, health, housing, and other welfare benefits',
      category: 'Welfare'
    },
    {
      id: 6,
      name: 'MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act)',
      description: 'Guaranteed employment in rural areas',
      eligibility: ['Rural resident', 'Willing to do unskilled manual work', 'Adult family member'],
      benefits: '100 days of guaranteed wage employment per year',
      category: 'Employment'
    }
  ]

  const filteredSchemes = schemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const checkEligibility = async (scheme) => {
    setEligibilityChecked(true)
    setSelectedScheme(scheme)
    
    // Mock eligibility check
    try {
      await axios.post('/api/welfare/check-eligibility', {
        schemeId: scheme.id,
        userId: user?.id,
        userData: user
      })
    } catch (error) {
      // Mock response
    }
  }

  const handleApply = (scheme) => {
    alert(`Application form for ${scheme.name} would open here. This is a mock action.`)
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Welfare Schemes</h1>
              <p className="text-gray-600">Discover and apply for government welfare benefits</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="card mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search schemes by name, category, or description..."
                className="input-field pl-12"
              />
            </div>
          </div>

          {/* AI Eligibility Checker */}
          <div className="card bg-primary-50 border-2 border-primary-200 mb-8">
            <h2 className="text-xl font-semibold mb-4">AI Eligibility Checker</h2>
            <p className="text-gray-700 mb-4">
              Click on any scheme below to check if you're eligible based on your profile.
            </p>
            {selectedScheme && eligibilityChecked && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg p-4 mt-4"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <span className="font-semibold">Eligibility Check Complete</span>
                </div>
                <p className="text-gray-700 mb-4">
                  Based on your profile, you appear to be <span className="font-semibold text-green-600">eligible</span> for <span className="font-semibold">{selectedScheme.name}</span>.
                </p>
                <button
                  onClick={() => handleApply(selectedScheme)}
                  className="btn-primary"
                >
                  Apply Now
                </button>
              </motion.div>
            )}
          </div>

          {/* Schemes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme, index) => (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-xl transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-semibold rounded-full mb-2">
                      {scheme.category}
                    </span>
                    <h3 className="text-xl font-semibold mb-2">{scheme.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{scheme.description}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Key Benefits:</p>
                  <p className="text-sm text-gray-600">{scheme.benefits}</p>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Eligibility:</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {scheme.eligibility.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2 mt-6">
                  <button
                    onClick={() => checkEligibility(scheme)}
                    className="btn-secondary flex-1 text-sm"
                  >
                    Check Eligibility
                  </button>
                  <button
                    onClick={() => handleApply(scheme)}
                    className="btn-primary flex-1 text-sm flex items-center justify-center"
                  >
                    Apply
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredSchemes.length === 0 && (
            <div className="card text-center py-12">
              <XCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No schemes found matching your search.</p>
            </div>
          )}

          {/* Application Status */}
          <div className="card mt-8">
            <h2 className="text-xl font-semibold mb-4">My Applications</h2>
            <div className="text-center py-8 text-gray-600">
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p>No applications submitted yet.</p>
              <p className="text-sm mt-2">Your application status will appear here once you apply for a scheme.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default WelfareSchemes

