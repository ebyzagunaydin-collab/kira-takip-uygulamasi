'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, CheckCircle, Clock, TrendingUp, TrendingDown, DollarSign, Calculator } from 'lucide-react';

interface Property {
  id: number;
  tenant: string;
  property: string;
  oldRent: number;
  increaseRate: number;
  newRent: number;
  status: 'Ödendi' | 'Bekliyor';
}

export function TransactionsTable() {
  const [isMounted, setIsMounted] = useState(false);
  const [properties, setProperties] = useState<Property[]>([
    {
      id: 1,
      tenant: 'Ahmet Yılmaz',
      property: 'Kadıköy Daire',
      oldRent: 20000,
      increaseRate: 15,
      newRent: 23000,
      status: 'Ödendi'
    },
    {
      id: 2,
      tenant: 'Ayşe Kaya',
      property: 'Beşiktaş Ofis',
      oldRent: 16000,
      increaseRate: 10,
      newRent: 17600,
      status: 'Ödendi'
    },
    {
      id: 3,
      tenant: 'Mehmet Demir',
      property: 'Üsküdar Dükkan',
      oldRent: 24000,
      increaseRate: 25,
      newRent: 30000,
      status: 'Bekliyor'
    },
    {
      id: 4,
      tenant: 'Fatma Öztürk',
      property: 'Şişli Villa',
      oldRent: 30000,
      increaseRate: 20,
      newRent: 36000,
      status: 'Bekliyor'
    }
  ]);

  const [totalNewRent, setTotalNewRent] = useState(0);

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Calculate total new rent for tax sync
  useEffect(() => {
    if (isMounted) {
      const total = properties.reduce((sum, prop) => sum + (Number(prop.newRent) || 0), 0);
      setTotalNewRent(total);
    }
  }, [properties, isMounted]);

  // Update property data with automatic calculation
  const updatePropertyData = (id: number, field: string, value: any) => {
    setProperties(prev => {
      const updatedData = prev.map(prop => {
        if (prop.id === id) {
          const updatedProp = { ...prop, [field]: value };
          
          // Automatic calculation logic
          if (field === 'oldRent' || field === 'increaseRate') {
            const oldRent = Number(updatedProp.oldRent) || 0;
            const increaseRate = Number(updatedProp.increaseRate) || 0;
            updatedProp.newRent = oldRent * (1 + increaseRate / 100);
          } else if (field === 'newRent') {
            const oldRent = Number(updatedProp.oldRent) || 1;
            const newRent = Number(updatedProp.newRent) || 0;
            updatedProp.increaseRate = Math.round(((newRent / oldRent) - 1) * 100 * 100) / 100;
          }
          
          return updatedProp;
        }
        return prop;
      });
      return updatedData;
    });
  };

  // Toggle payment status
  const togglePaymentStatus = (id: number) => {
    setProperties(prev => 
      prev.map(prop => 
        prop.id === id 
          ? { ...prop, status: prop.status === 'Ödendi' ? 'Bekliyor' : 'Ödendi' }
          : prop
      )
    );
  };

  // Quick 25% increase
  const applyQuickIncrease = (id: number) => {
    setProperties(prev => 
      prev.map(prop => {
        if (prop.id === id) {
          const oldRent = Number(prop.oldRent) || 0;
          const newRent = oldRent * 1.25;
          return { ...prop, increaseRate: 25, newRent: newRent };
        }
        return prop;
      })
    );
  };

  if (!isMounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="lg:col-span-1 rounded-xl border bg-card border-border p-6 shadow-sm">
      <div className="p-5 border-b border-border flex justify-between items-center">
        <h2 className="text-foreground text-lg font-bold leading-tight">Kira İşlemleri</h2>
        <span className="text-primary text-sm font-semibold hover:text-primary/80 cursor-pointer">
          Hepsini Gör
        </span>
      </div>
      
      <div className="flex flex-col overflow-y-auto max-h-[340px]">
        {properties.map((property) => (
          <div key={property.id} className="flex flex-col border-b border-border hover:bg-accent/50 transition-colors group">
            {/* Header with Tenant/Property */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-foreground rounded-full p-2 flex items-center justify-center">
                  <TrendingUp className="w-[20px] h-[20px]" />
                </div>
                <div className="flex flex-col">
                  <input
                    type="text"
                    value={property.tenant}
                    onChange={(e) => updatePropertyData(property.id, 'tenant', e.target.value)}
                    suppressHydrationWarning={true}
                    className="text-foreground text-sm font-medium bg-transparent border-0 hover:border-b hover:border-border focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-full"
                  />
                  <input
                    type="text"
                    value={property.property}
                    onChange={(e) => updatePropertyData(property.id, 'property', e.target.value)}
                    suppressHydrationWarning={true}
                    className="text-muted-foreground text-xs bg-transparent border-0 hover:border-b hover:border-border focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-full"
                  />
                </div>
              </div>
              
              {/* Status Badge */}
              <div className="flex flex-col items-end gap-1">
                <button
                  onClick={() => togglePaymentStatus(property.id)}
                  suppressHydrationWarning={true}
                  className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors flex items-center gap-1 ${
                    property.status === 'Ödendi'
                      ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-500/30'
                      : 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-yellow-500/30'
                  }`}
                >
                  {property.status === 'Ödendi' ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                  {property.status}
                </button>
              </div>
            </div>
            
            {/* Rent Details */}
            <div className="flex items-center justify-between px-4 pb-4 gap-2">
              {/* Old Rent */}
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-1">Eski Kira</p>
                <input
                  type="number"
                  value={property.oldRent}
                  onChange={(e) => updatePropertyData(property.id, 'oldRent', Number(e.target.value) || 0)}
                  suppressHydrationWarning={true}
                  className="text-foreground text-sm font-bold bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none w-full transition-colors"
                />
              </div>
              
              {/* Increase Rate */}
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-1">Artış (%)</p>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={property.increaseRate}
                    onChange={(e) => updatePropertyData(property.id, 'increaseRate', Number(e.target.value) || 0)}
                    suppressHydrationWarning={true}
                    className="text-foreground text-sm font-bold bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none w-12 transition-colors"
                  />
                  <span className="text-muted-foreground text-xs">%</span>
                  <button
                    onClick={() => applyQuickIncrease(property.id)}
                    suppressHydrationWarning={true}
                    className="px-1 py-0.5 text-xs font-medium bg-orange-500/10 hover:bg-orange-500/20 dark:bg-orange-500/20 dark:hover:bg-orange-500/30 text-orange-600 dark:text-orange-400 rounded transition-colors border border-orange-500/20 dark:border-orange-500/30"
                  >
                    %25
                  </button>
                  <ArrowUpRight className="w-3 h-3 text-green-500" />
                </div>
              </div>
              
              {/* New Rent */}
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-1">Yeni Kira</p>
                <input
                  type="number"
                  value={property.newRent}
                  onChange={(e) => updatePropertyData(property.id, 'newRent', Number(e.target.value) || 0)}
                  suppressHydrationWarning={true}
                  className="text-foreground text-sm font-bold bg-transparent border-0 border-b border-border focus:border-primary focus:outline-none w-full transition-colors"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Tax Sync Info */}
      <div className="mt-4 p-3 bg-primary/5 dark:bg-primary/10 rounded-lg border border-primary/20 dark:border-primary/30">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">2026 Vergi Hesabı İçin Toplam Yeni Kira:</span>
          <span className="text-sm font-bold text-primary">₺{totalNewRent.toLocaleString('tr-TR')}</span>
        </div>
      </div>
    </div>
  );
}
