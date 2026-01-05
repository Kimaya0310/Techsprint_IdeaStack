import { useState, useRef, useEffect } from 'react'
import { Send, Mic, FileText, Download, Bot } from 'lucide-react'
import { motion } from 'framer-motion'
import axios from 'axios'

const RightsAssistant = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your Rights Assistant. Ask me anything about your labor rights, workplace safety, or legal protections. I can help you understand your rights in simple language.'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages([...messages, userMessage])
    setInput('')
    setLoading(true)

    try {
      // Mock API call
      const response = await axios.post('/api/rights/chat', {
        message: input,
        history: messages
      })

      // Mock AI response
      const aiResponse = generateMockResponse(input)
      
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
        setLoading(false)
      }, 1000)
    } catch (error) {
      // Fallback to mock response
      const aiResponse = generateMockResponse(input)
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }])
      setLoading(false)
    }
  }

  const generateMockResponse = (question) => {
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

  const handleVoiceInput = () => {
    alert('Voice input feature (mock). In production, this would use Web Speech API for speech-to-text.')
  }

  const handleGenerateComplaint = () => {
    const complaint = `COMPLAINT LETTER

To,
The Labor Commissioner,
[Your District]

Subject: Complaint regarding violation of labor rights

Dear Sir/Madam,

I am writing to file a complaint regarding violations of my labor rights at my workplace.

[Details will be auto-filled based on your conversation]

I request your immediate intervention to address these issues.

Thank you,
[Your Name]
[Date]`

    const blob = new Blob([complaint], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'complaint-letter.txt'
    a.click()
  }

  const quickQuestions = [
    'What are my minimum wage rights?',
    'What should I do if I face workplace harassment?',
    'How many hours can I be asked to work?',
    'What are my rights if I get injured at work?'
  ]

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Rights & Legal Assistant</h1>
              <p className="text-gray-600">Ask questions about your labor rights</p>
            </div>
          </div>

          {/* Quick Questions */}
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-3">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q, index) => (
                <button
                  key={index}
                  onClick={() => setInput(q)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Container */}
          <div className="card p-0 overflow-hidden">
            <div className="bg-primary-500 text-white p-4">
              <h2 className="font-semibold">Chat with Rights Assistant</h2>
            </div>
            
            <div className="h-96 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-primary-500 text-white'
                        : 'bg-white text-gray-800 shadow-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                </motion.div>
              ))}
              
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex space-x-2">
                <button
                  onClick={handleVoiceInput}
                  className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                  title="Voice input"
                >
                  <Mic className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about your rights..."
                  className="flex-1 input-field"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="btn-primary px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Generate Complaint Button */}
          <div className="mt-6 card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-2">Need a formal complaint letter?</h3>
                <p className="text-sm text-gray-600">
                  Generate a legal complaint letter based on your conversation
                </p>
              </div>
              <button
                onClick={handleGenerateComplaint}
                className="btn-secondary flex items-center space-x-2"
              >
                <FileText className="w-5 h-5" />
                <span>Generate Complaint</span>
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default RightsAssistant

