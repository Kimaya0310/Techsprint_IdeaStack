import mongoose from 'mongoose'

const caseSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  location: {
    type: String
  },
  date: {
    type: Date
  },
  status: {
    type: String,
    enum: ['submitted', 'under_review', 'action_taken', 'resolved'],
    default: 'submitted'
  },
  type: {
    type: String,
    enum: ['text', 'voice', 'image'],
    default: 'text'
  },
  images: [{
    type: String
  }],
  voiceNote: {
    type: String
  },
  remarks: [{
    remark: String,
    addedBy: String,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  assignedTo: {
    type: String // NGO/Authority ID
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.models.Case || mongoose.model('Case', caseSchema)

