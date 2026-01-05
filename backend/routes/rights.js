import express from 'express'

const router = express.Router()

// Chat endpoint for rights assistant
router.post('/chat', async (req, res) => {
  try {
    const { message, history } = req.body
    
    // In production, this would use an AI service like OpenAI, Anthropic, or a custom NLP model
    // For now, return a mock response
    
    const mockResponse = generateMockResponse(message)
    
    res.json({
      response: mockResponse,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error in chat:', error)
    res.json({
      response: 'I apologize, but I encountered an error. Please try again.',
      timestamp: new Date().toISOString()
    })
  }
})

function generateMockResponse(question) {
  const lowerQuestion = question.toLowerCase()
  
  if (lowerQuestion.includes('wage') || lowerQuestion.includes('salary') || lowerQuestion.includes('payment')) {
    return `According to the Minimum Wages Act, 1948, you are entitled to receive minimum wages as fixed by the government for your occupation. Your employer must pay you on time, and any delay or non-payment is a violation of your rights. You can file a complaint with the labor department if your wages are not paid.`
  }
  
  if (lowerQuestion.includes('safety') || lowerQuestion.includes('accident') || lowerQuestion.includes('injury')) {
    return `Workplace safety is protected under the Factories Act and the Building and Other Construction Workers Act. Your employer must provide a safe working environment, safety equipment, and proper training. If you face an accident, you're entitled to compensation and medical care. Report any safety violations immediately.`
  }
  
  if (lowerQuestion.includes('hours') || lowerQuestion.includes('overtime') || lowerQuestion.includes('working time')) {
    return `As per labor laws, you should not work more than 8-9 hours per day or 48 hours per week. Any work beyond this should be paid as overtime at double the regular rate. Forced overtime without payment is illegal.`
  }
  
  if (lowerQuestion.includes('harassment') || lowerQuestion.includes('abuse') || lowerQuestion.includes('discrimination')) {
    return `Workplace harassment and discrimination are illegal under the Sexual Harassment of Women at Workplace Act and various labor laws. You have the right to a safe, respectful workplace. Report any harassment to your supervisor, HR, or directly to the authorities.`
  }
  
  if (lowerQuestion.includes('leave') || lowerQuestion.includes('holiday') || lowerQuestion.includes('rest')) {
    return `You are entitled to paid leave, including annual leave, sick leave, and public holidays. The exact number of days depends on your employment type and state laws. Your employer cannot deny you reasonable leave requests.`
  }
  
  if (lowerQuestion.includes('complaint') || lowerQuestion.includes('file') || lowerQuestion.includes('report')) {
    return `You can file a complaint with the labor department, file a police complaint for serious violations, or seek help from NGOs and legal aid services. Our platform can help you generate a formal complaint letter. Would you like me to help you create one?`
  }
  
  return `I understand you're asking about "${question}". As a worker, you have fundamental rights protected by Indian labor laws including the right to fair wages, safe working conditions, reasonable working hours, and protection from harassment. Could you provide more specific details about your situation so I can give you more targeted advice?`
}

export default router

