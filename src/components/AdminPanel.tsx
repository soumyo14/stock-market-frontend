import { useState } from 'react';
import { useAppStore } from '../lib/store';
import { useNavigate } from 'react-router-dom';

export default function AdminPanel() {
  const { requests, addFunds } = useAppStore();
  const navigate = useNavigate();

  const [processingId, setProcessingId] = useState<string | null>(null);
  const [manualEmail, setManualEmail] = useState('');
  const [manualAmount, setManualAmount] = useState('');

  /* ---------- APPROVE REQUEST ---------- */
  const approve = (id: string, email: string, amount: number) => {
    setProcessingId(id);

    setTimeout(() => {
      addFunds(amount, email);
      setProcessingId(null);
      alert(`Approved ₹${amount} for ${email}`);
    }, 250);
  };

  /* ---------- MANUAL CREDIT ---------- */
  const manualCredit = () => {
    const amount = Number(manualAmount);

    if (!manualEmail || !amount || amount <= 0) {
      alert('Enter valid email and amount');
      return;
    }

    addFunds(amount, manualEmail);
    alert(`Manual credit: ₹${amount} added to ${manualEmail}`);

    setManualEmail('');
    setManualAmount('');
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <div style={header}>
        <button onClick={() => navigate('/')} style={backBtn}>←</button>
        <h1 style={title}>Admin Control</h1>
      </div>

      {/* REQUESTS */}
      <h2 style={sectionLabel}>PENDING TOP-UP REQUESTS</h2>

      {requests.length === 0 ? (
        <p style={emptyText}>No pending requests.</p>
      ) : (
        requests.map(req => (
          <div key={req.id} style={card}>
            
            <div style={{ marginBottom: 10 }}>
              <span style={labelBlue}>USER EMAIL</span>
              <div style={value}>{req.email}</div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <span style={labelGreen}>REQUESTED AMOUNT</span>
              <div style={amountValue}>₹{req.amount}</div>
            </div>

            <button
              disabled={processingId === req.id}
              onClick={() => approve(req.id, req.email, req.amount)}
              style={{
                ...approveBtn,
                opacity: processingId === req.id ? 0.6 : 1
              }}
            >
              {processingId === req.id ? "Processing..." : `Approve ₹${req.amount}`}
            </button>

          </div>
        ))
      )}

      {/* MANUAL CREDIT SECTION */}
      <h2 style={{ ...sectionLabel, marginTop: 30 }}>MANUAL TOP-UP</h2>

      <div style={card}>
        <input
          placeholder="User Email"
          value={manualEmail}
          onChange={(e) => setManualEmail(e.target.value)}
          style={input}
        />

        <input
          placeholder="Amount ₹"
          type="number"
          value={manualAmount}
          onChange={(e) => setManualAmount(e.target.value)}
          style={input}
        />

        <button onClick={manualCredit} style={approveBtn}>
          Add Funds Manually
        </button>
      </div>

    </div>
  );
}

/* ---------- STYLES ---------- */

const container: React.CSSProperties = {
  maxWidth: '430px',
  margin: '0 auto',
  backgroundColor: '#000',
  minHeight: '100vh',
  color: 'white',
  padding: '20px',
  fontFamily: 'sans-serif'
};

const header: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '15px',
  marginBottom: '30px'
};

const backBtn: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#666',
  fontSize: '24px',
  cursor: 'pointer'
};

const title: React.CSSProperties = {
  color: '#3b82f6',
  margin: 0
};

const sectionLabel: React.CSSProperties = {
  fontSize: '14px',
  color: '#666',
  marginBottom: '15px'
};

const emptyText: React.CSSProperties = {
  color: '#333',
  textAlign: 'center',
  marginTop: '40px'
};

const card: React.CSSProperties = {
  backgroundColor: '#0a0a0a',
  padding: '20px',
  borderRadius: '16px',
  border: '1px solid #1a1a1a',
  marginBottom: '15px'
};

const input: React.CSSProperties = {
  width: '100%',
  padding: '12px',
  marginBottom: '12px',
  borderRadius: '8px',
  border: '1px solid #333',
  background: '#000',
  color: 'white',
  boxSizing: 'border-box'
};

const labelBlue: React.CSSProperties = {
  fontSize: '12px',
  color: '#3b82f6'
};

const labelGreen: React.CSSProperties = {
  fontSize: '12px',
  color: '#10b981'
};

const value: React.CSSProperties = {
  fontWeight: 'bold'
};

const amountValue: React.CSSProperties = {
  fontSize: '24px',
  fontWeight: 'bold'
};

const approveBtn: React.CSSProperties = {
  width: '100%',
  padding: '15px',
  borderRadius: '12px',
  backgroundColor: '#10b981',
  color: 'white',
  border: 'none',
  fontWeight: 'bold',
  cursor: 'pointer'
};
