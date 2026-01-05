import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { AlertCircle, BookOpen, Heart, Scale, Phone, FileText, User } from 'lucide-react'
import { motion } from 'framer-motion'

const WorkerDashboard = () => {
  const { user } = useAuth()

  const dashboardCards = [
    {
      icon: <AlertCircle className="w-8 h-8" />,
      title: 'Report an Issue',
      description: 'Report workplace violations, safety concerns, or exploitation',
      link: '/report',
      color: 'bg-red-50 text-red-600'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Know Your Rights',
      description: 'Learn about your labor rights and legal protections',
      link: '/rights',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Welfare Schemes',
      description: 'Discover and apply for government welfare benefits',
      link: '/welfare',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: 'Legal Assistance',
      description: 'Get help with legal complaints and connect with lawyers',
      link: '/rights',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'Emergency Assistance',
      description: 'One-tap emergency help with location sharing',
      link: '/emergency',
      color: 'bg-orange-50 text-orange-600'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'My Cases',
      description: 'Track the status of your reported cases',
      link: '/cases',
      color: 'bg-indigo-50 text-indigo-600'
    }
  ]

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="card bg-gradient-to-r from-primary-500 to-primary-600 text-white">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  Welcome back, {user?.name || 'Worker'}!
                </h1>
                <p className="text-primary-100">
                  Your digital worker wallet is ready. Access all services below.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Cases</p>
                <p className="text-3xl font-bold text-primary-600">0</p>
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
                <p className="text-gray-600 text-sm">Eligible Schemes</p>
                <p className="text-3xl font-bold text-success-500">0</p>
              </div>
              <Heart className="w-12 h-12 text-success-300" />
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
                <p className="text-gray-600 text-sm">Profile Complete</p>
                <p className="text-3xl font-bold text-primary-600">
                  {user?.occupation ? '50%' : '25%'}
                </p>
              </div>
              <User className="w-12 h-12 text-primary-300" />
            </div>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Available Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Link to={card.link} className="block">
                  <div className="card h-full hover:shadow-xl transition-all cursor-pointer">
                    <div className={`w-16 h-16 ${card.color} rounded-lg flex items-center justify-center mb-4`}>
                      {card.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                    <p className="text-gray-600">{card.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 card bg-gray-50"
        >
          <h3 className="text-xl font-semibold mb-4">Need Help?</h3>
          <p className="text-gray-600 mb-4">
            Our support team is available 24/7 to assist you with any questions or concerns.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="tel:1800-XXX-XXXX" className="text-primary-600 hover:text-primary-700 font-medium">
              📞 Call Helpline: 1800-XXX-XXXX
            </a>
            <a href="mailto:support@workersplatform.org" className="text-primary-600 hover:text-primary-700 font-medium">
              ✉️ Email Support
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default WorkerDashboard

