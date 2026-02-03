'use client';

import { useState, useEffect } from 'react';
import { 
  FileText, 
  DollarSign, 
  TrendingUp, 
  Calendar, 
  AlertCircle, 
  Home,
  Shield,
  FileCheck,
  Calculator,
  Download,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function VergiAnalizi() {
  const searchParams = useSearchParams();
  const monthlyRent = Number(searchParams.get('rent')) || 20000;
  
  const [annualGrossRentIncome, setAnnualGrossRentIncome] = useState(monthlyRent * 12);
  const [annualEducationExpense, setAnnualEducationExpense] = useState(0);
  const [annualHealthExpense, setAnnualHealthExpense] = useState(0);
  const [taxBreakdown, setTaxBreakdown] = useState({
    exemption: 0,
    standardDeduction: 0,
    educationDeduction: 0,
    healthDeduction: 0,
    netMatrah: 0,
    bracket1: 0,
    bracket2: 0,
    bracket3: 0,
    bracket4: 0,
    bracket5: 0,
    totalTax: 0,
    effectiveRate: 0
  });

  // 2026 Tax Calculation
  useEffect(() => {
    calculate2026Tax();
  }, [annualGrossRentIncome, annualEducationExpense, annualHealthExpense]);

  const calculate2026Tax = () => {
    const grossIncome = annualGrossRentIncome;
    
    // Adım 1: Brüt Gelir - 58.000 TL (İstisna)
    const exemption = 58000;
    const afterExemption = Math.max(0, grossIncome - exemption);
    
    // Adım 2: Kalan tutardan %15 Götürü Gider düş
    const standardDeduction = afterExemption * 0.15;
    const afterStandardDeduction = afterExemption - standardDeduction;
    
    // Adım 3: Kalan tutardan Eğitim ve Sağlık giderlerini düş (Maksimum %10 matrah sınırı ile)
    const maxDeductionLimit = afterStandardDeduction * 0.10;
    const totalPersonalDeductions = Math.min(annualEducationExpense + annualHealthExpense, maxDeductionLimit);
    const educationDeduction = Math.min(annualEducationExpense, maxDeductionLimit);
    const healthDeduction = Math.min(annualHealthExpense, maxDeductionLimit - educationDeduction);
    const netMatrah = afterStandardDeduction - totalPersonalDeductions;
    
    // Adım 4: Dilimleme - 2026 dilimlerini uygula
    let bracket1 = 0, bracket2 = 0, bracket3 = 0, bracket4 = 0, bracket5 = 0;
    let remaining = netMatrah;
    
    if (remaining > 0) {
      bracket1 = Math.min(remaining, 190000) * 0.15;
      remaining -= 190000;
    }
    if (remaining > 0) {
      bracket2 = Math.min(remaining, 400000) * 0.20;
      remaining -= 400000;
    }
    if (remaining > 0) {
      bracket3 = Math.min(remaining, 1000000) * 0.27;
      remaining -= 1000000;
    }
    if (remaining > 0) {
      bracket4 = Math.min(remaining, 5300000) * 0.35;
      remaining -= 5300000;
    }
    if (remaining > 0) {
      bracket5 = remaining * 0.40;
    }
    
    const totalTax = bracket1 + bracket2 + bracket3 + bracket4 + bracket5;
    const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;
    
    setTaxBreakdown({
      exemption,
      standardDeduction,
      educationDeduction,
      healthDeduction,
      netMatrah,
      bracket1,
      bracket2,
      bracket3,
      bracket4,
      bracket5,
      totalTax,
      effectiveRate
    });
  };

  const formatTL = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">
                  2026 Vergi Analizi Raporu
                </h1>
                <p className="text-muted-foreground mt-1">
                  Gayrimenkul Gelir Vergisi Hesaplaması
                </p>
              </div>
            </div>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-medium transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Yazdır
            </button>
          </div>
        </header>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Income Section */}
          <div className="bg-card border border-border rounded-3xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Gelir Bilgileri</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Yıllık Brüt Kira Geliri
                </label>
                <input
                  type="number"
                  value={annualGrossRentIncome}
                  onChange={(e) => setAnnualGrossRentIncome(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:border-primary focus:outline-none transition-colors"
                  placeholder="0"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Aylık Kira (Referans)
                </label>
                <div className="px-4 py-3 bg-muted rounded-xl font-medium">
                  {formatTL(monthlyRent)}
                </div>
              </div>
            </div>
          </div>

          {/* Personal Deductions */}
          <div className="bg-card border border-border rounded-3xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Kişisel İndirimler</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Yıllık Eğitim Gideri
                </label>
                <input
                  type="number"
                  value={annualEducationExpense}
                  onChange={(e) => setAnnualEducationExpense(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:border-primary focus:outline-none transition-colors"
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Maksimum: Matrahın %10'u
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Yıllık Sağlık Gideri
                </label>
                <input
                  type="number"
                  value={annualHealthExpense}
                  onChange={(e) => setAnnualHealthExpense(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-background border border-input rounded-xl focus:border-primary focus:outline-none transition-colors"
                  placeholder="0"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Maksimum: Matrahın %10'u
                </p>
              </div>
            </div>
          </div>

          {/* Tax Calculation Breakdown */}
          {taxBreakdown.totalTax > 0 && (
            <div className="space-y-6">
              {/* Calculation Steps */}
              <div className="bg-card border border-border rounded-3xl shadow-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Calculator className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-semibold text-foreground">Vergi Hesaplama Adımları</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-muted-foreground">Brüt Gelir:</span>
                    <span className="font-medium text-foreground">{formatTL(annualGrossRentIncome)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <div>
                      <span className="text-muted-foreground">- 58.000 TL İstisna:</span>
                      <p className="text-xs text-muted-foreground mt-1">2026 yılı gelir vergisi istisna tutarı</p>
                    </div>
                    <span className="font-medium text-red-600">-{formatTL(taxBreakdown.exemption)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <div>
                      <span className="text-muted-foreground">- %15 Götürü Gider:</span>
                      <p className="text-xs text-muted-foreground mt-1">İstisna sonrası gelir üzerinden</p>
                    </div>
                    <span className="font-medium text-red-600">-{formatTL(taxBreakdown.standardDeduction)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <div>
                      <span className="text-muted-foreground">- Eğitim Gideri:</span>
                      <p className="text-xs text-muted-foreground mt-1">Beyan edilen: {formatTL(annualEducationExpense)}</p>
                    </div>
                    <span className="font-medium text-red-600">-{formatTL(taxBreakdown.educationDeduction)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <div>
                      <span className="text-muted-foreground">- Sağlık Gideri:</span>
                      <p className="text-xs text-muted-foreground mt-1">Beyan edilen: {formatTL(annualHealthExpense)}</p>
                    </div>
                    <span className="font-medium text-red-600">-{formatTL(taxBreakdown.healthDeduction)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center py-3 bg-primary/5 rounded-xl px-4">
                    <span className="font-semibold text-primary">Net Vergi Matrahı:</span>
                    <span className="font-bold text-primary text-lg">{formatTL(taxBreakdown.netMatrah)}</span>
                  </div>
                </div>
              </div>

              {/* Tax Brackets */}
              <div className="bg-card border border-border rounded-3xl shadow-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  <h2 className="text-xl font-semibold text-foreground">2026 Vergi Dilimleri</h2>
                </div>
                
                <div className="space-y-3">
                  {taxBreakdown.bracket1 > 0 && (
                    <div className="flex justify-between items-center py-3 px-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                      <div>
                        <span className="font-medium text-blue-700 dark:text-blue-300">190.000 TL'ye kadar (%15):</span>
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">İlk dilim</p>
                      </div>
                      <span className="font-bold text-blue-700 dark:text-blue-300">{formatTL(taxBreakdown.bracket1)}</span>
                    </div>
                  )}
                  
                  {taxBreakdown.bracket2 > 0 && (
                    <div className="flex justify-between items-center py-3 px-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
                      <div>
                        <span className="font-medium text-indigo-700 dark:text-indigo-300">400.000 TL'ye kadar (%20):</span>
                        <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-1">İkinci dilim</p>
                      </div>
                      <span className="font-bold text-indigo-700 dark:text-indigo-300">{formatTL(taxBreakdown.bracket2)}</span>
                    </div>
                  )}
                  
                  {taxBreakdown.bracket3 > 0 && (
                    <div className="flex justify-between items-center py-3 px-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                      <div>
                        <span className="font-medium text-purple-700 dark:text-purple-300">1.000.000 TL'ye kadar (%27):</span>
                        <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Üçüncü dilim</p>
                      </div>
                      <span className="font-bold text-purple-700 dark:text-purple-300">{formatTL(taxBreakdown.bracket3)}</span>
                    </div>
                  )}
                  
                  {taxBreakdown.bracket4 > 0 && (
                    <div className="flex justify-between items-center py-3 px-4 bg-pink-50 dark:bg-pink-900/20 rounded-xl">
                      <div>
                        <span className="font-medium text-pink-700 dark:text-pink-300">5.300.000 TL'ye kadar (%35):</span>
                        <p className="text-xs text-pink-600 dark:text-pink-400 mt-1">Dördüncü dilim</p>
                      </div>
                      <span className="font-bold text-pink-700 dark:text-pink-300">{formatTL(taxBreakdown.bracket4)}</span>
                    </div>
                  )}
                  
                  {taxBreakdown.bracket5 > 0 && (
                    <div className="flex justify-between items-center py-3 px-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
                      <div>
                        <span className="font-medium text-red-700 dark:text-red-300">5.300.000 TL üzeri (%40):</span>
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">Beşinci dilim</p>
                      </div>
                      <span className="font-bold text-red-700 dark:text-red-300">{formatTL(taxBreakdown.bracket5)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-3xl shadow-xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Toplam Yıllık Vergi</p>
                    <p className="text-4xl font-bold text-primary">{formatTL(taxBreakdown.totalTax)}</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Aylık: {formatTL(taxBreakdown.totalTax / 12)}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Efektif Vergi Oranı</p>
                    <p className="text-4xl font-bold text-primary">{taxBreakdown.effectiveRate.toFixed(2)}%</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Gelirin {taxBreakdown.effectiveRate.toFixed(2)}%'i
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="text-center py-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Bu rapor 2026 yılı Gelir Vergisi Kanunu uyarınca hazırlanmıştır.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Rapor Tarihi: {new Date().toLocaleDateString('tr-TR')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
