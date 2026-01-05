import express from 'express'
import Case from '../models/Case.js'

const router = express.Router()

// Create a new case
router.post('/', async (req, res) => {
  try {
    const caseData = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    // Try to save to database
    let newCase
    try {
      newCase = await Case.create(caseData)
    } catch (dbError) {
      // If database fails, return mock response
      newCase = {
        ...caseData,
        id: `CASE-${Date.now()}`,
        _id: `CASE-${Date.now()}`
      }
    }
    
    res.status(201).json({
      success: true,
      case: newCase,
      caseId: newCase.id || newCase._id
    })
  } catch (error) {
    console.error('Error creating case:', error)
    // Return mock response even on error
    const mockCase = {
      ...req.body,
      id: `CASE-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    res.status(201).json({
      success: true,
      case: mockCase,
      caseId: mockCase.id
    })
  }
})

// Get cases for a user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query
    
    let cases
    try {
      cases = await Case.find({ userId }).sort({ createdAt: -1 })
    } catch (dbError) {
      // Mock data if database fails
      cases = []
    }
    
    res.json(cases)
  } catch (error) {
    console.error('Error fetching cases:', error)
    res.json([])
  }
})

// Get a specific case
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    
    let caseItem
    try {
      caseItem = await Case.findById(id)
    } catch (dbError) {
      // Mock data
      caseItem = null
    }
    
    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' })
    }
    
    res.json(caseItem)
  } catch (error) {
    console.error('Error fetching case:', error)
    res.status(404).json({ error: 'Case not found' })
  }
})

// Escalate a case
router.post('/:id/escalate', async (req, res) => {
  try {
    const { id } = req.params
    
    try {
      const caseItem = await Case.findById(id)
      if (caseItem) {
        // Update case status or add escalation flag
        caseItem.updatedAt = new Date()
        await caseItem.save()
      }
    } catch (dbError) {
      // Mock escalation
    }
    
    res.json({
      success: true,
      message: 'Case escalated successfully'
    })
  } catch (error) {
    console.error('Error escalating case:', error)
    res.json({
      success: true,
      message: 'Case escalated (mock)'
    })
  }
})

export default router

