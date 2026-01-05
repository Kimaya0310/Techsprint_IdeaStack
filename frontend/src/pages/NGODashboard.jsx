import { useState, useEffect } from 'react'
import { FileText, Clock, CheckCircle, AlertCircle, Search, Filter, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import axios from 'axios'

const NGODashboard = () => {
  const [cases, setCases] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCase, setSelectedCase] = useState(null)
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [remarks, setRemarks] = useState('')

  useEffect(() => {
    fetchCases()
  }, [statusFilter])

  const fetchCases = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`/api/ngo/cases?status=${statusFilter}`)
      setCases(response.data || [])
    } catch (error) {
      // Mock data
      setCases([
        {
          id: 'CASE-1234567890',
          category: 'Wage Theft',
          description: 'Non-payment of wages for the last 3 months',
          status: 'under_review',
          createdAt: '2024-01-15T10:30:00Z',
          userId: 'user123',
          location: 'Mumbai, Maharashtra',
          remarks: []
        },
        {
          id: 'CASE-1234567891',
          category: 'Safety Violation',
          description: 'No safety equipment provided at construction site',
          status: 'submitted',
          createdAt: '2024-01-18T14:20:00Z',
          userId: 'user124',
          location: 'Delhi, NCR',
          remarks: []
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const updateCaseStatus = async (caseId, newStatus) => {
    try {
      await axios.put(`/api/ngo/cases/${caseId}`, {
        status: newStatus,
        remarks: remarks || undefined
      })
      alert(`Case status updated to ${newStatus}`)
      setRemarks('')
      setSelectedCase(null)
      fetchCases()
    } catch (error) {
      alert(`Case status updated (mock)`)
      fetchCases()
    }
  }

  const addRemark = async (caseId) => {
    if (!remarks.trim()) return
    
    try {
      await axios.post(`/api/ngo/cases/${caseId}/remarks`, {
        remark: remarks,
        timestamp: new Date().toISOString()
      })
      setRemarks('')
      fetchCases()
      if (selectedCase?.id === caseId) {
        setSelectedCase({ ...selectedCase, remarks: [...(selectedCase.remarks || []), remarks] })
      }
    } catch (error) {
      alert('Remark added (mock)')
      setRemarks('')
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

  const filteredCases = cases.filter(caseItem =>
    caseItem.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    caseItem.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    caseItem.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen py-12 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">NGO / Authority Dashboard</h1>
            <p className="text-gray-600">Manage and track assigned cases</p>
          </div>

          {/* Filters */}
          <div className="card mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search cases..."
                  className="input-field pl-12"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Status</option>
                  <option value="submitted">Submitted</option>
                  <option value="under_review">Under Review</option>
                  <option value="action_taken">Action Taken</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Total Cases</p>
              <p className="text-3xl font-bold text-primary-600">{cases.length}</p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Under Review</p>
              <p className="text-3xl font-bold text-yellow-600">
                {cases.filter(c => c.status === 'under_review').length}
              </p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Action Taken</p>
              <p className="text-3xl font-bold text-purple-600">
                {cases.filter(c => c.status === 'action_taken').length}
              </p>
            </div>
            <div className="card">
              <p className="text-sm text-gray-600 mb-1">Resolved</p>
              <p className="text-3xl font-bold text-green-600">
                {cases.filter(c => c.status === 'resolved').length}
              </p>
            </div>
          </div>

          {/* Cases List */}
          {loading ? (
            <div className="card text-center py-12">
              <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600">Loading cases...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {filteredCases.map((caseItem, index) => (
                  <motion.div
                    key={caseItem.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`card cursor-pointer hover:shadow-lg transition-all ${
                      selectedCase?.id === caseItem.id ? 'ring-2 ring-primary-500' : ''
                    }`}
                    onClick={() => setSelectedCase(caseItem)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(caseItem.status)}`}>
                          {caseItem.status.replace('_', ' ').toUpperCase()}
                        </span>
                        <h3 className="text-xl font-semibold mt-3 mb-2">{caseItem.category}</h3>
                        <p className="text-gray-600 text-sm mb-2">{caseItem.description}</p>
                        <p className="text-xs text-gray-500">Case ID: {caseItem.id}</p>
                        {caseItem.location && (
                          <p className="text-xs text-gray-500 mt-1">📍 {caseItem.location}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-sm text-gray-500">
                        {new Date(caseItem.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </motion.div>
                ))}

                {filteredCases.length === 0 && (
                  <div className="card text-center py-12">
                    <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No cases found</p>
                  </div>
                )}
              </div>

              {/* Case Details & Actions */}
              <div className="lg:col-span-1">
                {selectedCase ? (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card sticky top-24"
                  >
                    <h2 className="text-xl font-semibold mb-4">Case Actions</h2>
                    
                    <div className="mb-6">
                      <p className="text-sm text-gray-600 mb-1">Case ID</p>
                      <p className="font-semibold text-sm">{selectedCase.id}</p>
                    </div>

                    <div className="mb-6">
                      <p className="text-sm text-gray-600 mb-1">Current Status</p>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(selectedCase.status)}`}>
                        {selectedCase.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Add Remark
                      </label>
                      <textarea
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        rows="3"
                        className="input-field"
                        placeholder="Add your remarks or notes..."
                      />
                      <button
                        onClick={() => addRemark(selectedCase.id)}
                        className="btn-secondary w-full mt-2 text-sm"
                      >
                        <MessageSquare className="w-4 h-4 inline mr-2" />
                        Add Remark
                      </button>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Update Status:</p>
                      {selectedCase.status !== 'under_review' && (
                        <button
                          onClick={() => updateCaseStatus(selectedCase.id, 'under_review')}
                          className="btn-secondary w-full text-sm flex items-center justify-center"
                        >
                          <Clock className="w-4 h-4 mr-2" />
                          Mark Under Review
                        </button>
                      )}
                      {selectedCase.status !== 'action_taken' && (
                        <button
                          onClick={() => updateCaseStatus(selectedCase.id, 'action_taken')}
                          className="btn-secondary w-full text-sm flex items-center justify-center"
                        >
                          <AlertCircle className="w-4 h-4 mr-2" />
                          Mark Action Taken
                        </button>
                      )}
                      {selectedCase.status !== 'resolved' && (
                        <button
                          onClick={() => updateCaseStatus(selectedCase.id, 'resolved')}
                          className="btn-primary w-full text-sm flex items-center justify-center"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Resolved
                        </button>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <div className="card">
                    <p className="text-gray-600 text-center py-8">
                      Select a case to view details and take action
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

export default NGODashboard

