import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { collection, onSnapshot, query, Unsubscribe } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { toDateSafe } from '@/lib/utils';

interface AppContextType {
  user: User | null;
  loading: boolean;
  transactions: any[];
  accounts: any[];
  categories: any[];
  goals: any[];
  accountTypes: any[];
  selectedYear: number;
  setSelectedYear: (year: number) => void;
  selectedMonth: number;
  setSelectedMonth: (month: number) => void;
  getFilteredTransactions: () => any[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [accountTypes, setAccountTypes] = useState<any[]>([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setAccounts([]);
      setCategories([]);
      setGoals([]);
      setAccountTypes([]);
      return;
    }

    const collections: { name: keyof AppContextType, setter: Function }[] = [
      { name: 'transactions', setter: setTransactions },
      { name: 'accounts', setter: setAccounts },
      { name: 'categories', setter: setCategories },
      { name: 'goals', setter: setGoals },
      { name: 'accountTypes', setter: setAccountTypes },
    ];

    const unsubscribers: Unsubscribe[] = [];

    collections.forEach(({ name, setter }) => {
      const q = query(collection(db, `users/${user.uid}/${name}`));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map(doc => {
          const docData = doc.data();
          if (docData.date) docData.date = toDateSafe(docData.date);
          if (docData.dueDate) docData.dueDate = toDateSafe(docData.dueDate);
          return { id: doc.id, ...docData };
        });
        setter(data);
      });
      unsubscribers.push(unsubscribe);
    });

    return () => unsubscribers.forEach(unsub => unsub());
  }, [user]);

  const getFilteredTransactions = () => {
    return transactions.filter(t => {
        const date = t.date;
        if (!date) return false;
        const yearMatch = selectedYear === -1 || date.getFullYear() === selectedYear;
        const monthMatch = selectedMonth === -1 || date.getMonth() === selectedMonth;
        return yearMatch && monthMatch;
    });
  };

  const value = {
    user,
    loading,
    transactions,
    accounts,
    categories,
    goals,
    accountTypes,
    selectedYear,
    setSelectedYear,
    selectedMonth,
    setSelectedMonth,
    getFilteredTransactions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};