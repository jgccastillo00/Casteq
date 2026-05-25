import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomeView from "./components/HomeView";
import ServicesView from "./components/ServicesView";
import PortfolioView from "./components/PortfolioView";
import AboutView from "./components/AboutView";
import BlogView from "./components/BlogView";
import ContactView from "./components/ContactView";
import { Phone, Mail, MapPin, Facebook, ExternalLink, Zap } from "lucide-react";
import CompanyLogo from "./components/CompanyLogo";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [leadsList, setLeadsList] = useState<any[]>([]);
  const [prefillData, setPrefillData] = useState<any>(null);

  // Load current leads list from full-stack backend
  useEffect(() => {
    async function loadLeads() {
      try {
        const res = await fetch("/api/leads");
        const data = await res.json();
        if (data.success) {
          setLeadsList(data.data);
        }
      } catch (err) {
        console.error("Failed to load active leads:", err);
      }
    }
    loadLeads();
  }, []);

  // Update lead list dynamically on new submits
  const handleAddNewLead = (newLead: any) => {
    setLeadsList(prev => [newLead, ...prev]);
  };

  // Sizing prefill bridging to the contact view and triggering smooth scrolling
  const handleOpenConsultation = (prefill?: any) => {
    if (prefill) {
      setPrefillData(prefill);
    } else {
      setPrefillData(null);
    }
    setActiveTab("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="casteq-app" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* 1. Dynamic Header Navigation Bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenConsultation={() => handleOpenConsultation()} 
      />

      {/* 2. Primary Layout Render Routing */}
      <main className="flex-1">
        {activeTab === "home" && (
          <HomeView 
            onNavigate={setActiveTab} 
            onOpenConsultation={() => handleOpenConsultation()}
            leadsList={leadsList}
          />
        )}
        
        {activeTab === "services" && (
          <ServicesView 
            onOpenConsultation={handleOpenConsultation} 
          />
        )}
        
        {activeTab === "portfolio" && (
          <PortfolioView />
        )}
        
        {activeTab === "about" && (
          <AboutView />
        )}
        
        {activeTab === "blog" && (
          <BlogView />
        )}
        
        {activeTab === "contact" && (
          <ContactView 
            onAddLead={handleAddNewLead}
            prefillData={prefillData}
          />
        )}
      </main>

      {/* 3. High-Converting Visual Footer */}
      <footer id="casteq-footer" className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left pb-10 border-b border-slate-800">
            
            {/* Branding Column */}
            <div className="space-y-4 col-span-1 md:col-span-1">
              <div 
                className="flex items-center space-x-3 cursor-pointer" 
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white shadow">
                  <CompanyLogo className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="font-display font-bold text-xl tracking-tight text-white leading-none block">
                    Casteq<span className="text-teal-400">IT & Engineering</span>
                  </span>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest leading-none mt-0.5">
                    Casteq IT & Engineering
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-1">
                Delivering CCTV, Cabling, Wireless, Infrastructure & ICT Services
              </p>

              {/* Social Link block (Direct Facebook mapping) */}
              <div className="flex items-center space-x-3 pt-2">
                <a 
                  href="https://facebook.com/CasteqITE" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 hover:border-blue-500 hover:text-blue-400 flex items-center justify-center transition-all text-slate-300"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <span className="text-[10px] uppercase font-mono text-slate-500">facebook.com/CasteqITE</span>
              </div>
            </div>

            {/* Quick Sizing Navigation Links Column */}
            <div className="space-y-3.5">
              <h4 className="font-display font-semibold text-white uppercase text-xs tracking-wider">Guided Portals</h4>
              <ul className="space-y-2 text-xs">
                {["home", "services", "portfolio", "about", "blog", "contact"].map((tab) => (
                  <li key={tab}>
                    <button
                      onClick={() => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="hover:text-teal-400 transition-colors capitalize"
                    >
                      {tab === "blog" ? "Insights Newsroom" : `${tab} section`}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Engineering Services Capabilities Bar */}
            <div className="space-y-3.5 col-span-1 md:col-span-1">
              <h4 className="font-display font-semibold text-white uppercase text-xs tracking-wider">Expert Sizing Capacities</h4>
              <ul className="space-y-2 text-xs">
                <li>• Solar PV Installations</li>
                <li>• Structured Copper & Fiber Optic Cabling</li>
                <li>• IP CCTV Surveillance System</li>
                <li>• Biometrics Door Access System</li>
                <li>• IT Network Infrastructure Services</li>
                <li>• Enterprise Grade WiFi System</li>
                <li>• IP Phone PABX System</li>
               
              </ul>
            </div>

            {/* Registered Location stats and contacts */}
            <div className="space-y-3.5 col-span-1 md:col-span-1">
              <h4 className="font-display font-semibold text-white uppercase text-xs tracking-wider">Contact & Office</h4>
              <ul className="space-y-2 text-xs">
                <li className="flex items-start">
                  <MapPin className="w-4 h-4 text-teal-400 mr-2 shrink-0" />
                  <span>Bacoor City, Cavite, Philippines</span>
                </li>
                <li className="flex items-start">
                  <Phone className="w-4 h-4 text-cyan-400 mr-2 shrink-0 animate-pulse" />
                  <a href="tel:+639351954547" className="hover:text-white font-semibold flex items-center">
                    +63 935 195 4547
                  </a>
                </li>
                <li className="flex items-start">
                  <Mail className="w-4 h-4 text-emerald-400 mr-2 shrink-0" />
                  <a href="mailto:casteq.ite@gmail.com" className="hover:text-white">
                    casteq.ite@gmail.com
                  </a>
                </li>
                
              </ul>
            </div>

          </div>

          {/* Copy section */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Casteq IT & Engineering. All Rights Reserved.</p>
            <div className="flex space-x-4 mt-4 sm:mt-0 font-mono text-[10px] uppercase">
              <span>PEC Compliant</span>
              <span>•</span>
              <span>PCAB Registered Contractor</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
