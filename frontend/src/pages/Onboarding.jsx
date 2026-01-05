import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { User, Phone, MapPin, Briefcase, ArrowRight, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

const Onboarding = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [step, setStep] = useState(1)
  const [userType, setUserType] = useState(null)
  const [formData, setFormData] = useState({
    phone: '',
    otp: '',
    name: '',
    occupation: '',
    location: ''
  })
  const [otpSent, setOtpSent] = useState(false)

  const handleUserTypeSelect = (type) => {
    setUserType(type)
    if (type === 'anonymous') {
      // Skip to profile creation for anonymous users
      setStep(3)
    } else {
      setStep(2)
    }
  }

  const handleSendOTP = async () => {
    // Mock OTP sending
    if (formData.phone.length === 10) {
      setOtpSent(true)
      // In production, this would call an API
      alert(`OTP sent to ${formData.phone}. Use any 6-digit number to proceed (mock).`)
    }
  }

  const handleVerifyOTP = () => {
    // Mock OTP verification
    if (formData.otp.length === 6) {
      setStep(3)
    } else {
      alert('Please enter a 6-digit OTP')
    }
  }

  const handleSubmit = () => {
    // Create user profile
    const userData = {
      id: Date.now().toString(),
      type: userType,
      phone: userType === 'verified' ? formData.phone : null,
      name: formData.name || 'Anonymous User',
      occupation: formData.occupation,
      location: formData.location,
      createdAt: new Date().toISOString()
    }
    
    login(userData)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Step {step} of 3</span>
              <span className="text-sm text-gray-500">{Math.round((step / 3) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: User Type Selection */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold mb-4">Welcome to Workers Platform</h2>
              <p className="text-gray-600 mb-8">Choose how you'd like to continue:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  onClick={() => handleUserTypeSelect('anonymous')}
                  className="card text-left hover:border-primary-500 border-2 border-transparent transition-all cursor-pointer"
                >
                  <Shield className="w-12 h-12 text-primary-500 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Continue Anonymously</h3>
                  <p className="text-gray-600">
                    Report issues without providing personal information. Limited features available.
                  </p>
                </button>
                
                <button
                  onClick={() => handleUserTypeSelect('verified')}
                  className="card text-left hover:border-primary-500 border-2 border-transparent transition-all cursor-pointer"
                >
                  <User className="w-12 h-12 text-primary-500 mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Verified User</h3>
                  <p className="text-gray-600">
                    Get full access with phone verification. Track cases and access all features.
                  </p>
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Phone Verification */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold mb-4">Phone Verification</h2>
              <p className="text-gray-600 mb-8">We'll send you an OTP to verify your phone number.</p>
              
              {!otpSent ? (
                <div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter 10-digit phone number"
                      maxLength="10"
                      className="input-field"
                    />
                  </div>
                  <button onClick={handleSendOTP} className="btn-primary w-full">
                    Send OTP
                  </button>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enter OTP
                    </label>
                    <input
                      type="text"
                      value={formData.otp}
                      onChange={(e) => setFormData({ ...formData, otp: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                      placeholder="Enter 6-digit OTP"
                      maxLength="6"
                      className="input-field text-center text-2xl tracking-widest"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      OTP sent to {formData.phone}
                    </p>
                  </div>
                  <button onClick={handleVerifyOTP} className="btn-primary w-full">
                    Verify OTP
                  </button>
                  <button
                    onClick={() => setOtpSent(false)}
                    className="mt-4 text-primary-600 hover:text-primary-700 text-sm"
                  >
                    Change phone number
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 3: Profile Creation */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold mb-4">Create Your Worker Profile</h2>
              <p className="text-gray-600 mb-8">Help us understand your needs better (all fields optional).</p>
              
              <div className="space-y-6">
                {userType === 'verified' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="input-field"
                    />
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Briefcase className="w-4 h-4 inline mr-2" />
                    Occupation
                  </label>
                  <select
                    value={formData.occupation}
                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Select your occupation</option>
                    <option value="construction">Construction Worker</option>
                    <option value="domestic">Domestic Worker</option>
                    <option value="agriculture">Agricultural Worker</option>
                    <option value="street-vendor">Street Vendor</option>
                    <option value="transport">Transport Worker</option>
                    <option value="garment">Garment Worker</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Location (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="City, State"
                    className="input-field"
                  />
                </div>
              </div>
              
              <button onClick={handleSubmit} className="btn-primary w-full mt-8 flex items-center justify-center">
                Complete Profile
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Onboarding

