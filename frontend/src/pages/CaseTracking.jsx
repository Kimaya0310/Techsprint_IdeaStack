import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { FileText, Clock, CheckCircle, AlertCircle, ArrowRight, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import axios from 'axios'

const CaseTracking = () => {
  const { user } = useAuth()
  const [cases, setCases] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCase, setSelectedCase] = useState(null)

  useEffect(() => {
    fetchCases()
  }, [])

  const fetchCases = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`/api/cases?userId=${user?.id}`)
      setCases(response.data || [])
    } catch (error) {
      // Mock data if API fails
      setCases([
        {
          id: 'CASE-1234567890',
          category: 'Wage Theft',
          description: 'Non-payment of wages for the last 3 months',
          status: 'under_review',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-20T14:20:00Z',
          location: 'Mumbai, Maharashtra'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted':
        return 'bg-blue-100 text-blue-700'
      case 'under_review':
        return 'bg-yellow-100 text-yellow-700'
      case 'action_taken':
        return 'bg-purple-100 text-purple-700'
      case 'resolved':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted':
        return <FileText className="w-5 h-5" />
      case 'under_review':
        return <Clock className="w-5 h-5" />
      case 'action_taken':
        return <AlertCircle className="w-5 h-5" />
      case 'resolved':
        return <CheckCircle className="w-5 h-5" />
      default:
        return <FileText className="w-5 h-5" />
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'submitted':
        return 'Submitted'
      case 'under_review':
        return 'Under Review'
      case 'action_taken':
        return 'Action Taken'
      case 'resolved':
        return 'Resolved'
      default:
        return status
    }
  }

  const getTimelineSteps = (status) => {
    const allSteps = [
      { key: 'submitted', label: 'Submitted', completed: true },
      { key: 'under_review', label: 'Under Review', completed: ['under_review', 'action_taken', 'resolved'].includes(status) },
      { key: 'action_taken', label: 'Action Taken', completed: ['action_taken', 'resolved'].includes(status) },
      { key: 'resolved', label: 'Resolved', completed: status === 'resolved' }
    ]
    return allSteps
  }

  const handleEscalate = async (caseId) => {
    if (confirm('Are you sure you want to escalate this case? This will notify higher authorities.')) {
      try {
        await axios.post(`/api/cases/${caseId}/escalate`)
        alert('Case escalated successfully. Authorities have been notified.')
        fetchCases()
      } catch (error) {
        alert('Case escalated (mock). In production, this would notify authorities.')
        fetchCases()
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="card text-center py-12">
            <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your cases...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">My Cases</h1>
              <p className="text-gray-600">Track the status of your reported cases</p>
            </div>
          </div>

          {cases.length === 0 ? (
            <div className="card text-center py-12">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No cases yet</h3>
              <p className="text-gray-600 mb-6">You haven't reported any issues yet.</p>
              <a href="/report" className="btn-primary inline-block">
                Report an Issue
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Cases List */}
              <div className="lg:col-span-2 space-y-4">
                {cases.map((caseItem, index) => (
                  <motion.div
                    key={caseItem.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card cursor-pointer hover:shadow-lg transition-all"
                    onClick={() => setSelectedCase(caseItem)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1 ${getStatusColor(caseItem.status)}`}>
                            {getStatusIcon(caseItem.status)}
                            <span>{getStatusLabel(caseItem.status)}</span>
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{caseItem.category}</h3>
                        <p className="text-gray-600 text-sm mb-2">{caseItem.description}</p>
                        <p className="text-xs text-gray-500">Case ID: {caseItem.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-sm text-gray-500">
                        {new Date(caseItem.createdAt).toLocaleDateString()}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedCase(caseItem)
                        }}
                        className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
                      >
                        View Details
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Case Details Sidebar */}
              <div className="lg:col-span-1">
                {selectedCase ? (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card sticky top-24"
                  >
                    <h2 className="text-xl font-semibold mb-4">Case Details</h2>
                    
                    <div className="mb-6">
                      <p className="text-sm text-gray-600 mb-1">Case ID</p>
                      <p className="font-semibold">{selectedCase.id}</p>
                    </div>

                    <div className="mb-6">
                      <p className="text-sm text-gray-600 mb-1">Category</p>
                      <p className="font-semibold">{selectedCase.category}</p>
                    </div>

                    <div className="mb-6">
                      <p className="text-sm text-gray-600 mb-1">Description</p>
                      <p className="text-gray-800">{selectedCase.description}</p>
                    </div>

                    {selectedCase.location && (
                      <div className="mb-6">
                        <p className="text-sm text-gray-600 mb-1">Location</p>
                        <p className="font-semibold">{selectedCase.location}</p>
                      </div>
                    )}

                    {/* Timeline */}
                    <div className="mb-6">
                      <p className="text-sm text-gray-600 mb-4">Status Timeline</p>
                      <div className="space-y-4">
                        {getTimelineSteps(selectedCase.status).map((step, index) => (
                          <div key={step.key} className="flex items-start">
                            <div className="flex flex-col items-center mr-4">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                  step.completed
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-gray-200 text-gray-400'
                                }`}
                              >
                                {step.completed ? (
                                  <CheckCircle className="w-5 h-5" />
                                ) : (
                                  <div className="w-3 h-3 rounded-full bg-current" />
                                )}
                              </div>
                              {index < getTimelineSteps(selectedCase.status).length - 1 && (
                                <div
                                  className={`w-0.5 h-12 ${
                                    step.completed ? 'bg-primary-500' : 'bg-gray-200'
                                  }`}
                                />
                              )}
                            </div>
                            <div className="flex-1 pt-1">
                              <p
                                className={`font-medium ${
                                  step.completed ? 'text-gray-900' : 'text-gray-400'
                                }`}
                              >
                                {step.label}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {selectedCase.status !== 'resolved' && (
                      <button
                        onClick={() => handleEscalate(selectedCase.id)}
                        className="btn-secondary w-full flex items-center justify-center"
                      >
                        <MessageSquare className="w-5 h-5 mr-2" />
                        Escalate Case
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <div className="card">
                    <p className="text-gray-600 text-center py-8">
                      Select a case to view details
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default CaseTracking

