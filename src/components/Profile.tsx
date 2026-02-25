import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../lib/store';

export default function Profile() {
  const { user, funds, holdings, transactions, setUser } = useAppStore();
  const navigate = useNavigate();

  if (!user) return null;

  const logout = () => {
    setUser(null);
    navigate('/signup');
  };

  const hardRefresh = () => {
    window.location.reload();
  };

  return (
    <div style={container}>

      {/* HEADER */}
      <div style={header}>
        <button onClick={() => navigate('/')} style={backBtn}>←</button>

        <div style={profileInfo}>
          <h2 style={{ fontSize: '18px', margin: 0 }}>{user.name}</h2>
          <p style={{ fontSize: '12px', color: '#666', margin: 0 }}>{user.email}</p>
        </div>

        <div style={headerActions}>
          <button onClick={hardRefresh} style={refreshBtn}>⟳</button>
          <button onClick={logout} style={logoutBtn}>Logout</button>
        </div>
      </div>

      {/* WALLET */}
      <div style={wallet}>
        <p style={walletLabel}>AVAILABLE CAPITAL</p>
        <h3 style={walletAmount}>₹{funds.toLocaleString()}</h3>

        <button onClick={() => navigate('/topup')} style={topupBtn}>
          + Add Funds
        </button>
      </div>

      {/* TRANSACTION HISTORY */}
      <div style={{ padding: '20px' }}>
        <h4 style={sectionTitle}>TRANSACTION HISTORY</h4>

        <div style={historyList}>
          {transactions.length === 0 ? (
            <p style={{ color:'#444', textAlign:'center' }}>No history found.</p>
          ) : (
            transactions.map(txn => (
              <div key={txn.id} style={historyItem}>
                <div>
                  <span style={{ fontWeight: 'bold', display: 'block' }}>
                    {txn.label}
                  </span>
                  <span style={{ fontSize: '10px', color: '#444' }}>
                    {new Date(txn.date).toLocaleString()}
                  </span>
                </div>

                <span style={{
                  color:
                    txn.type === 'DEPOSIT' || txn.type === 'SELL'
                      ? '#10b981'
                      : '#ef4444',
                  fontWeight: 'bold'
                }}>
                  {(txn.type === 'DEPOSIT' || txn.type === 'SELL') ? '+' : '-'}
                  ₹{txn.amount.toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* HOLDINGS */}
      <div style={{ padding: '20px' }}>
        <h4 style={sectionTitle}>ACTIVE HOLDINGS</h4>

        <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
          {Object.entries(holdings || {}).map(([ticker, qty]) => qty > 0 && (
            <div key={ticker} style={holdingCard}>
              <div>
                <span style={{ fontWeight:'bold', display:'block' }}>{ticker}</span>
                <span style={{ fontSize:'11px', color:'#666' }}>{qty} Shares</span>
              </div>

              <button
                onClick={() => navigate(`/bank/${ticker}`)}
                style={tradeBtn}
              >
                Trade
              </button>
            </div>
          ))}
        </div>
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
  fontFamily: 'sans-serif',
  paddingBottom: '40px'
};

const header: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  padding: '16px',
  borderBottom: '1px solid #111'
};

const backBtn: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: 'white',
  fontSize: '22px',
  cursor: 'pointer'
};

const profileInfo: React.CSSProperties = {
  marginLeft: '12px',
  flex: 1,
  minWidth: 0
};

const headerActions: React.CSSProperties = {
  display: 'flex',
  gap: '6px'
};

const refreshBtn: React.CSSProperties = {
  background: '#111',
  border: '1px solid #333',
  color: 'white',
  padding: '6px 10px',
  borderRadius: '8px',
  fontSize: '14px',
  cursor: 'pointer'
};

const logoutBtn: React.CSSProperties = {
  background: '#ef4444',
  border: 'none',
  color: 'white',
  padding: '6px 12px',
  borderRadius: '8px',
  fontSize: '12px',
  cursor: 'pointer'
};

const wallet: React.CSSProperties = {
  padding: '30px 20px',
  textAlign: 'center',
  background: 'linear-gradient(to bottom, #0a0a0a, #000)'
};

const walletLabel: React.CSSProperties = {
  color: '#9ca3af',
  fontSize: '12px',
  letterSpacing: '1px'
};

const walletAmount: React.CSSProperties = {
  fontSize: '36px',
  fontWeight: 'bold',
  margin: '10px 0'
};

const topupBtn: React.CSSProperties = {
  marginTop: '15px',
  padding: '12px 24px',
  borderRadius: '12px',
  backgroundColor: '#3b82f6',
  color: 'white',
  border: 'none',
  fontWeight: 'bold',
  fontSize: '14px',
  cursor: 'pointer'
};

const sectionTitle: React.CSSProperties = {
  fontSize: '14px',
  color: '#3b82f6',
  letterSpacing: '1px',
  marginBottom: '15px'
};

const historyList: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  maxHeight: '260px',
  overflowY: 'auto'
};

const historyItem: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px',
  backgroundColor: '#0a0a0a',
  borderRadius: '12px',
  border: '1px solid #111'
};

const holdingCard: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  padding: '18px',
  backgroundColor: '#0a0a0a',
  borderRadius: '16px',
  border: '1px solid #1a1a1a'
};

const tradeBtn: React.CSSProperties = {
  backgroundColor: '#111',
  border: '1px solid #333',
  color: 'white',
  borderRadius: '8px',
  padding: '6px 12px',
  fontSize: '12px'
};