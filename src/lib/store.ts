import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/* ---------- TYPES ---------- */

interface User {
  name: string;
  email: string;
}

interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'BUY' | 'SELL';
  amount: number;
  label: string;
  date: string;
  ts: number;
}

interface TopUpRequest {
  id: string;
  email: string;
  amount: number;
  status: 'PENDING' | 'APPROVED';
  timestamp: string;
}

interface AppState {
  user: User | null;
  funds: number;
  holdings: Record<string, number>;

  transactions: Transaction[];
  requests: TopUpRequest[];

  setUser: (user: User | null) => void;

  submitRequest: (email: string, amount: number) => void;
  addFunds: (amount: number, userEmail: string) => void;

  executeTrade: (
    ticker: string,
    qty: number,
    price: number,
    type: 'BUY' | 'SELL'
  ) => boolean;
}

/* ---------- HELPERS ---------- */

const newTx = (
  type: Transaction['type'],
  amount: number,
  label: string
): Transaction => ({
  id: crypto.randomUUID(),
  type,
  amount,
  label,
  date: new Date().toISOString(),
  ts: Date.now()
});

/* ---------- STORE ---------- */

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      funds: 100000,
      holdings: {},

      transactions: [
        newTx('DEPOSIT', 100000, 'Initial Capital')
      ],

      requests: [],

      /* LOGIN / LOGOUT */
      setUser: (user) => set({ user }),

      /* USER REQUESTS TOP-UP */
      submitRequest: (email, amount) => {
        if (!email || amount <= 0) return;

        set((state) => ({
          requests: [
            {
              id: crypto.randomUUID(),
              email,
              amount,
              status: 'PENDING',
              timestamp: new Date().toISOString()
            },
            ...state.requests
          ]
        }));
      },

      /* ADMIN ADDS FUNDS */
      addFunds: (amount, userEmail) => {
        if (amount <= 0) return;

        set((state) => {
          const txn = newTx('DEPOSIT', amount, 'Wallet Top-up');

          const hasRequest = state.requests.some(
            r => r.email === userEmail && r.amount === amount
          );

          return {
            funds: state.funds + amount,
            transactions: [txn, ...state.transactions],

            requests: hasRequest
              ? state.requests.filter(
                  r => !(r.email === userEmail && r.amount === amount)
                )
              : state.requests
          };
        });
      },

      /* TRADING */
      executeTrade: (ticker, qty, price, type) => {
        if (qty <= 0 || price <= 0) return false;

        const { funds, holdings, transactions } = get();
        const total = qty * price;

        if (type === 'BUY') {
          if (funds < total) return false;

          set({
            funds: funds - total,
            holdings: {
              ...holdings,
              [ticker]: (holdings[ticker] || 0) + qty
            },
            transactions: [
              newTx('BUY', total, `${ticker} Buy`),
              ...transactions
            ]
          });

        } else {
          const current = holdings[ticker] || 0;
          if (current < qty) return false;

          const updated = { ...holdings };
          if (current === qty) delete updated[ticker];
          else updated[ticker] = current - qty;

          set({
            funds: funds + total,
            holdings: updated,
            transactions: [
              newTx('SELL', total, `${ticker} Sell`),
              ...transactions
            ]
          });
        }

        return true;
      },

    }),
    {
      name: 'capitalgrid-storage',
      version: 5
    }
  )
);