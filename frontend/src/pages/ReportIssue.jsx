import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { FileText, Mic, Image as ImageIcon, Upload, ArrowRight, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import axios from 'axios'

const ReportIssue = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [step, setStep] = useState(1)
  const [reportType, setReportType] = useState('text')
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    location: '',
    date: '',
    images: [],
    voiceNote: null
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [caseId, setCaseId] = useState(null)

  const categories = [
    'Wage Theft',
    'Safety Violation',
    'Harassment',
    'Working Hours Violation',
    'Child Labor',
    'Forced Labor',
    'Other'
  ]

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    setFormData({ ...formData, images: [...formData.images, ...files] })
  }

  const handleVoiceRecord = () => {
    // Mock voice recording
    alert('Voice recording feature (mock). In production, this would use Web Speech API.')
    setFormData({ ...formData, voiceNote: 'recorded_voice_note.mp3' })
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    
    try {
      // Mock API call
      const response = await axios.post('/api/cases', {
        ...formData,
        userId: user?.id,
        type: reportType,
        status: 'submitted',
        createdAt: new Date().toISOString()
      })
      
      // Generate mock case ID
      const generatedCaseId = `CASE-${Date.now()}`
      setCaseId(generatedCaseId)
      setSubmitted(true)
      setStep(4)
    } catch (error) {
      // Even if API fails, show success (mock)
      const generatedCaseId = `CASE-${Date.now()}`
      setCaseId(generatedCaseId)
      setSubmitted(true)
      setStep(4)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Report Submitted Successfully!</h2>
            <p className="text-gray-600 mb-6">
              Your case has been registered and will be reviewed by our team.
            </p>
            <div className="bg-primary-50 rounded-lg p-6 mb-6">
              <p className="text-sm text-gray-600 mb-2">Your Case ID:</p>
              <p className="text-2xl font-bold text-primary-600">{caseId}</p>
              <p className="text-sm text-gray-500 mt-4">
                Save this ID to track your case status.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/cases')}
                className="btn-primary flex-1"
              >
                Track My Cases
              </button>
              <button
                onClick={() => {
                  setSubmitted(false)
                  setStep(1)
                  setFormData({
                    category: '',
                    description: '',
                    location: '',
                    date: '',
                    images: [],
                    voiceNote: null
                  })
                }}
                className="btn-secondary flex-1"
              >
                Report Another Issue
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold mb-8">Report an Issue</h1>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      step >= s ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`flex-1 h-1 mx-2 ${
                        step > s ? 'bg-primary-500' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Report Type</span>
              <span>Details</span>
              <span>Review</span>
            </div>
          </div>

          <div className="card">
            {/* Step 1: Report Type */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="text-2xl font-semibold mb-6">How would you like to report?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <button
                    onClick={() => setReportType('text')}
                    className={`p-6 border-2 rounded-lg transition-all ${
                      reportType === 'text'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <FileText className="w-8 h-8 mx-auto mb-3 text-primary-500" />
                    <p className="font-semibold">Text Report</p>
                  </button>
                  <button
                    onClick={() => setReportType('voice')}
                    className={`p-6 border-2 rounded-lg transition-all ${
                      reportType === 'voice'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <Mic className="w-8 h-8 mx-auto mb-3 text-primary-500" />
                    <p className="font-semibold">Voice Report</p>
                  </button>
                  <button
                    onClick={() => setReportType('image')}
                    className={`p-6 border-2 rounded-lg transition-all ${
                      reportType === 'image'
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <ImageIcon className="w-8 h-8 mx-auto mb-3 text-primary-500" />
                    <p className="font-semibold">Image Report</p>
                  </button>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="btn-primary w-full flex items-center justify-center"
                >
                  Continue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </motion.div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="text-2xl font-semibold mb-6">Provide Details</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="input-field"
                      required
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  {reportType === 'text' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description *
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows="6"
                        className="input-field"
                        placeholder="Describe the issue in detail..."
                        required
                      />
                    </div>
                  )}

                  {reportType === 'voice' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Voice Recording
                      </label>
                      <button
                        onClick={handleVoiceRecord}
                        className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 transition-colors"
                      >
                        <Mic className="w-8 h-8 mx-auto mb-2 text-primary-500" />
                        <p className="text-gray-600">Click to record your report</p>
                      </button>
                      {formData.voiceNote && (
                        <p className="text-sm text-green-600 mt-2">✓ Voice note recorded</p>
                      )}
                    </div>
                  )}

                  {reportType === 'image' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Upload Images
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-primary-500" />
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                          id="image-upload"
                        />
                        <label
                          htmlFor="image-upload"
                          className="cursor-pointer text-primary-600 hover:text-primary-700 font-medium"
                        >
                          Click to upload images
                        </label>
                        {formData.images.length > 0 && (
                          <p className="text-sm text-green-600 mt-2">
                            ✓ {formData.images.length} image(s) uploaded
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="Where did this happen?"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date of Incident
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="btn-primary flex-1 flex items-center justify-center"
                  >
                    Review
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="text-2xl font-semibold mb-6">Review Your Report</h2>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <p className="text-sm text-gray-600">Category</p>
                    <p className="font-semibold">{formData.category || 'Not specified'}</p>
                  </div>
                  {formData.description && (
                    <div>
                      <p className="text-sm text-gray-600">Description</p>
                      <p className="font-semibold">{formData.description}</p>
                    </div>
                  )}
                  {formData.location && (
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="font-semibold">{formData.location}</p>
                    </div>
                  )}
                  {formData.date && (
                    <div>
                      <p className="text-sm text-gray-600">Date</p>
                      <p className="font-semibold">{formData.date}</p>
                    </div>
                  )}
                  {formData.images.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-600">Images</p>
                      <p className="font-semibold">{formData.images.length} image(s)</p>
                    </div>
                  )}
                  {formData.voiceNote && (
                    <div>
                      <p className="text-sm text-gray-600">Voice Note</p>
                      <p className="font-semibold">Recorded</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="btn-secondary flex-1"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn-primary flex-1 flex items-center justify-center"
                  >
                    {submitting ? 'Submitting...' : 'Submit Report'}
                    {!submitting && <ArrowRight className="w-5 h-5 ml-2" />}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ReportIssue

