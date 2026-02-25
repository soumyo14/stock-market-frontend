import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAppStore } from "./lib/store";

// Components
import Dashboard from "./components/Dashboard";
import BankDetails from "./components/BankDetails";
import Signup from "./components/Signup";
import Profile from "./components/Profile";
import TopUp from "./components/Topup";
import AdminPanel from "./components/AdminPanel";

// Splash Screen Component
const SplashScreen = () => (
  <div style={{
    height: '100vh', width: '100vw', backgroundColor: '#000',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden', position: 'fixed', top: 0, left: 0, zIndex: 1000
  }}>
    <h1 style={{ 
      fontSize: '42px', fontWeight: '800', color: '#fff', margin: 0,
      animation: 'glow 1.8s ease-in-out' 
    }}>CapitalGrid</h1>
    <p style={{ color: '#3b82f6', fontSize: '14px', letterSpacing: '2px', marginTop: '10px' }}>
      𝙗𝙪𝙞𝙡𝙙 𝙗𝙮 𝙨𝙤𝙪𝙢𝙮𝙤
    </p>
    <style>{`
      @keyframes glow {
        0% { opacity: 0; transform: scale(0.9); }
        50% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(1.1); }
      }
    `}</style>
  </div>
);

function App() {
  const { user } = useAppStore();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    // Show splash for 1.8 seconds on every refresh
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // 1. Show Splash Screen first on every refresh
  if (isInitialLoad) {
    return <SplashScreen />;
  }

  return (
    <Router>
      <div style={{ backgroundColor: '#000', minHeight: '100vh' }}>
        <Routes>
          {/* 2. Login Logic: If no user, force Signup. If user exists, go to Dashboard */}
          <Route 
            path="/signup" 
            element={!user ? <Signup /> : <Navigate to="/" />} 
          />
          
          <Route 
            path="/" 
            element={user ? <Dashboard /> : <Navigate to="/signup" />} 
          />

          {/* 3. Protected Routes: Only accessible if logged in */}
          <Route 
            path="/bank/:ticker" 
            element={user ? <BankDetails /> : <Navigate to="/signup" />} 
          />
          
          <Route 
            path="/profile" 
            element={user ? <Profile /> : <Navigate to="/signup" />} 
          />
          
          <Route 
            path="/topup" 
            element={user ? <TopUp /> : <Navigate to="/signup" />} 
          />

          {/* 4. Secret Admin Route */}
          <Route 
            path="/admin-control-grid" 
            element={<AdminPanel />} 
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;