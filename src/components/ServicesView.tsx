import React, { useState } from "react";
import { SERVICES } from "../data";
import { ServiceCategory } from "../types";
import { 
  Network, ShieldAlert, Zap, Sun, Wind, UserCheck, 
  ArrowRight, Sparkles, Check, Info, Calculator, MessageSquare, ClipboardList
} from "lucide-react";

interface ServicesViewProps {
  onOpenConsultation: (prefillData?: any) => void;
}

export default function ServicesView({ onOpenConsultation }: ServicesViewProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  
  // Interactive Custom Sizing & Price Calculator State
  const [calcCategory, setCalcCategory] = useState<ServiceCategory>(ServiceCategory.SOLAR_POWER);
  const [calcSector, setCalcSector] = useState<"residential" | "commercial" | "industrial">("commercial");
  const [calcScale, setCalcScale] = useState<number>(10); // kWp for solar, drops for cabling, cameras for CCTV
  const [isCalculated, setIsCalculated] = useState(true);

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

  const selectedService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  // Logic of specialized pricing calculator for industrial components
  const handleCalculate = () => {
    setIsCalculated(true);
  };

  // Sizing pricing calculations
  const calculateSystemMetrics = () => {
    let priceRange = "₱0 - ₱0";
    let specs: string[] = [];
    let scaleLabel = "";
    
    if (calcCategory === ServiceCategory.SOLAR_POWER) {
      scaleLabel = `${calcScale} kWp Rooftop Grid`;
      const baseCost = calcScale * (calcSector === "residential" ? 55000 : 48000);
      priceRange = `₱${Math.round(baseCost * 0.9).toLocaleString()} - ₱${Math.round(baseCost * 1.1).toLocaleString()}`;
      specs = [
        `Required Rooftop Space: approx. ${calcScale * 8} to ${calcScale * 10} sqm`,
        `Estimated Monthly Generation: ~${Math.round(calcScale * 4.3 * 30)} kWh`,
        `Estimated Meralco Credit Value: ~₱${Math.round(calcScale * 4.3 * 30 * 12).toLocaleString()}/month`,
        `Inverter spec: Compliance grid-tie anti-islanding protocol approved`
      ];
    } else if (calcCategory === ServiceCategory.IT_NETWORKING) {
      scaleLabel = `${calcScale} IP / Structured Drops`;
      const baseCost = calcScale * 2500 + 15000; // 2500 per drop + switches/rack cost
      priceRange = `₱${Math.round(baseCost * 0.95).toLocaleString()} - ₱${Math.round(baseCost * 1.15).toLocaleString()}`;
      specs = [
        `Layout Cabling standard: Cat6A UL structured copper lines`,
        `Included Patch Panels: ${calcScale > 48 ? "2x 48-Port" : "1x 24/48-Port"} gigabit arrays`,
        `Core Backbone: 10Gbps SFP+ optic inter-switch links`,
        `Fluke Certification report provided upon final handover`
      ];
    } else if (calcCategory === ServiceCategory.SECURITY_CCTV) {
      scaleLabel = `${calcScale} Smart IP Multi-Cameras`;
      const baseCost = calcScale * 9500 + 12000; // 9500 per 4K camera + NVR/Storage cost
      priceRange = `₱${Math.round(baseCost * 0.9).toLocaleString()} - ₱${Math.round(baseCost * 1.1).toLocaleString()}`;
      specs = [
        `Video Stream Resolution: Ultra-HD 4K (8 Megapixel) IP streams`,
        `Required hard-drive storage scale: ~${Math.round(calcScale * 40 * 30 / 1000)} TB for 30 days H.265 archive`,
        `Perimeter Protection: Active smart tripwire AI analytics alerts activated`
      ];
    } else if (calcCategory === ServiceCategory.ELECTRICAL_ENG) {
      scaleLabel = `Electrical distribution sizing estimate`;
      const baseCost = calcSector === "residential" ? 45000 : calcSector === "commercial" ? 180000 : 350000;
      priceRange = `₱${Math.round(baseCost * 0.9).toLocaleString()} - ₱${Math.round(baseCost * 1.2).toLocaleString()}`;
      specs = [
        `Main Breaker protection rating calculated strictly to PEC code`,
        `Compliance testing: Full copper ground bus audit and voltage drop checks`,
        `Deliverables: Signed As-Built electrical design layouts by corporate PEE`
      ];
    } else {
      scaleLabel = "General industrial setup";
      priceRange = "₱45,000 - ₱250,000 (Custom Scope)";
      specs = ["Fully integrated customized site blueprint designed by registered engineering leads."];
    }

    return { priceRange, specs, scaleLabel };
  };

  const currentCalcResult = calculateSystemMetrics();

  // Send prefills directly to AI consultation layout
  const handlePrefillConsult = () => {
    const dataString = `Sizing Calculation Request:\n- Category: ${calcCategory}\n- Sector: ${calcSector}\n- System Scale: ${currentCalcResult.scaleLabel}\n- Estimated Price Bracket: ${currentCalcResult.priceRange}`;
    onOpenConsultation({
      category: calcCategory,
      sector: calcSector,
      scale: currentCalcResult.scaleLabel,
      message: `Hi Casteq IT & Engineering Team, I constructed an initial system sizing estimate using your website sizing calculator: Category: ${calcCategory}, Sector: ${calcSector}, System Scale: ${currentCalcResult.scaleLabel}. I would like to schedule a formal cabling or solar inspection of our premises to lock in a confirmed final proposal.`
    });
  };

  return (
    <div id="services-view" className="space-y-16 sm:space-y-24 py-12 sm:py-20 bg-slate-950 text-white text-left">
      
      {/* Page Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-l-4 border-cyan-500 pl-6 space-y-4 max-w-3xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-cyan-400 font-semibold bg-cyan-400/5 px-3 py-1 rounded-full border border-cyan-500/10 inline-block font-sans">
            Specialized Solutions
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            High-Performance Systems <br />
            & Turnkey Infrastructure
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            All deployments are managed, calibrated, and certified under strict compliance metrics. Review our specific capacities and use our interactive system sizing tool below.
          </p>
        </div>
      </section>

      {/* Services Grid with detailed modal focus key */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Services Left List selectors */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2 font-semibold">
              Select a solution to review specifics
            </p>
            
            <div className="space-y-3">
              {SERVICES.map((serv) => (
                <button
                  key={serv.id}
                  onClick={() => setSelectedServiceId(serv.id)}
                  className={`w-full py-4 px-5 rounded-xl text-left border transition-all flex items-start space-x-4 ${
                    selectedService.id === serv.id
                      ? "bg-gradient-to-r from-teal-500/10 to-slate-900 border-teal-500 shadow-md"
                      : "bg-slate-900/60 border-slate-850 hover:bg-slate-900/40 hover:border-slate-700"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selectedService.id === serv.id ? "bg-teal-500 text-slate-950" : "bg-slate-850 text-slate-400"
                  }`}>
                    {renderCategoryIcon(serv.iconName, "w-5 h-5")}
                  </div>
                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 block uppercase leading-none">{serv.category}</span>
                    <span className="font-display font-semibold text-sm text-slate-100 block transition-colors group-hover:text-white">
                      {serv.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Service Details Detail board (Right Panel) */}
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6 shadow-xl relative overflow-hidden">
            
            {/* Soft decorative backdrop element */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/5 rounded-full blur-2xl" />

            <div className="space-y-2 border-b border-slate-800 pb-5">
              <span className="px-2.5 py-1 rounded bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-mono uppercase tracking-wider font-semibold">
                {selectedService.category}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-3 leading-snug">
                {selectedService.title}
              </h2>
            </div>

            <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
              {selectedService.longDesc}
            </p>

            {/* Structured Features Bullet list */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-teal-300 uppercase tracking-wider font-bold">Key Technical Modules</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedService.features.map((feat, i) => (
                  <li key={i} className="flex items-start bg-slate-950 p-2.5 rounded-lg border border-slate-850">
                    <Check className="w-4 h-4 text-teal-400 mr-2 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-300 font-sans leading-tight">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical specs & Compliance limits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-800/80">
              
              <div className="space-y-2">
                <h4 className="text-xs font-mono text-cyan-300 uppercase tracking-wider font-bold inline-flex items-center">
                  <ClipboardList className="w-3.5 h-3.5 mr-1" />
                  <span>Quality Certifications</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {selectedService.specs.map((spec, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-cyan-400 mr-1.5 font-mono">▸</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono text-amber-300 uppercase tracking-wider font-bold inline-flex items-center">
                  <Info className="w-3.5 h-3.5 mr-1" />
                  <span>Expected System Value</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-400">
                  {selectedService.benefits.map((ben, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-amber-400 mr-1.5 font-mono">▸</span>
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 bg-slate-950/40 p-4 rounded-xl">
              <div>
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Project Price Allocation Range</p>
                <p className="text-lg font-bold text-teal-400 mt-1">{selectedService.estPriceRange}</p>
              </div>

              <button
                onClick={() => {
                  onOpenConsultation({
                    category: selectedService.category,
                    message: `Hi, I am interested in Casteq IT & Engineering's: ${selectedService.title}. I would like to schedule an engineering call or a site survey of our property to map this specific solution.`
                  });
                }}
                className="px-6 py-3 rounded-xl text-xs font-bold text-slate-900 bg-teal-400 hover:bg-teal-300 hover:scale-[1.01] active:scale-95 transition-all flex items-center space-x-1.5 shadow"
              >
                <span>Request Custom Layout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Interactive Sizing Pricing Estimator Configurator (Lead-magnet target) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden">
          
          <div className="p-6 sm:p-10 border-b border-slate-800 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-2">
                <span className="text-amber-400 font-mono text-xs uppercase tracking-wider flex items-center justify-center sm:justify-start space-x-1 font-bold">
                  <Calculator className="w-4 h-4 animate-pulse mr-1 text-amber-400" />
                  <span>Sizing & Financial Estimation Module</span>
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  Design Your Setup and Calculate Sizing
                </h3>
                <p className="text-slate-400 text-sm max-w-2xl">
                  Adjust metrics below to compute initial physical space requirements, capacity ratings, and standard budget windows compliant with PEC codes.
                </p>
              </div>
              <span className="px-3 py-1 bg-slate-800 rounded-lg text-slate-400 font-mono text-[10px] uppercase border border-slate-700 mx-auto sm:mx-0">
                v2.4-Active Config
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Input Config Form details */}
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 border-b lg:border-b-0 lg:border-r border-slate-800 text-left">
              
              {/* Category selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-350 block uppercase">1. Choose System Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {([
                    ServiceCategory.SOLAR_POWER,
                    ServiceCategory.IT_NETWORKING,
                    ServiceCategory.SECURITY_CCTV,
                    ServiceCategory.ELECTRICAL_ENG
                  ] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCalcCategory(cat)}
                      className={`p-3 rounded-xl border text-xs font-medium text-center transition-all ${
                        calcCategory === cat
                          ? "bg-teal-500/10 border-teal-500 text-teal-300 font-bold"
                          : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      {cat.split(" ")[0]} {cat.split(" ")[1] || ""}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sector targeting */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-350 block uppercase">2. Building Space Sector</label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: "residential", label: "Residential" },
                    { id: "commercial", label: "Commercial / Office" },
                    { id: "industrial", label: "Warehouse / Factory" }
                  ] as const).map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => setCalcSector(sec.id)}
                      className={`p-3 rounded-xl border text-xs font-medium text-center transition-all ${
                        calcSector === sec.id
                          ? "bg-cyan-500/10 border-cyan-500 text-cyan-300 font-bold"
                          : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800"
                      }`}
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizing scale slider dynamically changed based on selection */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-mono text-slate-350 uppercase">
                    {calcCategory === ServiceCategory.SOLAR_POWER && "3. Rooftop Solar Panel Capacity (kWp)"}
                    {calcCategory === ServiceCategory.IT_NETWORKING && "3. Number of Targeted Network Cabling Drops"}
                    {calcCategory === ServiceCategory.SECURITY_CCTV && "3. Number of Smart HD CCTV IP Cameras"}
                    {calcCategory === ServiceCategory.ELECTRICAL_ENG && "3. Peak load index (Amperes)"}
                  </label>
                  <span className="font-mono text-sm px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-teal-300 font-bold">
                    {calcScale} {calcCategory === ServiceCategory.SOLAR_POWER ? "kWp" : calcCategory === ServiceCategory.IT_NETWORKING ? "Drops" : calcCategory === ServiceCategory.SECURITY_CCTV ? "Cams" : "Amps"}
                  </span>
                </div>

                <input 
                  type="range"
                  min={calcCategory === ServiceCategory.SOLAR_POWER ? 3 : calcCategory === ServiceCategory.IT_NETWORKING ? 12 : calcCategory === ServiceCategory.SECURITY_CCTV ? 4 : 50}
                  max={calcCategory === ServiceCategory.SOLAR_POWER ? 100 : calcCategory === ServiceCategory.IT_NETWORKING ? 300 : calcCategory === ServiceCategory.SECURITY_CCTV ? 64 : 1200}
                  step={calcCategory === ServiceCategory.SOLAR_POWER ? 1 : calcCategory === ServiceCategory.IT_NETWORKING ? 6 : calcCategory === ServiceCategory.SECURITY_CCTV ? 2 : 25}
                  value={calcScale}
                  onChange={(e) => {
                    setCalcScale(parseInt(e.target.value));
                    setIsCalculated(true);
                  }}
                  className="w-full accent-teal-400 bg-slate-950 h-2 rounded-lg cursor-pointer"
                />
                
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span>
                    {calcCategory === ServiceCategory.SOLAR_POWER && "3 kWp (Starter Residential)"}
                    {calcCategory === ServiceCategory.IT_NETWORKING && "12 Outlets (Small Office)"}
                    {calcCategory === ServiceCategory.SECURITY_CCTV && "4 IP CAM (Home Security)"}
                    {calcCategory === ServiceCategory.ELECTRICAL_ENG && "50 Amps (Standard Res)"}
                  </span>
                  <span>
                    {calcCategory === ServiceCategory.SOLAR_POWER && "100 kWp (Industrial Power)"}
                    {calcCategory === ServiceCategory.IT_NETWORKING && "300 Outlets (Multifloor BPO)"}
                    {calcCategory === ServiceCategory.SECURITY_CCTV && "64 IP CAM (Large Depot)"}
                    {calcCategory === ServiceCategory.ELECTRICAL_ENG && "1200 Amps (High Volt Sub)"}
                  </span>
                </div>
              </div>

            </div>

            {/* Sizing Calculations result detail screen (Right) */}
            <div className="lg:col-span-5 p-6 sm:p-10 bg-slate-950/60 text-left flex flex-col justify-between">
              
              <div className="space-y-6">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Estimated System Layout Report</p>
                
                <div className="space-y-1">
                  <p className="text-xs text-slate-400">Scale Specification Configured:</p>
                  <p className="font-display font-extrabold text-xl sm:text-2xl text-teal-400 tracking-tight">
                    {currentCalcResult.scaleLabel}
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-1">
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Estimated Budget Bracket Standard</p>
                  <p className="font-display font-extrabold text-2xl text-white tracking-tight">
                    {currentCalcResult.priceRange}
                  </p>
                  <p className="text-[10px] text-slate-500 leading-snug">Includes high-efficiency hardware, expert cabling labor, and complete technical diagrams.</p>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-mono text-cyan-300 uppercase tracking-widest font-bold">Recommended Engineering Requirements</p>
                  <ul className="space-y-2">
                    {currentCalcResult.specs.map((item, i) => (
                      <li key={i} className="flex items-start text-xs text-slate-300 leading-normal">
                        <Check className="w-4 h-4 text-cyan-400 mr-2 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Direct Booking action button with prefills */}
              <div className="pt-8 space-y-3">
                <button
                  onClick={handlePrefillConsult}
                  className="w-full py-4 rounded-xl text-center text-xs font-bold text-slate-950 bg-gradient-to-r from-teal-400 via-cyan-400 to-amber-300 hover:scale-[1.01] transition-transform flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Transfer Sizing Sizing Report to Advisor</span>
                </button>
                <p className="text-center text-[10px] font-mono text-slate-500">
                  *Disclaimer: Estimates are strictly informational. On-site verification confirms exact bills.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
