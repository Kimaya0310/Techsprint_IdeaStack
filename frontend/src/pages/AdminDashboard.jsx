import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Users, FileText, MapPin, PieChart } from 'lucide-react'
import { motion } from 'framer-motion'
import axios from 'axios'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    totalUsers: 0,
    resolvedCases: 0,
    pendingCases: 0
  })
  const [categoryData, setCategoryData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/admin/dashboard')
      setStats(response.data.stats || {})
      setCategoryData(response.data.categoryData || [])
    } catch (error) {
      // Mock data
      setStats({
        totalComplaints: 1247,
        totalUsers: 3421,
        resolvedCases: 892,
        pendingCases: 355
      })
      setCategoryData([
        { category: 'Wage Theft', count: 456, percentage: 36.5 },
        { category: 'Safety Violation', count: 312, percentage: 25.0 },
        { category: 'Harassment', count: 234, percentage: 18.8 },
        { category: 'Working Hours Violation', count: 145, percentage: 11.6 },
        { category: 'Other', count: 100, percentage: 8.0 }
      ])
    } finally {
      setLoading(false)
    }
  }

  const getCategoryColor = (index) => {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-red-500',
      'bg-purple-500',
      'bg-indigo-500'
    ]
    return colors[index % colors.length]
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Platform analytics and insights</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Complaints</p>
                  <p className="text-3xl font-bold text-primary-600">{stats.totalComplaints.toLocaleString()}</p>
                </div>
                <FileText className="w-12 h-12 text-primary-300" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-green-600">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="w-12 h-12 text-green-300" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Resolved Cases</p>
                  <p className="text-3xl font-bold text-success-500">{stats.resolvedCases.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-success-300" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending Cases</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pendingCases.toLocaleString()}</p>
                </div>
                <BarChart3 className="w-12 h-12 text-yellow-300" />
              </div>
            </motion.div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Category Distribution */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="card"
            >
              <div className="flex items-center space-x-2 mb-6">
                <PieChart className="w-6 h-6 text-primary-600" />
                <h2 className="text-xl font-semibold">Complaints by Category</h2>
              </div>
              
              <div className="space-y-4">
                {categoryData.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{item.category}</span>
                      <span className="text-sm text-gray-600">{item.count} ({item.percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`${getCategoryColor(index)} h-3 rounded-full transition-all duration-500`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Status Distribution */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="card"
            >
              <div className="flex items-center space-x-2 mb-6">
                <BarChart3 className="w-6 h-6 text-primary-600" />
                <h2 className="text-xl font-semibold">Case Status Distribution</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Resolved</span>
                    <span className="text-sm text-gray-600">
                      {stats.resolvedCases} ({Math.round((stats.resolvedCases / stats.totalComplaints) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-green-500 h-3 rounded-full"
                      style={{ width: `${(stats.resolvedCases / stats.totalComplaints) * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Under Review</span>
                    <span className="text-sm text-gray-600">
                      {stats.totalComplaints - stats.resolvedCases - stats.pendingCases} ({Math.round(((stats.totalComplaints - stats.resolvedCases - stats.pendingCases) / stats.totalComplaints) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-yellow-500 h-3 rounded-full"
                      style={{ width: `${((stats.totalComplaints - stats.resolvedCases - stats.pendingCases) / stats.totalComplaints) * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Pending</span>
                    <span className="text-sm text-gray-600">
                      {stats.pendingCases} ({Math.round((stats.pendingCases / stats.totalComplaints) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-red-500 h-3 rounded-full"
                      style={{ width: `${(stats.pendingCases / stats.totalComplaints) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Heatmap Section (Mock) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="card"
          >
            <div className="flex items-center space-x-2 mb-6">
              <MapPin className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-semibold">Geographic Distribution (Mock Heatmap)</h2>
            </div>
            
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Geographic heatmap visualization</p>
              <p className="text-sm text-gray-500">
                In production, this would show a map with complaint density by region
              </p>
            </div>
          </motion.div>

          {/* Performance Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="card mt-6"
          >
            <h2 className="text-xl font-semibold mb-6">Performance Metrics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Average Resolution Time</p>
                <p className="text-2xl font-bold text-primary-600">12 days</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Response Rate</p>
                <p className="text-2xl font-bold text-green-600">94.2%</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">User Satisfaction</p>
                <p className="text-2xl font-bold text-yellow-600">4.6/5</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard

