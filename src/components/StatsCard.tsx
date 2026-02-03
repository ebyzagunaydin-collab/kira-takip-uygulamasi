'use client';

import React, { useState, useEffect } from 'react';
import { DollarSign, Building, Clock, Wrench, TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  totalRevenue: number;
  occupancyRate: number;
  outstandingRent: number;
  activeRequests: number;
  urgentRequests: number;
}

export function StatsCard({ 
  totalRevenue, 
  occupancyRate, 
  outstandingRent, 
  activeRequests, 
  urgentRequests 
}: StatsCardProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  // 2026 Tax calculation constants
  const TAX_EXEMPTION = 58000; // 58,000 TL istisna
  const LUMP_SUM_EXPENSE_RATE = 0.15; // %15 gider kuralı
  
  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Revenue Card */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-white dark:bg-[#181d28] border-slate-200 dark:border-[#2a3140] shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-slate-500 dark:text-[#9da6b8] text-sm font-medium leading-normal">Total Revenue</p>
          <div className="bg-green-500/10 p-1.5 rounded-md">
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight">
            ${totalRevenue.toLocaleString()}
          </p>
          <p className="text-[#0bda5e] text-xs font-medium leading-normal flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" />
            5.2%
          </p>
        </div>
      </div>

      {/* Occupancy Rate Card */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-white dark:bg-[#181d28] border-slate-200 dark:border-[#2a3140] shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-slate-500 dark:text-[#9da6b8] text-sm font-medium leading-normal">Occupancy Rate</p>
          <div className="bg-blue-500/10 p-1.5 rounded-md">
            <Building className="w-5 h-5 text-blue-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight">
            {occupancyRate}%
          </p>
          <p className="text-[#0bda5e] text-xs font-medium leading-normal flex items-center">
            <TrendingUp className="w-3 h-3 mr-1" />
            1.2%
          </p>
        </div>
      </div>

      {/* Outstanding Rent Card */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-white dark:bg-[#181d28] border-slate-200 dark:border-[#2a3140] shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-slate-500 dark:text-[#9da6b8] text-sm font-medium leading-normal">Outstanding Rent</p>
          <div className="bg-orange-500/10 p-1.5 rounded-md">
            <Clock className="w-5 h-5 text-orange-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight">
            ${outstandingRent.toLocaleString()}
          </p>
          <p className="text-[#fa6238] text-xs font-medium leading-normal flex items-center">
            <TrendingDown className="w-3 h-3 mr-1" />
            2.0%
          </p>
        </div>
      </div>

      {/* Maintenance Requests Card */}
      <div className="flex flex-col gap-2 rounded-xl p-6 border bg-white dark:bg-[#181d28] border-slate-200 dark:border-[#2a3140] shadow-sm">
        <div className="flex justify-between items-start">
          <p className="text-slate-500 dark:text-[#9da6b8] text-sm font-medium leading-normal">Active Requests</p>
          <div className="bg-purple-500/10 p-1.5 rounded-md">
            <Wrench className="w-5 h-5 text-purple-500" />
          </div>
        </div>
        <div className="flex items-baseline gap-2 mt-2">
          <p className="text-slate-900 dark:text-white tracking-tight text-2xl font-bold leading-tight">
            {activeRequests}
          </p>
          <p className="text-slate-400 dark:text-[#9da6b8] text-xs font-medium leading-normal">
            {urgentRequests} urgent
          </p>
        </div>
      </div>
    </section>
  );
}
