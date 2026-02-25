import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../lib/store';

export default function TopUp() {
  const navigate = useNavigate();
  const { user, submitRequest } = useAppStore();

  const [amount, setAmount] = useState('500');
  const [timer, setTimer] = useState(30);
  const [isProcessing, setIsProcessing] = useState(false);
  const [onHold, setOnHold] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  const upiId = "soumyomukherjee0@okicici";
  const name = "CapitalGrid"

  const upiBase = `pa=${upiId}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;

  const gpayLink = `gpay://upi/pay?${upiBase}`;
  const phonepeLink = `phonepe://pay?${upiBase}`;
  const paytmLink = `paytmmp://pay?${upiBase}`;
  const genericUpiLink = `upi://pay?${upiBase}`;

  /* TIMER */
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (isProcessing && timer > 0 && !onHold && !isFailed) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }

    if (timer === 0 && isProcessing && !onHold) {
      setIsFailed(true);
      setTimeout(() => navigate('/'), 3000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isProcessing, timer, onHold, isFailed, navigate]);

  const startPayment = () => {
    setTimer(30);
    setIsFailed(false);
    setOnHold(false);
    setIsProcessing(true);
  };

  const handleCheckStatus = () => {
    if (user) {
      submitRequest(user.email, Number(amount));
      setOnHold(true);
    }
  };

  /* FAILED SCREEN */
  if (isFailed) {
    return (
      <div style={fullPageCenter}>
        <div style={{ fontSize: 70 }}>❌</div>
        <h2 style={{ color: '#ef4444' }}>Payment Failed</h2>
        <p style={{ color: '#666' }}>Redirecting...</p>
      </div>
    );
  }

  /* HOLD SCREEN */
  if (onHold) {
    return (
      <div style={fullPageCenter}>
        <div style={{ fontSize: 60 }}>⏳</div>
        <h2 style={{ marginTop: 20 }}>Payment on Hold</h2>
        <p style={{ color: '#666', textAlign: 'center', padding: '0 40px' }}>
          Thanks! Our team is working and funds will be added shortly.
        </p>
        <button onClick={() => navigate('/')} style={returnBtn}>
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div style={container}>

      {/* HEADER */}
      <div style={{ width: '100%', marginBottom: 25 }}>
        <button onClick={() => navigate(-1)} style={backBtn}>←</button>
        <h1 style={{ margin: '8px 0 0 0' }}>₹{amount}</h1>
        <p style={{ color: '#777', fontSize: 14 }}>Add funds to wallet</p>
      </div>

      {!isProcessing ? (
        <>
          {/* AMOUNT SELECT */}
          <div style={grid}>
            {['500','1000','2000','5000'].map(val => (
              <button
                key={val}
                onClick={() => setAmount(val)}
                style={{
                  ...chip,
                  border: amount === val
                    ? '2px solid #3b82f6'
                    : '1px solid #1a1a1a'
                }}
              >
                ₹{val}
              </button>
            ))}
          </div>

          <button onClick={startPayment} style={primaryBtn}>
            Continue to Payment
          </button>
        </>
      ) : (
        <div style={{ textAlign: 'center' }}>

          {/* QR */}
          <div style={qrBox}>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(genericUpiLink)}`}
              alt="QR"
              style={{ width: 180 }}
            />
          </div>

          {/* UPI BUTTONS */}
          <div style={appRow}>
            <button onClick={() => window.location.href = gpayLink} style={appBtn}>GPay</button>
            <button onClick={() => window.location.href = phonepeLink} style={appBtn}>PhonePe</button>
            <button onClick={() => window.location.href = paytmLink} style={appBtn}>Paytm</button>
          </div>

          <button onClick={() => window.location.href = genericUpiLink} style={secondaryBtn}>
            Open any UPI app
          </button>

          {/* CHECK STATUS */}
          <div onClick={handleCheckStatus} style={statusBox}>
            <p style={{ margin: 0 }}>Check Payment Status</p>
            <p style={{ fontSize: 11, color: '#666', marginTop: 4 }}>
              Click after completing payment in your UPI app
            </p>
          </div>

          {/* TIMER */}
          <div style={{ marginTop: 30 }}>
            <p style={{ color: '#9ca3af' }}>Awaiting confirmation</p>
            <div style={{ fontSize: 42, fontWeight: 700, color: '#3b82f6' }}>
              00:{timer < 10 ? `0${timer}` : timer}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

/* ---------- STYLES ---------- */

const fullPageCenter: React.CSSProperties = {
  height: '100vh',
  background: '#000',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'white'
};

const returnBtn: React.CSSProperties = {
  marginTop: 30,
  background: 'none',
  border: 'none',
  color: '#3b82f6',
  cursor: 'pointer'
};

const container: React.CSSProperties = {
  maxWidth: 430,
  margin: '0 auto',
  background: '#000',
  minHeight: '100vh',
  color: 'white',
  padding: '24px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column'
};

const backBtn: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#888',
  fontSize: 24,
  cursor: 'pointer'
};

const grid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 12,
  margin: '15px 0 30px'
};

const chip: React.CSSProperties = {
  padding: 18,
  borderRadius: 16,
  background: '#0a0a0a',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer'
};

const primaryBtn: React.CSSProperties = {
  width: '100%',
  padding: 18,
  borderRadius: 18,
  background: '#3b82f6',
  color: 'white',
  border: 'none',
  fontWeight: 'bold',
  cursor: 'pointer'
};

const qrBox: React.CSSProperties = {
  padding: 18,
  borderRadius: 20,
  background: '#0a0a0a',
  border: '1px solid #1a1a1a',
  display: 'inline-block',
  marginBottom: 20
};

const appRow: React.CSSProperties = {
  display: 'flex',
  gap: 10,
  justifyContent: 'center',
  flexWrap: 'wrap',
  marginBottom: 15
};

const appBtn: React.CSSProperties = {
  padding: '12px 16px',
  borderRadius: 12,
  background: '#111',
  border: '1px solid #333',
  color: 'white',
  cursor: 'pointer',
  minWidth: 90
};

const secondaryBtn: React.CSSProperties = {
  marginTop: 10,
  padding: 12,
  borderRadius: 12,
  background: '#10b981',
  border: 'none',
  color: 'white',
  cursor: 'pointer'
};

const statusBox: React.CSSProperties = {
  marginTop: 30,
  padding: 20,
  border: '1px solid #333',
  borderRadius: 12,
  cursor: 'pointer'
};