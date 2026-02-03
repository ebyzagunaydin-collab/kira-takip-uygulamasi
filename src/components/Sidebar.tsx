'use client';

import React from 'react';
import { BarChart3, Building, FileText, Settings } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 border-r border-border bg-card p-8 hidden md:flex flex-col justify-between">
      <div className="flex flex-col gap-8">
        {/* User Profile / Brand */}
        <div className="flex items-center gap-3 px-2">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-border" data-alt="Profile picture of the property manager" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_WzxfLiXQWHKC9EWXfGdK7qs-nQSjaSmMOASJvbAbQWa1SZnSxaCAj0sD9jjYCf8vK9d20euYoGo3Yx56dkMfpIzV05r9vSwzHG2DHbOXBVZAvpDkqQ__SoljGVYHIGkC7_2DDWqZqLwPnBSWGai2tQzRQIRr2pf-1n2SVZLhntMAG5FX6nPQ2gDG03MhjpyLDlijGnjVchxZ4WF4bmfgkdD-UpN4eC1fmI6CqFVTHsqmzOI1T9onXjO37ZK4ZNI5JrChAIxHKrI")' }}></div>
          <div className="flex flex-col">
            <h1 className="text-foreground text-base font-medium leading-normal">Hakkı Günaydın</h1>
            <p className="text-muted-foreground text-sm font-normal leading-normal">Portföy Yöneticisi</p>
          </div>
        </div>
        
        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary text-primary-foreground group transition-colors" href="#">
            <BarChart3 className="w-5 h-5" />
            <p className="text-sm font-medium leading-normal">Dashboard</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors group" href="#">
            <Building className="w-5 h-5" />
            <p className="text-sm font-medium leading-normal">Mülklerim</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors group" href="/vergi-analizi" target="_blank">
            <FileText className="w-5 h-5" />
            <p className="text-sm font-medium leading-normal">2026 Vergi Raporu</p>
          </a>
          <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors group" href="#">
            <Settings className="w-5 h-5" />
            <p className="text-sm font-medium leading-normal">Ayarlar</p>
          </a>
        </nav>
      </div>
      
      {/* Logout */}
      <button className="flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg h-10 px-4 bg-accent hover:bg-accent/80 text-foreground text-sm font-bold leading-normal transition-colors">
        <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span className="truncate">Çıkış Yap</span>
      </button>
    </aside>
  );
}
