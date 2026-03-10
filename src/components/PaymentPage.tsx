import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Event } from '../types'

export function PaymentPage({
  event,
  onPaymentComplete,
  onCancel,
}: {
  event: Event
  onPaymentComplete: (paymentData: { ticketId: string; paymentId: string }) => void
  onCancel: () => void
}) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'bank'>('card')
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
  })
  const [processing, setProcessing] = useState(false)

  const ticketPrice = event.ticketPrice || 500

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const paymentId = `PAY-${Date.now()}`
    const ticketId = `TICKET-${Date.now()}`

    onPaymentComplete({ ticketId, paymentId })
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Payment</p>
          <h2>Complete Your Purchase</h2>
        </div>
      </div>

      <div className="payment-content" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div className="payment-summary" style={{ 
          background: '#f5f5f5', 
          padding: '1.5rem', 
          borderRadius: '8px', 
          marginBottom: '2rem' 
        }}>
          <h3 style={{ marginTop: 0 }}>Event Details</h3>
          <div className="detail-row">
            <span className="detail-label">Event:</span>
            <span className="detail-value">{event.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Date:</span>
            <span className="detail-value">{event.dateRange}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Location:</span>
            <span className="detail-value">{event.location}</span>
          </div>
          <div className="detail-row" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #ddd' }}>
            <span className="detail-label" style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>Total Amount:</span>
            <span className="detail-value" style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#0066cc' }}>
              ₹{ticketPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="payment-form">
          <label className="field">
            <span>Payment Method</span>
            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'card')}
                  style={{ cursor: 'pointer' }}
                />
                <span>Credit/Debit Card</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'upi')}
                  style={{ cursor: 'pointer' }}
                />
                <span>UPI</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="radio"
                  value="bank"
                  checked={paymentMethod === 'bank'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'bank')}
                  style={{ cursor: 'pointer' }}
                />
                <span>Bank Transfer</span>
              </label>
            </div>
          </label>

          {paymentMethod === 'card' && (
            <>
              <label className="field">
                <span>Card Number</span>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardDetails.cardNumber}
                  onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                  required
                />
              </label>

              <label className="field">
                <span>Cardholder Name</span>
                <input
                  type="text"
                  placeholder="Enter cardholder name"
                  value={cardDetails.cardName}
                  onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                  required
                />
              </label>

              <div className="grid two">
                <label className="field">
                  <span>Expiry Date</span>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardDetails.expiryDate}
                    onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })}
                    required
                  />
                </label>

                <label className="field">
                  <span>CVV</span>
                  <input
                    type="text"
                    placeholder="123"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                    required
                  />
                </label>
              </div>
            </>
          )}

          {paymentMethod === 'upi' && (
            <label className="field">
              <span>UPI ID</span>
              <input
                type="text"
                placeholder="yourname@upi"
                required
              />
            </label>
          )}

          {paymentMethod === 'bank' && (
            <label className="field">
              <span>Account Number</span>
              <input
                type="text"
                placeholder="Enter account number"
                required
              />
            </label>
          )}

          <div className="action-row" style={{ justifyContent: 'flex-start', gap: 12, marginTop: '24px' }}>
            <button type="submit" className="primary" disabled={processing}>
              {processing ? 'Processing...' : `Pay ₹${ticketPrice.toFixed(2)}`}
            </button>
            <button type="button" className="ghost" onClick={onCancel} disabled={processing}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

