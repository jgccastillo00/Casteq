import React, { useState } from "react";
import { 
  Phone, Sparkles, ShieldCheck, Zap, Network, Sun, Wind, 
  UserCheck, ArrowRight, CheckCircle, Database, ShieldAlert, Award,
  Wifi, Lock
} from "lucide-react";
import { SERVICES, TRUST_SIGNALS, PROJECTS } from "../data";
import { ServiceCategory } from "../types";

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  onOpenConsultation: () => void;
  leadsList: any[];
}

export default function HomeView({ onNavigate, onOpenConsultation, leadsList }: HomeViewProps) {
  const [selectedSector, setSelectedSector] = useState<"all" | "Residential" | "Commercial" | "Industrial">("all");

  const filteredServices = (selectedSector === "all"
    ? SERVICES
    : SERVICES.filter(s => s.marketSectors.includes(selectedSector))
  ).filter(s => s.category !== ServiceCategory.HVAC_COOLING && s.category !== ServiceCategory.ELECTRICAL_ENG);

  // Helper matching Lucide icon dynamically
  const renderCategoryIcon = (iconName: string, className: string = "w-6 h-6") => {
    switch (iconName) {
      case "Network": return <Network className={className} />;
      case "ShieldAlert": return <ShieldAlert className={className} />;
      case "Zap": return <Zap className={className} />;
      case "Sun": return <Sun className={className} />;
      case "Wind": return <Wind className={className} />;
      case "UserCheck": return <UserCheck className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  return (
    <div id="home-view" className="space-y-16 sm:space-y-24 bg-slate-950 text-white min-h-screen">
      
      {/* 1. Hero Showcase Section */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pb-28 lg:pt-20">
        
        {/* Background Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        
        {/* Glowing Ambient Drops */}
        <div className="absolute top-20 left-10 lg:left-1/4 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-10 lg:right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse duration-5000" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            
            {/* Direct copywriting text block */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Trust Badge Indicator */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-300">
                <span className="w-2.5 h-2.5 bg-teal-400 rounded-full animate-ping" />
                <span className="text-[11px] font-mono tracking-wider uppercase font-semibold">
                  Engineering Standards & IT Integrator
                </span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
                Smart Infrastructure <br />
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-amber-300 bg-clip-text text-transparent">
                  Built to Perform. Engineered for Trust.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Empowering businesses across NCR and South Luzon with core systems integration—spanning structured copper and fiber networking, intelligent HD surveillance, and smart solar energy systems.
              </p>

              {/* Major statistics bar */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-800/80 max-w-xl">
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-teal-400">{TRUST_SIGNALS.yearsExperience}</p>
                  <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1">Years of Activity</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-cyan-400">{TRUST_SIGNALS.projectsCompleted}</p>
                  <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1">Projects Delivered</p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-amber-400">{TRUST_SIGNALS.clientSatisfaction}</p>
                  <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-wider mt-1">Client Satisfaction</p>
                </div>
              </div>

              {/* Conversion Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  id="hero-services-cta"
                  onClick={() => onNavigate("services")}
                  className="px-8 py-4 rounded-xl text-sm font-bold text-slate-900 bg-gradient-to-r from-teal-400 to-cyan-400 hover:shadow-lg hover:shadow-teal-500/10 hover:scale-[1.01] transition-all flex items-center justify-center space-x-2"
                >
                  <span>Explore Guided Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-consult-cta"
                  onClick={onOpenConsultation}
                  className="px-8 py-4 rounded-xl text-sm font-semibold text-white bg-slate-900 border border-slate-700 hover:bg-slate-850 hover:border-slate-650 transition-all flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>Launch Smart Estimator</span>
                </button>
              </div>

              {/* Key Trust Seals */}
              <div className="flex flex-wrap items-center gap-6 pt-3 text-slate-400 text-xs font-mono">
                <span className="flex items-center space-x-1.5 bg-slate-900/50 px-2.5 py-1 rounded border border-slate-800">
                  <Award className="w-3.5 h-3.5 text-teal-400" />
                  <span>PCAB Registered</span>
                </span>
                <span className="flex items-center space-x-1.5 bg-slate-900/50 px-2.5 py-1 rounded border border-slate-800">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>PEC & NFPA Compliant</span>
                </span>
                <span className="flex items-center space-x-1.5 bg-slate-900/50 px-2.5 py-1 rounded border border-slate-800">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>EE Registered Engineers</span>
                </span>
              </div>

            </div>

            {/* Visual Conversion Card (Smart estimation mockup & interactive live lead feed card!) */}
            <div className="lg:col-span-5 mt-12 lg:mt-0">
              <div className="rounded-2xl bg-gradient-to-b from-slate-850 to-slate-950 p-[1px] border border-slate-800 shadow-2xl relative">
                
                {/* Glowing border effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-amber-500/5 rounded-2xl pointer-events-none" />
                
                <div className="bg-slate-900/90 rounded-2xl p-6 space-y-6 relative z-10 text-left">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="font-display font-semibold text-lg text-white flex items-center space-x-2">
                        <Database className="w-5 h-5 text-teal-400" />
                        <span>Work History Feed</span>
                      </h3>
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Metro Manila / Luzon Activity</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/20 text-teal-400 font-mono text-[10px] uppercase tracking-wider animate-pulse">
                      Live Database
                    </span>
                  </div>

                  {/* Scrollable leads / service logs (Dynamic lead generation metrics) */}
                  <div className="space-y-4 max-h-[290px] overflow-y-auto pr-1 no-scrollbar">
                    {leadsList && leadsList.length > 0 ? (
                      leadsList.slice(0, 4).map((lead, i) => (
                        <div 
                          key={lead.id || i}
                          className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-all space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-100">{lead.name.replace(/(..)(.*)(..)/, "$1***$3")}</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {new Date(lead.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 rounded bg-slate-800/60 text-[10px] font-mono text-cyan-300">
                              {lead.interest}
                            </span>
                            <span className="inline-flex items-center text-[10px] text-teal-400 font-mono">
                              <span className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-1.5 inline-block"></span>
                              Invoiced Inquiry
                            </span>
                          </div>

                          <p className="text-slate-400 italic text-[11px] leading-relaxed line-clamp-2">
                            &ldquo;{lead.message}&rdquo;
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-slate-500 py-6 text-xs font-mono">No recent leads loaded</p>
                    )}
                  </div>

                  {/* Immediate Lead capture magnet targeting home builders and offices */}
                  <div className="bg-gradient-to-br from-teal-500/10 to-transparent p-4 rounded-xl border border-teal-500/20 space-y-3">
                    <p className="text-xs text-slate-200 font-semibold leading-snug">
                      Is your building compliant under Philippine Structural Code?
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Instantly crosscheck layouts or compute initial Solar panel payloads with our AI.
                    </p>
                    <button
                      onClick={onOpenConsultation}
                      className="w-full py-2.5 rounded-lg text-xs font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center space-x-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Start Free Advisory Session</span>
                    </button>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. One Stop. Total Protection. (Casteq Brand Banner Ribbon Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-10 shadow-2xl relative overflow-hidden text-center">
          
          {/* Subtle brand borders matching the company blue accents */}
          <div className="absolute top-0 left-0 w-2 h-full bg-teal-500" />
          <div className="absolute top-0 right-0 w-2 h-full bg-cyan-500" />
          
          <div className="max-w-3xl mx-auto space-y-3 mb-10 text-center">
            <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-teal-400 font-bold bg-teal-400/5 px-2.5 py-1 rounded-full border border-teal-500/10">
              CONNECTING. SECURING. EMPOWERING.
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
              One Stop. Total Protection.
            </h2>
            <p className="text-slate-350 text-xs sm:text-sm font-sans">
              COMPLETE SOLUTIONS FOR YOUR HOME AND BUSINESS — SECURITY PERFORMANCE SERVICE YOU CAN TRUST
            </p>
          </div>

          {/* 6 core visual cards exactly copying the image labels and descriptions */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 pt-2">
            {[
              {
                title: "CCTV",
                desc1: "HD Camera Systems",
                desc2: "24/7 Security",
                icon: <ShieldAlert className="w-6 h-6 text-teal-400" />,
                id: "banner-cctv"
              },
              {
                title: "WIFI",
                desc1: "Stable Connection",
                desc2: "for Home & Business",
                icon: <Wifi className="w-6 h-6 text-cyan-400" />,
                id: "banner-wifi"
              },
              {
                title: "IT SERVICES",
                desc1: "Setup, Maintenance",
                desc2: "& Technical Support",
                icon: <Database className="w-6 h-6 text-amber-400" />,
                id: "banner-it"
              },
              {
                title: "E-FENCE",
                desc1: "Perimeter Security",
                desc2: "System",
                icon: <Lock className="w-6 h-6 text-emerald-400" />,
                id: "banner-efence"
              },
              {
                title: "TELEPHONY",
                desc1: "Smart Communication",
                desc2: "Solutions",
                icon: <Phone className="w-6 h-6 text-blue-400" />,
                id: "banner-telephony"
              },
              {
                title: "FIBER CABLING",
                desc1: "High-Speed Network",
                desc2: "Infrastructure",
                icon: <Network className="w-6 h-6 text-indigo-400" />,
                id: "banner-fiber"
              }
            ].map((item) => (
              <div 
                key={item.id}
                className="bg-slate-950 p-5 rounded-xl border border-slate-850 hover:border-teal-500/30 transition-all hover:scale-[1.02] duration-300 flex flex-col items-center text-center space-y-3.5 relative overflow-hidden group shadow-md"
              >
                {/* Background active hover glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-teal-400/20 transition-colors">
                  {item.icon}
                </div>
                
                <div className="space-y-1">
                  <h4 className="font-display font-extrabold text-sm sm:text-base text-white tracking-wider group-hover:text-teal-300 transition-colors">
                    {item.title}
                  </h4>
                  <div className="pt-2 border-t border-slate-900 group-hover:border-slate-800 transition-colors">
                    <p className="text-[11px] text-slate-350 leading-relaxed font-sans">{item.desc1}</p>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{item.desc2}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Banner footer stamp reproducing the image trust parameters */}
          <div className="pt-8 mt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
              <span>Your trusted partner, <strong className="text-white">Casteq IT & Engineering</strong></span>
            </span>
            <div className="flex items-center space-x-6 text-[11px]">
              <span className="text-slate-300">★ Trusted Quality</span>
              <span>•</span>
              <span className="text-slate-300">★ Reliable Service</span>
              <span>•</span>
              <span className="text-slate-300">★ Complete Solutions</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Focused Core Services Quick View Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-[11px] font-mono uppercase tracking-widest text-teal-400 font-bold bg-teal-400/5 px-3 py-1 rounded-full border border-teal-500/10">
            Professional Competencies
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Comprehensive Engineering & System Solutions
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            We operate at the intersection of information technology, security protection systems, and renewable green arrays, adhering to local certifications.
          </p>

          {/* Sector Quick Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {(["all", "Residential", "Commercial", "Industrial"] as const).map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium font-sans border transition-all ${
                  selectedSector === sector
                    ? "bg-teal-500 text-slate-900 border-teal-400 font-bold shadow-md shadow-teal-500/10"
                    : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                }`}
              >
                {sector === "all" ? "All Sectors" : `${sector} Spec`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12 items-stretch">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="group rounded-xl bg-slate-900/60 p-6 border border-slate-800/80 hover:border-teal-500/40 hover:bg-slate-900/90 transition-all duration-300 flex flex-col justify-between text-left shadow-lg"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-gradient-to-br group-hover:from-teal-400 group-hover:to-cyan-400 group-hover:text-slate-950 transition-all duration-300">
                  {renderCategoryIcon(service.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{service.category}</span>
                  <h3 className="font-display font-bold text-xl text-white mt-1 group-hover:text-teal-300 transition-colors">
                    {service.title}
                  </h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {service.shortDesc}
                </p>
                <ul className="space-y-2 pt-2 text-xs text-slate-400">
                  {service.features.slice(0, 3).map((feat, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-teal-400 mr-2 font-mono">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400 hover:text-slate-300">Est. Range: <span className="text-teal-400 block font-semibold mt-0.5">{service.estPriceRange.split(" ")[0]}</span></span>
                <button
                  onClick={() => onNavigate("services")}
                  className="px-4 py-2 rounded-lg text-xs font-bold text-teal-300 bg-slate-800/60 group-hover:bg-teal-500 group-hover:text-slate-900 transition-all flex items-center space-x-1"
                >
                  <span>Build System Sizing</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Social Proof & Trust Testimonials Panel */}
      <section className="bg-slate-900/40 border-y border-slate-800/80 py-20 relative overflow-hidden">
        
        {/* Abstract subtle circle mesh */}
        <div className="absolute left-1/2 -translate-x-1/2 top-12 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 position: relative z-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto pb-12">
            <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold bg-cyan-400/5 px-3 py-1 rounded-full border border-cyan-500/10">
              Contractor Trust
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Endorsed by Top Property Owners
            </h2>
            <p className="text-slate-400 text-sm">
              Read how residential home builders and logistics providers evaluate the durability and promptness of our technical field deployments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRUST_SIGNALS.testimonials.map((test, index) => (
              <div 
                key={index}
                className="bg-slate-900/60 rounded-xl p-6 border border-slate-800/80 hover:border-slate-700 transition-all shadow-md text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Testimonial Quote */}
                  <p className="text-slate-300 font-sans italic text-sm leading-relaxed">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center space-x-3.5 pt-6 border-t border-slate-800/60 mt-6">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold font-display text-sm ${test.avatarBg}`}>
                    {test.author[0]}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-slate-150">{test.author}</h4>
                    <p className="text-xs text-slate-400 font-mono">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Core Accreditations Showcase */}
          <div className="mt-16 pt-12 border-t border-slate-800/80">
            <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest text-center mb-8">
              Recognized Regulatory Compliance & Frameworks
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TRUST_SIGNALS.accreditations.map((acc, index) => (
                <div 
                  key={index}
                  className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex items-center space-x-3 text-left"
                >
                  <div className="p-1 px-2 rounded-md bg-amber-500/10 text-amber-400 text-xs font-mono font-bold">
                    Reg
                  </div>
                  <p className="text-xs text-slate-300 leading-snug">{acc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Conversion Trigger Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-teal-900/60 via-slate-900 to-cyan-950 p-8 sm:p-12 border border-teal-500/20 text-center space-y-6">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-[10px] uppercase tracking-wider">
            <Phone className="w-3.5 h-3.5 animate-bounce" />
            <span>Schedule Site Assessment</span>
          </span>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight max-w-3xl mx-auto text-white">
            Secure compliant layouts before your building permit deadline.
          </h2>
          
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Avoid installation rework and penalty fees. Connect directly with our engineering team to evaluate solar capacity inputs and commercial cabling routes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              id="cta-home-contact"
              onClick={() => onNavigate("contact")}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-100 active:scale-95 transition-all text-center"
            >
              Get Booking Calendar
            </button>
            
            <button
              id="cta-home-chat"
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-teal-400 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Diagnose Layout with AI</span>
            </button>
          </div>

          <div className="pt-4 flex items-center justify-center space-x-6 text-[11px] font-mono text-slate-400">
            <span>✓ No-obligation basic sizing report</span>
            <span>✓ Under 24-hr layout response</span>
            <span>✓ Site surveys within NCR</span>
          </div>

        </div>
      </section>

    </div>
  );
}
