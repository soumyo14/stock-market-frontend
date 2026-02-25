import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../lib/store';

export default function Dashboard() {
  const { user, funds } = useAppStore();
  const navigate = useNavigate();

  // Encrypts email into a high-tech UID (e.g., SO***@GRD)
  const encryptedUID = user?.email 
    ? `${user.email.substring(0, 2).toUpperCase()}***@GRD` 
    : "GUEST_USER";

  const banks = [
    { name: "HDFC Bank", ticker: "HDFCBANK", color: "#1e3a8a" },
    { name: "SBI Bank", ticker: "SBIN", color: "#0054a6" },
    { name: "ICICI Bank", ticker: "ICICIBANK", color: "#f27121" },
    { name: "Axis Bank", ticker: "AXISBANK", color: "#971237" },
    { name: "Kotak Bank", ticker: "KOTAKBANK", color: "#ed1c24" },
    { name: "IndusInd Bank", ticker: "INDUSINDBK", color: "#6e1d20" },
    { name: "Bank of Baroda", ticker: "BANKBARODA", color: "#f37021" },
    { name: "PNB", ticker: "PNB", color: "#a2192e" },
    { name: "IDFC First", ticker: "IDFCFIRSTB", color: "#922724" },
    { name: "Canara Bank", ticker: "CANBK", color: "#0091d1" }
  ];

  return (
    <div style={pageContainer}>
      {/* HEADER SECTION */}
      <div style={headerSection}>
        <div>
          <h1 style={welcomeText}>Welcome, {user?.name || 'Trader'}</h1>
          <span style={uidBadge}>{encryptedUID}</span>
        </div>
        <div onClick={() => navigate('/profile')} style={avatarCircle}>
          {user?.name?.[0] || 'U'}
        </div>
      </div>

      {/* WALLET SUMMARY CARD */}
      <div style={walletCard}>
        <div style={{ flex: 1 }}>
          <p style={labelSmall}>AVAILABLE CAPITAL</p>
          <h2 style={balanceAmount}>₹{funds.toLocaleString()}</h2>
        </div>
        <button onClick={() => navigate('/topup')} style={addFundsBtn}>
          + DEPOSIT
        </button>
      </div>

      {/* MARKET SECTION */}
      <div style={marketHeader}>
        <h3 style={sectionTitle}>AI Signals <span style={pulseDot}></span></h3>
        <p style={labelSmall}>LIVE MARKET (NSE)</p>
      </div>

      <div style={bankGrid}>
        {banks.map((bank) => (
          <div 
            key={bank.ticker} 
            onClick={() => navigate(`/bank/${bank.ticker}`)}
            style={bankCard}
          >
            <div style={{ ...logoBox, backgroundColor: bank.color }}>
              {bank.ticker.substring(0, 2)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={bankName}>{bank.name}</div>
              <div style={bankTicker}>{bank.ticker}.NS</div>
            </div>
            <div style={aiLabel}>AI ACTIVE</div>
          </div>
        ))}
      </div>

      {/* CSS-in-JS Animations */}
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.5); opacity: 0.5; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/* ---------- PRODUCTION STYLES ---------- */

const pageContainer: React.CSSProperties = {
  maxWidth: '430px', margin: '0 auto', backgroundColor: '#000',
  minHeight: '100vh', padding: '24px', boxSizing: 'border-box',
  fontFamily: '"Inter", sans-serif'
};

const headerSection: React.CSSProperties = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  marginBottom: '25px'
};

const welcomeText: React.CSSProperties = {
  fontSize: '22px', fontWeight: '800', color: '#fff', margin: 0
};

const uidBadge: React.CSSProperties = {
  fontSize: '10px', color: '#3b82f6', fontWeight: 'bold',
  letterSpacing: '1px', background: 'rgba(59, 130, 246, 0.1)',
  padding: '4px 8px', borderRadius: '4px'
};

const avatarCircle: React.CSSProperties = {
  width: '45px', height: '45px', borderRadius: '50%',
  backgroundColor: '#111', border: '1px solid #222',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#3b82f6', fontWeight: 'bold', cursor: 'pointer'
};

const walletCard: React.CSSProperties = {
  background: 'linear-gradient(135deg, #0a0a0a 0%, #111 100%)',
  borderRadius: '24px', padding: '24px', border: '1px solid #1a1a1a',
  display: 'flex', alignItems: 'center', marginBottom: '35px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
};

const labelSmall: React.CSSProperties = {
  fontSize: '10px', color: '#666', fontWeight: 'bold', letterSpacing: '1px', margin: 0
};

const balanceAmount: React.CSSProperties = {
  fontSize: '28px', fontWeight: '800', color: '#10b981', margin: '5px 0 0 0'
};

const addFundsBtn: React.CSSProperties = {
  padding: '12px 20px', borderRadius: '12px', backgroundColor: '#3b82f6',
  color: '#fff', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer'
};

const marketHeader: React.CSSProperties = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
  marginBottom: '20px'
};

const sectionTitle: React.CSSProperties = {
  fontSize: '18px', fontWeight: '800', color: '#fff', margin: 0,
  display: 'flex', alignItems: 'center', gap: '8px'
};

const pulseDot: React.CSSProperties = {
  width: '8px', height: '8px', backgroundColor: '#10b981',
  borderRadius: '50%', animation: 'pulse 2s infinite'
};

const bankGrid: React.CSSProperties = {
  display: 'flex', flexDirection: 'column', gap: '12px'
};

const bankCard: React.CSSProperties = {
  display: 'flex', alignItems: 'center', padding: '16px',
  backgroundColor: '#0a0a0a', borderRadius: '20px',
  border: '1px solid #161616', cursor: 'pointer', transition: '0.2s'
};

const logoBox: React.CSSProperties = {
  width: '45px', height: '45px', borderRadius: '12px',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#fff', fontWeight: '800', fontSize: '14px', marginRight: '15px'
};

const bankName: React.CSSProperties = {
  fontSize: '15px', fontWeight: 'bold', color: '#fff'
};

const bankTicker: React.CSSProperties = {
  fontSize: '11px', color: '#444'
};

const aiLabel: React.CSSProperties = {
  fontSize: '9px', fontWeight: '900', color: '#10b981',
  border: '1px solid #10b981', padding: '4px 8px', borderRadius: '6px'
};