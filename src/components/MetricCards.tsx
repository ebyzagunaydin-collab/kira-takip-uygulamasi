'use client';

import React, { useState, useEffect } from 'react';
import { DollarSign, Calculator, Building, TrendingUp } from 'lucide-react';

interface MetricCardsProps {
  totalMonthlyRent: number;
  properties: Array<{
    newRent: number;
  }>;
  expenses: {
    tadilat: number;
    aidat: number;
    vergi: number;
    diger: number;
  };
}

export function MetricCards({ totalMonthlyRent, properties, expenses }: MetricCardsProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  // 2026 Tax calculation constants
  const TAX_EXEMPTION = 58000; // 58,000 TL istisna
  const LUMP_SUM_EXPENSE_RATE = 0.15; // %15 masraf
  const EDUCATION_HEALTH_DEDUCTION_RATE = 0.10; // %10 eğitim ve sağlık gideri
  
  // Tax brackets for 2026
  const taxBrackets = [
    { min: 0, max: 190000, rate: 0.15 },
    { min: 190000, max: 400000, rate: 0.20 },
    { min: 400000, max: 1000000, rate: 0.27 },
    { min: 1000000, max: 5300000, rate: 0.35 },
    { min: 5300000, max: Infinity, rate: 0.40 }
  ];

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Calculate total annual rent from all properties
  const totalAnnualRent = properties.reduce((sum, prop) => sum + (Number(prop.newRent) || 0), 0) * 12;

  // Calculate 2026 estimated tax
  const calculate2026Tax = () => {
    const grossIncome = totalAnnualRent;
    
    // Apply exemption
    const taxableIncome = Math.max(0, grossIncome - TAX_EXEMPTION);
    
    // Apply lump sum expense
    const lumpSumExpense = taxableIncome * LUMP_SUM_EXPENSE_RATE;
    const afterLumpSum = taxableIncome - lumpSumExpense;
    
    // Apply education and health deduction (max 10% of tax base)
    const educationHealthDeduction = Math.min(
      afterLumpSum * EDUCATION_HEALTH_DEDUCTION_RATE,
      afterLumpSum * 0.10
    );
    const finalTaxBase = afterLumpSum - educationHealthDeduction;
    
    // Calculate progressive tax
    let tax = 0;
    let remainingIncome = finalTaxBase;
    
    for (const bracket of taxBrackets) {
      if (remainingIncome <= 0) break;
      
      const taxableInBracket = Math.min(remainingIncome, bracket.max - bracket.min);
      tax += taxableInBracket * bracket.rate;
      remainingIncome -= taxableInBracket;
    }
    
    return Math.round(tax);
  };

  // Calculate total expenses
  const totalExpenses = Object.values(expenses).reduce((sum, expense) => sum + (Number(expense) || 0), 0) * 12;

  // Calculate 2026 net profit
  const estimated2026NetProfit = totalAnnualRent - calculate2026Tax() - totalExpenses;

  if (!isMounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Card 1 - Total Monthly Rent (Green) */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-card border-border shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-muted-foreground text-sm font-medium leading-normal">Toplam Aylık Kira</p>
          <div className="bg-green-500/10 p-1.5 rounded-md">
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-foreground tracking-tight text-2xl font-bold leading-tight">
            ₺{totalMonthlyRent.toLocaleString('tr-TR')}
          </p>
          <p className="text-green-500 text-xs font-medium leading-normal flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" />
            {properties.length} mülk
          </p>
        </div>
      </div>

      {/* Card 2 - 2026 Estimated Tax (Blue) */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-card border-border shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-muted-foreground text-sm font-medium leading-normal">2026 Tahmini Vergi</p>
          <div className="bg-blue-500/10 p-1.5 rounded-md">
            <Calculator className="w-5 h-5 text-blue-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-foreground tracking-tight text-2xl font-bold leading-tight">
            ₺{calculate2026Tax().toLocaleString('tr-TR')}
          </p>
          <p className="text-blue-500 text-xs font-medium leading-normal flex items-center">
            <span className="w-3 h-3 mr-1">📊</span>
            İstisna dahil
          </p>
        </div>
      </div>

      {/* Card 3 - Property Count (Orange) */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-card border-border shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-muted-foreground text-sm font-medium leading-normal">Mülk Sayısı</p>
          <div className="bg-orange-500/10 p-1.5 rounded-md">
            <Building className="w-5 h-5 text-orange-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-foreground tracking-tight text-2xl font-bold leading-tight">
            {properties.length}
          </p>
          <p className="text-orange-500 text-xs font-medium leading-normal flex items-center">
            <span className="w-3 h-3 mr-1">🏠</span>
            Aktif mülk
          </p>
        </div>
      </div>

      {/* Card 4 - 2026 Net Profit (Purple) */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-card border-border shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-muted-foreground text-sm font-medium leading-normal">2026 Net Kazanç</p>
          <div className="bg-purple-500/10 p-1.5 rounded-md">
            <TrendingUp className="w-5 h-5 text-purple-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-foreground tracking-tight text-2xl font-bold leading-tight">
            ₺{estimated2026NetProfit.toLocaleString('tr-TR')}
          </p>
          <p className="text-purple-500 text-xs font-medium leading-normal flex items-center">
            <span className="w-3 h-3 mr-1">💰</span>
            Vergi sonrası
          </p>
        </div>
      </div>
    </section>
  );
}
