import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { ArrowUpCircle, ArrowDownCircle, Scale, Banknote } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const SummaryCard = ({ title, value, icon: Icon, colorClass }: any) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className={`h-5 w-5 ${colorClass}`} />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{formatCurrency(value)}</div>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const { getFilteredTransactions, accounts } = useApp();
  const filteredTransactions = getFilteredTransactions();

  const totalRevenue = filteredTransactions
    .filter(t => t.type === 'revenue' && t.status === 'confirmed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = filteredTransactions
    .filter(t => t.type === 'expense' && t.status === 'confirmed')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalRevenue - totalExpense;
  
  const totalBalance = accounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <SummaryCard title="Receitas" value={totalRevenue} icon={ArrowUpCircle} colorClass="text-green-500" />
        <SummaryCard title="Despesas" value={totalExpense} icon={ArrowDownCircle} colorClass="text-red-500" />
        <SummaryCard title="Saldo do Período" value={balance} icon={Scale} colorClass="text-indigo-500" />
        <SummaryCard title="Saldo em Contas" value={totalBalance} icon={Banknote} colorClass="text-blue-500" />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Visão Geral</CardTitle>
        </CardHeader>
        <CardContent className="h-96">
          {/* Chart placeholder */}
          <p className="text-center text-muted-foreground h-full flex items-center justify-center">Gráficos serão implementados aqui.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;