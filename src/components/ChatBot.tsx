import { useState, useRef, useEffect } from 'react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your EventConnect assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSend = async () => {
    if (!input.trim() || isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(userMessage.text)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000)
  }

  const generateBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase()

    // Event-related queries
    if (lowerInput.includes('event') || lowerInput.includes('create event')) {
      return 'To create an event, go to the Dashboard and click "Create event" in the navigation bar. You can add event details, milestones, openings, and assign a team.'
    }

    if (lowerInput.includes('edit event') || lowerInput.includes('update event')) {
      return 'To edit an event, open the event detail page and click the "Edit Event" button. You can update all event information including name, location, date, and ticket price.'
    }

    if (lowerInput.includes('ticket') || lowerInput.includes('buy ticket')) {
      return 'To buy a ticket, open any event detail page and click the "Buy Ticket" button. You can pay using card, UPI, or bank transfer. All prices are in Indian Rupees (₹).'
    }

    // Team-related queries
    if (lowerInput.includes('team') || lowerInput.includes('create team')) {
      return 'To create a team, go to the Dashboard and click "Create team" in the navigation bar. You can add team members, focus area, and recent wins.'
    }

    if (lowerInput.includes('edit team') || lowerInput.includes('update team')) {
      return 'To edit a team, open the team detail page and click the "Edit Team" button. You can update team information, members, and achievements.'
    }

    // General help
    if (lowerInput.includes('help') || lowerInput.includes('how')) {
      return 'I can help you with:\n• Creating and editing events\n• Creating and editing teams\n• Buying tickets\n• Understanding features\n• Navigation help\n\nWhat would you like to know?'
    }

    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
      return 'Hello! I\'m here to help you with EventConnect. You can ask me about events, teams, tickets, or any features of the platform.'
    }

    if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('₹')) {
      return 'Event ticket prices vary by event. Corporate events typically range from ₹2,000 to ₹3,500. University events are usually ₹300 to ₹500. Community events range from ₹150 to ₹800. Check the event detail page for the exact price.'
    }

    if (lowerInput.includes('location') || lowerInput.includes('where')) {
      return 'All events are located in India. You can find the specific location (city and venue) on each event\'s detail page. Events are hosted in major cities like Mumbai, Delhi, Bangalore, Hyderabad, Pune, and Chennai.'
    }

    if (lowerInput.includes('category') || lowerInput.includes('type')) {
      return 'Events are categorized into three types:\n• Corporate: Business conferences and summits\n• University: Campus hackathons and tech fests\n• Community: Maker nights and developer meetups'
    }

    // Default responses
    const defaultResponses = [
      'I understand you\'re asking about that. Could you provide more details?',
      'That\'s a great question! Let me help you with that. Could you be more specific?',
      'I can help you with events, teams, tickets, and more. What specifically would you like to know?',
      'Feel free to ask me about creating events, managing teams, buying tickets, or any other features!',
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            color: 'white',
            fontSize: '24px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          💬
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '380px',
            height: '600px',
            maxHeight: '80vh',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1001,
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '16px' }}>EventConnect Assistant</div>
              <div style={{ fontSize: '12px', opacity: 0.9 }}>AI-powered help</div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(255, 255, 255, 0.2)',
                border: 'none',
                color: 'white',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                cursor: 'pointer',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: '#f8f9fa',
            }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  display: 'flex',
                  justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '75%',
                    padding: '12px 16px',
                    borderRadius: message.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    background: message.sender === 'user' 
                      ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                      : 'white',
                    color: message.sender === 'user' ? 'white' : '#333',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '16px 16px 16px 4px',
                    background: 'white',
                    color: '#666',
                    fontStyle: 'italic',
                  }}
                >
                  Typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            style={{
              padding: '16px',
              background: 'white',
              borderTop: '1px solid #e0e0e0',
              display: 'flex',
              gap: '8px',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isTyping}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: '1px solid #e0e0e0',
                borderRadius: '24px',
                fontSize: '14px',
                outline: 'none',
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              style={{
                padding: '12px 20px',
                background: input.trim() && !isTyping
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : '#ccc',
                color: 'white',
                border: 'none',
                borderRadius: '24px',
                cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
                fontSize: '14px',
                fontWeight: '600',
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  )
}







