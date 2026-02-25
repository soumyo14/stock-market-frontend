import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useAppStore } from '../lib/store';

interface StockPoint {
  date: string;
  price: number;
}

export default function BankDetails() {
  const { ticker } = useParams<{ ticker: string }>();
  const navigate = useNavigate();
  const { funds, executeTrade } = useAppStore();

  const [data, setData] = useState<StockPoint[]>([]);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<'idle' | 'success' | 'sold'>('idle');
  const [qty, setQty] = useState(1);

  /* ---------------- FETCH DATA ---------------- */
  const fetchedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!ticker) return;

    // Prevent duplicate fetch for same ticker (useRef guard)
    if (fetchedRef.current === ticker) return;
    fetchedRef.current = ticker;

    const fetchData = async () => {
      try {
        setLoading(true);
      
        const histRes = await fetch(`http://127.0.0.1:8000/history?bank=${ticker}`);
        const histData = await histRes.json();

        const predRes = await fetch(`http://127.0.0.1:8000/predict?bank=${ticker}`);
        const predData = await predRes.json();

        if (histData?.close && histData?.dates) {
          const formatted = histData.dates.map((d: string, i: number) => ({
            // Format date for X-Axis visibility
            date: d.split(' ')[0],
            price: parseFloat(histData.close[i].toFixed(2))
          })).slice(-20); // Show last 20 points for better density

          setData(formatted);
          setPrediction(predData?.predicted_price ?? null);
        }

      } catch (err) {
        console.error("Fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [ticker]);

  /* ---------------- TRADE LOGIC ---------------- */
  const handleTrade = (type: 'BUY' | 'SELL') => {
    if (!ticker || data.length === 0) return;

    const currentPrice = data[data.length - 1]?.price;
    if (!currentPrice || isNaN(currentPrice)) return;

    const totalAmount = qty * currentPrice;

    if (type === 'BUY' && funds < totalAmount) {
      alert("Insufficient Funds!");
      return;
    }

    const success = executeTrade(ticker, qty, currentPrice, type);

    if (success) {
      setStatus(type === 'BUY' ? 'success' : 'sold');
      setQty(1);
      setTimeout(() => setStatus('idle'), 2000);
    } else {
      alert(
        type === 'SELL'
          ? `Not enough shares to sell ${qty} units!`
          : "Trade failed"
      );
    }
  };

  if (loading) {
    return (
      <div style={{ background: '#000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
        Analyzing Market Signals...
      </div>
    );
  }

  const currentPrice = data[data.length - 1]?.price || 0;
  const isBullish = prediction && prediction > currentPrice;
  const totalAmount = qty * currentPrice;
  const canAfford = funds >= totalAmount;

  return (
    <div style={{ maxWidth: '430px', margin: '0 auto', background: '#000', minHeight: '100vh', color: 'white', fontFamily: 'sans-serif', position: 'relative', paddingBottom: '170px' }}>

      {/* SUCCESS OVERLAY */}
      {status !== 'idle' && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.95)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>
            {status === 'success' ? '✅' : '🔴'}
          </div>
          <h2>{status === 'success' ? 'ORDER EXECUTED' : 'STOCK SOLD'}</h2>
          <p style={{ color: '#888' }}>Remaining: ₹{funds.toLocaleString()}</p>
        </div>
      )}

      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '20px', gap: '12px' }}>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'white', fontSize: '22px', cursor: 'pointer' }}>←</button>
        <h1 style={{ margin: 0 }}>{ticker}</h1>
      </div>

      {/* PRICE INFO */}
      <div style={{ padding: '0 20px 30px' }}>
        <div style={{ fontSize: '36px', fontWeight: 'bold' }}>₹{currentPrice.toFixed(2)}</div>
        <div style={{ fontSize: '14px', marginTop: '6px', color: '#666' }}>
          AI Target: 
          <span style={{ color: isBullish ? '#10b981' : '#ef4444', marginLeft: '6px', fontWeight: 'bold' }}>
            ₹{prediction?.toFixed(2)}
          </span>
        </div>
      </div>

      {/* CHART SECTION */}
      <div style={{ width: '100%', height: '300px', marginBottom: '20px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1a1a1a" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#444', fontSize: 10 }}
              minTickGap={30}
            />
            <YAxis 
              domain={['auto', 'auto']} 
              orientation="right" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#444', fontSize: 10 }} 
            />
            <Tooltip 
              contentStyle={{ background: '#111', border: '1px solid #333', borderRadius: '8px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#3b82f6" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorPrice)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* AI SIGNAL CARD */}
      <div style={{ padding: '0 20px' }}>
        <div style={{ background: '#0a0a0a', padding: '18px', borderRadius: '16px', border: '1px solid #1a1a1a' }}>
          <div style={{ fontSize: '10px', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' }}>AI Detection Status</div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', marginTop: '8px', color: isBullish ? '#10b981' : '#ef4444' }}>
            {isBullish ? 'BULLISH TREND DETECTED' : 'WEAK MOMENTUM'}
          </div>
        </div>
      </div>

      {/* TRADING BAR */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '430px', padding: '20px', background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(10px)', borderTop: '1px solid #1a1a1a', zIndex: 50 }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
          <div>
            <div style={{ fontSize: '10px', color: '#666' }}>Funds</div>
            <div style={{ fontWeight: 'bold' }}>₹{funds.toLocaleString()}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '10px', color: '#666' }}>Order Value</div>
            <div style={{ fontWeight: 'bold', color: canAfford ? '#3b82f6' : '#ef4444' }}>₹{totalAmount.toLocaleString()}</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '25px', marginBottom: '18px' }}>
          <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#111', border: '1px solid #333', color: 'white', cursor: 'pointer' }}>−</button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{qty}</div>
            <div style={{ fontSize: '10px', color: '#555' }}>Shares</div>
          </div>
          <button onClick={() => setQty(q => q + 1)} style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#111', border: '1px solid #333', color: 'white', cursor: 'pointer' }}>+</button>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => handleTrade('BUY')}
            disabled={!canAfford}
            style={{ flex: 1, padding: '18px', borderRadius: '16px', border: 'none', background: canAfford ? '#10b981' : '#1a1a1a', color: canAfford ? 'white' : '#444', fontWeight: 'bold', cursor: canAfford ? 'pointer' : 'not-allowed' }}>
            {canAfford ? 'BUY' : 'LOW FUNDS'}
          </button>
          <button
            onClick={() => handleTrade('SELL')}
            style={{ flex: 1, padding: '18px', borderRadius: '16px', border: 'none', background: '#ef4444', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
            SELL
          </button>
        </div>
      </div>
    </div>
  );
}