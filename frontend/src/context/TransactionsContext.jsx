import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createTransaction, deleteTransaction, getTransactions } from '../api';
import { useAuth } from './AuthContext';
import { furina } from '../utils';

const TransactionsContext = createContext(null);

export function TransactionsProvider({ children }) {
  const { session } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function refresh() {
    if (!session?.token) {
      setTransactions([]);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await getTransactions(session.token);
      setTransactions(result.data || []);
    } catch (err) {
      setError(err.message);
      if (err.status === 401) setTransactions([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, [session?.token]);

  useEffect(() => {
    const income = transactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
    const expense = transactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
    document.title = `Saldo ${furina(income - expense)} | Kas Saku`;
  }, [transactions]);

  async function addTransaction({ type, title, value }) {
    const result = await createTransaction(session.token, { type, title, amount: value });
    setTransactions((current) => [result.data, ...current]);
    return result.data;
  }

  async function removeTransaction(id) {
    await deleteTransaction(session.token, id);
    setTransactions((current) => current.filter((item) => item.id !== id));
  }

  const income = transactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
  const expense = transactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
  const value = useMemo(() => ({
    marin: transactions,
    kaguya: income,
    chika: expense,
    holo: income - expense,
    tohru: addTransaction,
    erza: removeTransaction,
    wendy: (id) => transactions.find((item) => item.id === id),
    loading,
    error,
    refresh,
  }), [transactions, income, expense, loading, error, session?.token]);

  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>;
}

export function useTransactions() {
  const value = useContext(TransactionsContext);
  if (!value) throw new Error('useTransactions harus dipakai di dalam TransactionsProvider');
  return value;
}
