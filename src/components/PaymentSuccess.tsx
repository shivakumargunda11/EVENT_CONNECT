import type { Event } from '../types'

export function PaymentSuccess({
  event,
  ticketId,
  paymentId,
  ticketPrice,
  onBack,
}: {
  event: Event
  ticketId: string
  paymentId: string
  ticketPrice: number
  onBack: () => void
}) {
  const downloadReceipt = (format: 'pdf' | 'json' | 'csv') => {
    if (format === 'pdf') {
      const printWindow = window.open('', '_blank')
      if (!printWindow) return

      const content = `
        <!DOCTYPE html>
        <html>
          <head>
            <title>Payment Receipt - ${event.name}</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                text-align: center;
                border-bottom: 2px solid #0066cc;
                padding-bottom: 20px;
                margin-bottom: 30px;
              }
              .header h1 {
                color: #0066cc;
                margin: 0;
              }
              .receipt-section {
                margin-bottom: 25px;
              }
              .receipt-section h2 {
                color: #333;
                border-bottom: 1px solid #ddd;
                padding-bottom: 10px;
              }
              .detail-row {
                display: flex;
                justify-content: space-between;
                padding: 8px 0;
                border-bottom: 1px dotted #ddd;
              }
              .detail-label {
                font-weight: bold;
                color: #666;
              }
              .detail-value {
                color: #333;
              }
              .total {
                background: #f5f5f5;
                padding: 15px;
                border-radius: 5px;
                margin-top: 20px;
              }
              .total .amount {
                font-size: 1.5em;
                font-weight: bold;
                color: #0066cc;
              }
              .footer {
                margin-top: 40px;
                padding-top: 20px;
                border-top: 2px solid #ddd;
                text-align: center;
                color: #666;
                font-size: 0.9em;
              }
              .status {
                display: inline-block;
                background: #28a745;
                color: white;
                padding: 5px 15px;
                border-radius: 20px;
                font-weight: bold;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>EventConnect</h1>
              <p>Payment Receipt</p>
            </div>

            <div class="receipt-section">
              <h2>Payment Information</h2>
              <div class="detail-row">
                <span class="detail-label">Payment ID:</span>
                <span class="detail-value">${paymentId}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Ticket ID:</span>
                <span class="detail-value">${ticketId}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Payment Date:</span>
                <span class="detail-value">${new Date().toLocaleString()}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="status">Completed</span></span>
              </div>
            </div>

            <div class="receipt-section">
              <h2>Event Details</h2>
              <div class="detail-row">
                <span class="detail-label">Event Name:</span>
                <span class="detail-value">${event.name}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${event.dateRange}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Location:</span>
                <span class="detail-value">${event.location}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Category:</span>
                <span class="detail-value">${event.category}</span>
              </div>
            </div>

            <div class="receipt-section">
              <h2>Event Ticket</h2>
              <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; margin: 15px 0; border: 2px dashed rgba(255, 255, 255, 0.3);">
                <div style="text-align: center; margin-bottom: 15px;">
                  <div style="font-size: 0.9em; opacity: 0.9; margin-bottom: 5px;">EVENT TICKET</div>
                  <div style="font-size: 1.5em; font-weight: bold; margin-bottom: 5px;">${event.name}</div>
                  <div style="font-size: 0.85em; opacity: 0.9;">Ticket ID: ${ticketId}</div>
                </div>
                <div style="border-top: 1px dashed rgba(255, 255, 255, 0.3); padding-top: 15px; display: flex; flex-direction: column; gap: 10px;">
                  <div style="display: flex; justify-content: space-between; font-size: 0.95em;">
                    <span style="opacity: 0.9;">Date:</span>
                    <span style="font-weight: 600;">${event.dateRange}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.95em;">
                    <span style="opacity: 0.9;">Location:</span>
                    <span style="font-weight: 600;">${event.location}</span>
                  </div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.95em;">
                    <span style="opacity: 0.9;">Category:</span>
                    <span style="font-weight: 600; text-transform: capitalize;">${event.category}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="total">
              <div class="detail-row">
                <span class="detail-label">Total Amount Paid:</span>
                <span class="amount">₹${ticketPrice.toFixed(2)}</span>
              </div>
            </div>

            <div class="footer">
              <p>Thank you for your purchase!</p>
              <p>This is a computer-generated receipt. No signature required.</p>
              <p>EventConnect - Connecting Events, People, and Opportunities</p>
            </div>
          </body>
        </html>
      `

      printWindow.document.write(content)
      printWindow.document.close()
      printWindow.print()
    } else if (format === 'json') {
      const paymentData = {
        paymentId,
        ticket: {
          ticketId,
          eventName: event.name,
          date: event.dateRange,
          location: event.location,
          category: event.category,
        },
        event: {
          name: event.name,
          date: event.dateRange,
          location: event.location,
          category: event.category,
        },
        payment: {
          amount: ticketPrice,
          currency: 'INR',
          date: new Date().toISOString(),
          status: 'completed',
        },
      }
      
      const dataStr = JSON.stringify(paymentData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `payment-receipt-${paymentId}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } else if (format === 'csv') {
      const csvData = [
        ['Payment ID', 'Ticket ID', 'Event Name', 'Date', 'Location', 'Amount', 'Payment Date', 'Status'],
        [
          paymentId,
          ticketId,
          event.name,
          event.dateRange,
          event.location,
          `₹${ticketPrice.toFixed(2)}`,
          new Date().toISOString(),
          'Completed'
        ]
      ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
      
      const dataBlob = new Blob([csvData], { type: 'text/csv' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `payment-receipt-${paymentId}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Payment Successful</p>
          <h2>Your ticket has been confirmed!</h2>
        </div>
      </div>

      <div className="payment-success-content" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ 
          background: '#d4edda', 
          border: '2px solid #28a745', 
          borderRadius: '50%', 
          width: '100px', 
          height: '100px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          margin: '2rem auto',
          fontSize: '3rem',
          color: '#28a745'
        }}>
          ✓
        </div>

        <h3 style={{ color: '#28a745', marginBottom: '1rem' }}>Payment Completed Successfully</h3>
        
        {/* Event Ticket */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '2rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          border: '2px dashed rgba(255, 255, 255, 0.3)',
          position: 'relative',
          maxWidth: '500px',
          margin: '0 auto 2rem'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem' }}>EVENT TICKET</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{event.name}</div>
            <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>Ticket ID: {ticketId}</div>
          </div>
          <div style={{ 
            borderTop: '1px dashed rgba(255, 255, 255, 0.3)', 
            paddingTop: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
              <span style={{ opacity: 0.9 }}>Date:</span>
              <span style={{ fontWeight: '600' }}>{event.dateRange}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
              <span style={{ opacity: 0.9 }}>Location:</span>
              <span style={{ fontWeight: '600' }}>{event.location}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
              <span style={{ opacity: 0.9 }}>Category:</span>
              <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>{event.category}</span>
            </div>
          </div>
        </div>

        <div style={{ 
          background: '#f5f5f5', 
          padding: '1.5rem', 
          borderRadius: '8px', 
          marginBottom: '2rem',
          textAlign: 'left'
        }}>
          <div className="detail-row">
            <span className="detail-label">Payment ID:</span>
            <span className="detail-value">{paymentId}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Amount Paid:</span>
            <span className="detail-value" style={{ fontWeight: 'bold', color: '#0066cc' }}>
              ₹{ticketPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Your payment receipt has been generated. You can download it in your preferred format.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <button 
            className="primary" 
            onClick={() => downloadReceipt('pdf')}
          >
            Download PDF
          </button>
          <button 
            className="primary" 
            onClick={() => downloadReceipt('json')}
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
          >
            Download JSON
          </button>
          <button 
            className="primary" 
            onClick={() => downloadReceipt('csv')}
            style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}
          >
            Download CSV
          </button>
        </div>

        <button className="primary" onClick={onBack} style={{ marginTop: '1rem' }}>
          View My Events
        </button>
      </div>
    </div>
  )
}

