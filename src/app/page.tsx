'use client';

import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Building, 
  Users, 
  DollarSign, 
  FileText, 
  Settings, 
  LogOut, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle, 
  Clock,
  AlertCircle,
  ArrowUpRight,
  AlertTriangle,
  Plus,
  Trash2
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

export default function Dashboard() {
  const [isMounted, setIsMounted] = useState(false);
  const [monthlyRent, setMonthlyRent] = useState(20000);
  const [expenses, setExpenses] = useState({
    tadilat: 0,
    aidat: 0,
    vergi: 0,
    diger: 0
  });
  const [netProfit, setNetProfit] = useState(0);
  const [estimated2026NetProfit, setEstimated2026NetProfit] = useState(0);

  // Calculate 2026 estimated net profit with tax rules
  useEffect(() => {
    const totalExpenses = Object.values(expenses).reduce((sum, expense) => sum + (Number(expense) || 0), 0);
    const annualRent = (Number(monthlyRent) || 0) * 12;
    const annualExpenses = totalExpenses * 12;
    
    // 2026 Tax Calculation
    const exemption = 58000; // 58.000 TL istisna
    const standardDeduction = 0.15; // %15 götürü gider
    
    const taxableIncome = Math.max(0, annualRent - exemption) * (1 - standardDeduction);
    const annualNetProfit = taxableIncome - annualExpenses;
    const monthlyNetProfit = annualNetProfit / 12;
    
    setEstimated2026NetProfit(monthlyNetProfit);
    setNetProfit((Number(monthlyRent) || 0) - totalExpenses); // Regular net profit
  }, [monthlyRent, expenses]);

  // Update table data when monthly rent changes
  useEffect(() => {
    setTableData(prev => prev.map(row => ({
      ...row,
      amount: (Number(monthlyRent) || 0) * (row.id === 1 ? 1 : row.id === 2 ? 0.8 : row.id === 3 ? 1.2 : 1.5)
    })));
  }, [monthlyRent]);

  // Editable table data state with contract details
  const [tableData, setTableData] = useState([
    { 
      id: 1, 
      tenant: 'Ahmet Yılmaz', 
      property: 'Kadıköy Daire', 
      startDate: '2024-02-01', 
      endDate: '2026-02-15',
      increaseRate: 15,
      oldRent: monthlyRent || 0,
      newRent: (monthlyRent || 0) * 1.15,
      date: '01.02.2026', 
      amount: monthlyRent || 0, 
      status: 'Ödendi',
      tapuNo: '12345',
      dask: '2025-12-31',
      sigorta: '2025-06-30'
    },
    { 
      id: 2, 
      tenant: 'Ayşe Kaya', 
      property: 'Beşiktaş Ofis', 
      startDate: '2023-06-15', 
      endDate: '2025-06-30',
      increaseRate: 10,
      oldRent: (monthlyRent || 0) * 0.8,
      newRent: (monthlyRent || 0) * 0.8 * 1.1,
      date: '05.02.2026', 
      amount: (monthlyRent || 0) * 0.8, 
      status: 'Ödendi',
      tapuNo: '12346',
      dask: '2025-11-30',
      sigorta: '2025-05-31'
    },
    { 
      id: 3, 
      tenant: 'Mehmet Demir', 
      property: 'Üsküdar Dükkan', 
      startDate: '2024-01-01', 
      endDate: '2026-01-31',
      increaseRate: 25,
      oldRent: (monthlyRent || 0) * 1.2,
      newRent: (monthlyRent || 0) * 1.2 * 1.25,
      date: '10.02.2026', 
      amount: (monthlyRent || 0) * 1.2, 
      status: 'Bekliyor',
      tapuNo: '12347',
      dask: '2026-01-15',
      sigorta: '2025-07-15'
    },
    { 
      id: 4, 
      tenant: 'Fatma Öztürk', 
      property: 'Şişli Villa', 
      startDate: '2023-12-01', 
      endDate: '2025-12-31',
      increaseRate: 20,
      oldRent: (monthlyRent || 0) * 1.5,
      newRent: (monthlyRent || 0) * 1.5 * 1.2,
      date: '15.02.2026', 
      amount: (monthlyRent || 0) * 1.5, 
      status: 'Bekliyor',
      tapuNo: '12348',
      dask: '2025-10-31',
      sigorta: '2025-04-30'
    }
  ]);

  // Property details modal state
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [showPropertyDetails, setShowPropertyDetails] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Calculate net profit when rent or expenses change
  useEffect(() => {
    if (isMounted) {
      const totalExpenses = Object.values(expenses).reduce((sum, expense) => sum + (Number(expense) || 0), 0);
      const monthlyNetProfit = (Number(monthlyRent) || 0) - totalExpenses;
      setNetProfit(monthlyNetProfit);
    }
  }, [monthlyRent, expenses, isMounted]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('kira-verileri');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        if (parsedData.contracts) {
          setTableData(parsedData.contracts);
        }
        if (parsedData.monthlyRent) {
          setMonthlyRent(Number(parsedData.monthlyRent) || 0);
        }
        if (parsedData.expenses) {
          setExpenses(parsedData.expenses);
        }
      } catch (error) {
        console.error('Veri yüklenirken hata oluştu:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever contracts change
  useEffect(() => {
    const dataToSave = {
      contracts: tableData,
      monthlyRent: monthlyRent,
      expenses: expenses
    };
    localStorage.setItem('kira-verileri', JSON.stringify(dataToSave));
  }, [tableData, monthlyRent, expenses]);

  // Format currency to Turkish Lira
  const formatTL = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Handle expense changes
  const handleExpenseChange = (type: keyof typeof expenses, value: number) => {
    setExpenses(prev => ({ ...prev, [type]: value }));
  };

  // Helper functions for contract expiry calculations
  const getDaysUntilExpiry = (endDate: string) => {
    const today = new Date();
    const expiry = new Date(endDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getAlertLevel = (days: number) => {
    if (days <= 30) return 'critical';
    if (days <= 90) return 'warning';
    return 'normal';
  };

  // Handle property details modal
  const handlePropertyClick = (property: any) => {
    setSelectedProperty(property);
    setShowPropertyDetails(true);
  };

  // Update contract data with localStorage persistence
  const updateContractData = (id: number, field: string, value: any) => {
    setTableData(prev => {
      const updatedData = prev.map(row => 
        row.id === id ? { ...row, [field]: value } : row
      );
      return updatedData;
    });
  };

  // Add new contract
  const addNewContract = () => {
    const newContract = {
      id: Date.now(),
      tenant: 'Yeni Kiracı',
      property: 'Yeni Mülk',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      increaseRate: 10,
      oldRent: monthlyRent || 0,
      newRent: (monthlyRent || 0) * 1.1,
      date: new Date().toLocaleDateString('tr-TR'),
      amount: monthlyRent || 0,
      status: 'Bekliyor',
      tapuNo: '',
      dask: '',
      sigorta: ''
    };
    setTableData(prev => [...prev, newContract]);
  };

  // Toggle payment status
  const togglePaymentStatus = (id: number) => {
    setTableData(prev => {
      const updatedData = prev.map(row => 
        row.id === id 
          ? { ...row, status: row.status === 'Ödendi' ? 'Bekliyor' : 'Ödendi' }
          : row
      );
      return updatedData;
    });
  };

  // Delete contract
  const deleteContract = (id: number) => {
    setTableData(prev => prev.filter(row => row.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 flex-shrink-0 border-r border-border bg-card p-8 hidden md:flex flex-col">
          <div className="flex flex-col gap-8">
            {/* User Profile / Brand */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                HG
              </div>
              <div>
                <p className="font-bold text-foreground text-lg">Hakkı Günaydın</p>
                <p className="text-sm text-muted-foreground">Property Manager</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-2">
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-primary-foreground">
                <LayoutDashboard className="w-5 h-5" />
                <span className="font-medium">Dashboard</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                <Building className="w-5 h-5" />
                <span className="font-medium">Properties</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                <Users className="w-5 h-5" />
                <span className="font-medium">Tenants</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                <FileText className="w-5 h-5" />
                <span className="font-medium">Reports</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
                <Settings className="w-5 h-5" />
                <span className="font-medium">Settings</span>
              </a>
            </nav>
          </div>

          {/* Logout */}
          <div className="mt-auto">
            <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </a>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="max-w-7xl mx-auto p-8">
            {/* Page Header */}
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-foreground">
                  Portfolio Overview
                </h1>
                <p className="text-muted-foreground mt-2 text-lg">
                  Hoş geldiniz Hakkı Bey, işletmeniz için önemli bilgiler burada.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <a 
                  href={`/vergi-analizi?rent=${monthlyRent}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 text-base font-medium rounded-xl transition-colors flex items-center gap-3"
                >
                  <FileText className="w-5 h-5" />
                  2026 Vergi Raporu
                </a>
              </div>
            </header>

            {/* Key Metrics Cards - Premium Design */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              {/* Monthly Rent Card */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 shadow-xl p-8 rounded-3xl">
                <div className="flex justify-between items-start mb-6">
                  <p className="text-blue-700 dark:text-blue-300 text-lg font-bold">
                    Aylık Kira
                  </p>
                  <div className="bg-blue-100 dark:bg-blue-800 p-4 rounded-2xl">
                    <DollarSign className="w-8 h-8 text-blue-600 dark:text-blue-300" />
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <input
                    type="number"
                    value={monthlyRent}
                    onChange={(e) => setMonthlyRent(Number(e.target.value) || 0)}
                    suppressHydrationWarning={true}
                    className="text-blue-900 dark:text-blue-100 text-4xl font-bold bg-transparent border-0 border-b border-blue-500 focus:border-blue-600 focus:outline-none w-full transition-colors"
                    placeholder="0"
                  />
                  <p className="text-blue-600 dark:text-blue-400 text-lg font-bold">TL</p>
                </div>
              </div>

              {/* Total Expenses Card */}
              <div className="bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 border border-red-200 dark:border-red-800 shadow-xl p-8 rounded-3xl">
                <div className="flex justify-between items-start mb-6">
                  <p className="text-red-700 dark:text-red-300 text-lg font-bold">
                    Toplam Giderler
                  </p>
                  <div className="bg-red-100 dark:bg-red-800 p-4 rounded-2xl">
                    <TrendingDown className="w-8 h-8 text-red-600 dark:text-red-300" />
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <input
                    type="number"
                    value={Object.values(expenses).reduce((sum, expense) => sum + (Number(expense) || 0), 0)}
                    onChange={(e) => {
                      const total = Number(e.target.value) || 0;
                      const currentTotal = Object.values(expenses).reduce((sum, expense) => sum + (Number(expense) || 0), 0);
                      const ratio = currentTotal > 0 ? total / currentTotal : 0;
                      setExpenses(prev => ({
                        tadilat: Math.round((prev.tadilat || 0) * ratio),
                        aidat: Math.round((prev.aidat || 0) * ratio),
                        vergi: Math.round((prev.vergi || 0) * ratio),
                        diger: Math.round((prev.diger || 0) * ratio)
                      }));
                    }}
                    className="text-red-900 dark:text-red-100 text-4xl font-bold bg-transparent border-0 border-b border-red-500 focus:border-red-600 focus:outline-none w-full transition-colors"
                    placeholder="0"
                  />
                  <p className="text-red-600 dark:text-red-400 text-lg font-bold">TL</p>
                </div>
              </div>

              {/* Regular Net Profit Card */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 shadow-xl p-8 rounded-3xl">
                <div className="flex justify-between items-start mb-6">
                  <p className="text-green-700 dark:text-green-300 text-lg font-bold">
                    Net Kar
                  </p>
                  <div className="bg-green-100 dark:bg-green-800 p-4 rounded-2xl">
                    <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-300" />
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <p className="text-green-900 dark:text-green-100 text-4xl font-bold">
                    {formatTL(netProfit)}
                  </p>
                  <p className="text-green-600 dark:text-green-400 text-lg font-bold">TL</p>
                </div>
              </div>

              {/* 2026 Estimated Net Profit Card */}
              <div className="bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 border border-purple-200 dark:border-purple-800 shadow-xl p-8 rounded-3xl">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-purple-700 dark:text-purple-300 text-lg font-bold">
                      2026 Tahmini
                    </p>
                    <p className="text-purple-600 dark:text-purple-400 text-sm font-medium">
                      Net Kar
                    </p>
                  </div>
                  <div className="bg-purple-100 dark:bg-purple-800 p-4 rounded-2xl">
                    <TrendingUp className="w-8 h-8 text-purple-600 dark:text-purple-300" />
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <p className="text-purple-900 dark:text-purple-100 text-4xl font-bold">
                    {formatTL(estimated2026NetProfit)}
                  </p>
                  <p className="text-purple-600 dark:text-purple-400 text-lg font-bold">TL</p>
                </div>
                <div className="mt-4 text-xs text-purple-600 dark:text-purple-400">
                  58.000 TL istisna + %15 götürü gider
                </div>
              </div>
            </section>

            {/* Payment Table */}
            <div className="bg-card shadow-xl p-8 rounded-3xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                    Kira Ödeme Takibi
                  </h2>
                </div>
                <button
                  onClick={addNewContract}
                  suppressHydrationWarning={true}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg text-sm font-medium transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Yeni Sözleşme
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground text-base">Kiracı</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground text-base">Mülk</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground text-base">Sözleşme Başlangıç</th>
                      <th className="text-left py-4 px-6 font-medium text-muted-foreground text-base">Sözleşme Bitiş</th>
                      <th className="text-right py-4 px-6 font-medium text-muted-foreground text-base">Eski Kira</th>
                      <th className="text-center py-4 px-6 font-medium text-muted-foreground text-base">Artış %</th>
                      <th className="text-right py-4 px-6 font-medium text-muted-foreground text-base">Yeni Kira</th>
                      <th className="text-center py-4 px-6 font-medium text-muted-foreground text-base">Durum</th>
                      <th className="text-center py-4 px-6 font-medium text-muted-foreground text-base">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row) => {
                      const daysUntilExpiry = getDaysUntilExpiry(row.endDate);
                      const alertLevel = getAlertLevel(daysUntilExpiry);
                      
                      return (
                        <tr 
                          key={row.id} 
                          className={`border-b hover:bg-accent/50 transition-colors cursor-pointer ${
                            daysUntilExpiry > 0 && daysUntilExpiry <= 30 
                              ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800' 
                              : 'border-border'
                          }`}
                          onClick={() => handlePropertyClick(row)}
                        >
                          <td className="py-4 px-6">
                            <input
                              type="text"
                              value={row.tenant || ''}
                              onChange={(e) => updateContractData(row.id, 'tenant', e.target.value)}
                              onClick={(e) => e.stopPropagation()}
                              suppressHydrationWarning={true}
                              className="font-medium text-foreground bg-transparent border-0 hover:border-b hover:border-muted-foreground/30 focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-full"
                            />
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={row.property || ''}
                                onChange={(e) => updateContractData(row.id, 'property', e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                                suppressHydrationWarning={true}
                                className="text-muted-foreground bg-transparent border-0 hover:border-b hover:border-muted-foreground/30 focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-full"
                              />
                              {alertLevel === 'critical' && (
                                <AlertTriangle className="w-4 h-4 text-red-600" />
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <input
                              type="date"
                              value={row.startDate || ''}
                              onChange={(e) => updateContractData(row.id, 'startDate', e.target.value)}
                              onClick={(e) => e.stopPropagation()}
                              suppressHydrationWarning={true}
                              className="text-muted-foreground bg-transparent border-0 hover:border-b hover:border-muted-foreground/30 focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-full"
                            />
                          </td>
                          <td className="py-4 px-6">
                            <div className="text-sm">
                              <input
                                type="date"
                                value={row.endDate || ''}
                                onChange={(e) => updateContractData(row.id, 'endDate', e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                                suppressHydrationWarning={true}
                                className="text-muted-foreground bg-transparent border-0 hover:border-b hover:border-muted-foreground/30 focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-full"
                              />
                              {daysUntilExpiry > 0 && daysUntilExpiry <= 90 && (
                                <div className="text-xs text-red-600 font-medium">
                                  {daysUntilExpiry} gün kaldı
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <input
                              type="number"
                              value={Number(row.oldRent) || 0}
                              onChange={(e) => {
                                const newOldRent = Number(e.target.value) || 0;
                                const newNewRent = newOldRent * (1 + (Number(row.increaseRate) || 0) / 100);
                                updateContractData(row.id, 'oldRent', newOldRent);
                                updateContractData(row.id, 'newRent', newNewRent);
                              }}
                              onClick={(e) => e.stopPropagation()}
                              suppressHydrationWarning={true}
                              className="font-medium text-foreground bg-transparent border-0 hover:border-b hover:border-muted-foreground/30 focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-24 text-right"
                            />
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                value={Number(row.increaseRate) || 0}
                                onChange={(e) => {
                                  const newRate = Number(e.target.value) || 0;
                                  const newNewRent = (Number(row.oldRent) || 0) * (1 + newRate / 100);
                                  updateContractData(row.id, 'increaseRate', newRate);
                                  updateContractData(row.id, 'newRent', newNewRent);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                suppressHydrationWarning={true}
                                className="w-16 text-muted-foreground bg-transparent border-0 hover:border-b hover:border-muted-foreground/30 focus:border-b focus:border-primary focus:outline-none transition-all duration-200"
                              />
                              <span className="text-muted-foreground">%</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const newNewRent = (Number(row.oldRent) || 0) * 1.25;
                                  updateContractData(row.id, 'increaseRate', 25);
                                  updateContractData(row.id, 'newRent', newNewRent);
                                }}
                                suppressHydrationWarning={true}
                                className="px-2 py-1 text-xs font-medium bg-primary/10 hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 text-primary dark:text-primary-foreground rounded-md transition-colors border border-primary/20 dark:border-primary/30"
                              >
                                %25
                              </button>
                              <ArrowUpRight className="w-3 h-3 text-green-500" />
                            </div>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <input
                              type="number"
                              value={Number(row.newRent) || 0}
                              onChange={(e) => {
                                const newNewRent = Number(e.target.value) || 0;
                                const oldRent = Number(row.oldRent) || 1;
                                const newRate = ((newNewRent / oldRent) - 1) * 100;
                                updateContractData(row.id, 'newRent', newNewRent);
                                updateContractData(row.id, 'increaseRate', Math.round(newRate * 100) / 100);
                              }}
                              onClick={(e) => e.stopPropagation()}
                              suppressHydrationWarning={true}
                              className="font-medium text-foreground bg-transparent border-0 hover:border-b hover:border-muted-foreground/30 focus:border-b focus:border-primary focus:outline-none transition-all duration-200 w-24 text-right"
                            />
                          </td>
                          <td className="py-4 px-6 text-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                togglePaymentStatus(row.id);
                              }}
                              suppressHydrationWarning={true}
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1 ${
                                row.status === 'Ödendi'
                                  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50'
                                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                              }`}
                            >
                              {row.status === 'Ödendi' ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                              {row.status}
                            </button>
                          </td>
                          <td className="py-4 px-6 text-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteContract(row.id);
                              }}
                              suppressHydrationWarning={true}
                              className="p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Property Details Modal */}
      {showPropertyDetails && selectedProperty && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-3xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-foreground">Mülk Detayları</h3>
                <button
                  onClick={() => setShowPropertyDetails(false)}
                  suppressHydrationWarning={true}
                  className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Clock className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Kiracı</p>
                    <p className="font-medium text-foreground">{selectedProperty.tenant}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Mülk</p>
                    <p className="font-medium text-foreground">{selectedProperty.property}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Tapu No</p>
                    <p className="font-medium text-foreground">{selectedProperty.tapuNo}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Aylık Kira</p>
                    <p className="font-medium text-foreground">{formatTL(selectedProperty.amount)}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">DASK Sigorta</p>
                    <p className="font-medium text-foreground">{selectedProperty.dask}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Diğer Sigorta</p>
                    <p className="font-medium text-foreground">{selectedProperty.sigorta}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Sözleşme Başlangıç</p>
                    <p className="font-medium text-foreground">{selectedProperty.startDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Sözleşme Bitiş</p>
                    <p className="font-medium text-foreground">{selectedProperty.endDate}</p>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-xl p-4">
                  <p className="text-sm text-muted-foreground mb-2">Artış Oranı</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-foreground">{selectedProperty.increaseRate}%</span>
                    <ArrowUpRight className="w-5 h-5 text-green-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
