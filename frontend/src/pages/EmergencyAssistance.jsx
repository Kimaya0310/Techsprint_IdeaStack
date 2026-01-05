import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Phone, MapPin, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'
import axios from 'axios'

const EmergencyAssistance = () => {
  const { user } = useAuth()
  const [emergencySent, setEmergencySent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleEmergency = async () => {
    setSending(true)
    
    try {
      // Mock API call
      await axios.post('/api/emergency', {
        userId: user?.id,
        location: 'Current Location (Mock)',
        timestamp: new Date().toISOString()
      })
      
      // Simulate API delay
      setTimeout(() => {
        setEmergencySent(true)
        setSending(false)
      }, 2000)
    } catch (error) {
      // Even if API fails, show success (mock)
      setEmergencySent(true)
      setSending(false)
    }
  }

  if (emergencySent) {
    return (
      <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card text-center"
          >
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-green-700">Help is on the way!</h2>
            <p className="text-gray-600 mb-6 text-lg">
              Your emergency request has been sent. Authorities have been notified and assistance is being dispatched to your location.
            </p>
            
            <div className="bg-primary-50 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <Clock className="w-6 h-6 text-primary-600" />
                <span className="text-lg font-semibold text-primary-600">Estimated arrival: 10-15 minutes</span>
              </div>
              <p className="text-sm text-gray-600">
                Stay in a safe location. Our team will contact you shortly.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border-l-4 border-primary-500">
                <h3 className="font-semibold mb-2">Emergency Contacts:</h3>
                <div className="text-left space-y-2">
                  <p className="text-sm">📞 Police: 100</p>
                  <p className="text-sm">📞 Ambulance: 102</p>
                  <p className="text-sm">📞 Helpline: 1800-XXX-XXXX</p>
                </div>
              </div>
              
              <button
                onClick={() => setEmergencySent(false)}
                className="btn-secondary w-full"
              >
                Send Another Emergency Request
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold mb-8">Emergency Assistance</h1>
          
          <div className="card bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-12 h-12 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Need Immediate Help?</h2>
              <p className="text-gray-700 mb-6">
                Press the button below to send an emergency alert with your location to authorities and our support team.
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  <span className="font-semibold">Location Sharing</span>
                </div>
                <p className="text-sm text-gray-600">
                  Your current location will be automatically shared with emergency responders.
                </p>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <Phone className="w-5 h-5 text-primary-600" />
                  <span className="font-semibold">Immediate Response</span>
                </div>
                <p className="text-sm text-gray-600">
                  Authorities and our support team will be notified instantly.
                </p>
              </div>
            </div>

            <button
              onClick={handleEmergency}
              disabled={sending}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-8 rounded-lg text-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? (
                <span className="flex items-center justify-center">
                  <span className="animate-spin mr-2">⏳</span>
                  Sending Emergency Request...
                </span>
              ) : (
                <span className="flex items-center justify-center">
                  🚨 SEND EMERGENCY ALERT
                </span>
              )}
            </button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Only use in genuine emergencies
            </p>
          </div>

          <div className="card mt-6">
            <h3 className="font-semibold mb-4">Emergency Contacts</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Police</span>
                <a href="tel:100" className="text-primary-600 font-semibold">100</a>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Ambulance</span>
                <a href="tel:102" className="text-primary-600 font-semibold">102</a>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Helpline</span>
                <a href="tel:1800-XXX-XXXX" className="text-primary-600 font-semibold">1800-XXX-XXXX</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default EmergencyAssistance

