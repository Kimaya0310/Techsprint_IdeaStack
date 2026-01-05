import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  phone: {
    type: String,
    unique: true,
    sparse: true
  },
  name: {
    type: String
  },
  type: {
    type: String,
    enum: ['anonymous', 'verified'],
    required: true
  },
  occupation: {
    type: String
  },
  location: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

export default mongoose.models.User || mongoose.model('User', userSchema)

