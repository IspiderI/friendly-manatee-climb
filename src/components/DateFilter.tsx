import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const DateFilter = () => {
  const { selectedYear, setSelectedYear, selectedMonth, setSelectedMonth, transactions } = useApp();

  const yearsWithData = [...new Set(transactions.map(t => t.date?.getFullYear()).filter(Boolean))].sort((a, b) => b - a);
  if (!yearsWithData.includes(new Date().getFullYear())) {
    yearsWithData.unshift(new Date().getFullYear());
  }

  const months = [
    { value: -1, name: 'Todos os Meses' }, { value: 0, name: 'Janeiro' }, { value: 1, name: 'Fevereiro' },
    { value: 2, name: 'Março' }, { value: 3, name: 'Abril' }, { value: 4, name: 'Maio' },
    { value: 5, name: 'Junho' }, { value: 6, name: 'Julho' }, { value: 7, name: 'Agosto' },
    { value: 8, name: 'Setembro' }, { value: 9, name: 'Outubro' }, { value: 10, name: 'Novembro' },
    { value: 11, name: 'Dezembro' }
  ];

  return (
    <div className="flex items-center space-x-2">
      <Select value={String(selectedMonth)} onValueChange={(value) => setSelectedMonth(Number(value))}>
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Mês" />
        </SelectTrigger>
        <SelectContent>
          {months.map(month => (
            <SelectItem key={month.value} value={String(month.value)}>{month.name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={String(selectedYear)} onValueChange={(value) => setSelectedYear(Number(value))}>
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder="Ano" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="-1">Todos os Anos</SelectItem>
          {yearsWithData.map(year => (
            <SelectItem key={year} value={String(year)}>{year}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};