import React, { useState } from "react";
import { Phone, Menu, X, Sparkles, Zap } from "lucide-react";
import CompanyLogo from "./CompanyLogo";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenConsultation: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "about", label: "About" },
    { id: "blog", label: "Insights" },
    { id: "contact", label: "Contact Us" }
  ];

  return (
    <header id="casteq-header" className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Title */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform duration-300">
              <CompanyLogo className="w-7 h-7 text-white" />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-500 rounded-full flex items-center justify-center animate-ping">
                <Zap className="w-2 h-2 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-500 rounded-full flex items-center justify-center">
                <Zap className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-teal-400 bg-clip-text text-transparent">
                Casteq<span className="text-teal-400"> IT & Engineering</span>
              </span>
              <p className="text-[9px] font-mono text-slate-400 uppercase tracking-wider leading-none mt-0.5">
                Casteq IT & Engineering
              </p>
            </div>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-300 border border-teal-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action CTA Group (High conversion phone and modal targets) */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Click-to-Dial Phone Icon with stats context */}
            <a 
              href="tel:+639351954547" 
              className="flex items-center space-x-2.5 text-slate-300 hover:text-teal-400 transition-colors group"
            >
              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-slate-700 transition-colors">
                <Phone className="w-4 h-4 text-teal-400 group-hover:animate-bounce" />
              </div>
              <div className="text-left leading-none">
                <p className="text-[10px] font-mono text-slate-400 uppercase">Consult an Engineer</p>
                <p className="text-sm font-semibold text-white tracking-wide mt-0.5">+63 935 195 4547</p>
              </div>
            </a>

            {/* Smart Consultant Quick Trigger CTA */}
            <button
              id="header-ai-consult-btn"
              onClick={onOpenConsultation}
              className="relative overflow-hidden px-5 py-2.5 rounded-xl text-sm font-bold text-slate-900 bg-gradient-to-r from-amber-400 via-teal-400 to-cyan-400 shadow-md shadow-amber-400/10 hover:shadow-cyan-400/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 text-slate-900 animate-pulse" />
              <span>AI Estimate</span>
            </button>
          </div>

          {/* Mobile hamburger menu key */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onOpenConsultation}
              className="p-2 rounded-lg bg-gradient-to-r from-amber-500/10 to-teal-500/10 border border-teal-500/20 text-teal-400"
            >
              <Sparkles className="w-5 h-5 animate-pulse" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Panel */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="md:hidden bg-slate-950/95 border-b border-slate-800 text-white py-4 px-4 space-y-3 shadow-inner animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`py-3 px-4 rounded-xl font-sans text-sm font-medium text-left transition-all duration-200 ${
                  activeTab === item.id
                    ? "bg-slate-800 text-teal-400 border border-teal-500/20 font-bold"
                    : "text-slate-300 hover:bg-slate-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col space-y-3">
            <a 
              href="tel:+639351954547" 
              className="flex items-center space-x-3 text-slate-300 p-2 rounded-xl hover:bg-slate-900 transition-colors"
            >
              <Phone className="w-5 h-5 text-teal-400" />
              <div>
                <p className="text-[10px] font-mono text-slate-400 uppercase">Consult an Engineer</p>
                <p className="text-sm font-semibold text-white">+63 935 195 4547</p>
              </div>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3.5 rounded-xl text-center text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-teal-400 to-cyan-500 shadow-lg shadow-teal-500/10 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-slate-950 animate-bounce" />
              <span>AI Engineering Estimate</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
