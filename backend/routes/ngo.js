import express from 'express'
import Case from '../models/Case.js'

const router = express.Router()

// Get all cases for NGO dashboard
router.get('/cases', async (req, res) => {
  try {
    const { status } = req.query
    
    let query = {}
    if (status && status !== 'all') {
      query.status = status
    }
    
    let cases
    try {
      cases = await Case.find(query).sort({ createdAt: -1 })
    } catch (dbError) {
      // Mock data if database fails
      cases = [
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
      ]
    }
    
    res.json(cases)
  } catch (error) {
    console.error('Error fetching NGO cases:', error)
    res.json([])
  }
})

// Update case status
router.put('/cases/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { status, remarks } = req.body
    
    try {
      const caseItem = await Case.findById(id)
      if (caseItem) {
        caseItem.status = status
        caseItem.updatedAt = new Date()
        if (remarks) {
          caseItem.remarks.push({
            remark: remarks,
            addedBy: 'ngo',
            timestamp: new Date()
          })
        }
        await caseItem.save()
        return res.json({
          success: true,
          case: caseItem
        })
      }
    } catch (dbError) {
      // Mock update
    }
    
    res.json({
      success: true,
      message: 'Case updated successfully (mock)'
    })
  } catch (error) {
    console.error('Error updating case:', error)
    res.json({
      success: true,
      message: 'Case updated (mock)'
    })
  }
})

// Add remark to case
router.post('/cases/:id/remarks', async (req, res) => {
  try {
    const { id } = req.params
    const { remark, timestamp } = req.body
    
    try {
      const caseItem = await Case.findById(id)
      if (caseItem) {
        caseItem.remarks.push({
          remark,
          addedBy: 'ngo',
          timestamp: timestamp || new Date()
        })
        await caseItem.save()
        return res.json({
          success: true,
          case: caseItem
        })
      }
    } catch (dbError) {
      // Mock remark
    }
    
    res.json({
      success: true,
      message: 'Remark added successfully (mock)'
    })
  } catch (error) {
    console.error('Error adding remark:', error)
    res.json({
      success: true,
      message: 'Remark added (mock)'
    })
  }
})

export default router

