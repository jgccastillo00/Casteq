import React, { useState, useRef, useEffect } from "react";
import { 
  Phone, Mail, MapPin, Send, Sparkles, CheckCircle, 
  HelpCircle, MessageSquare, AlertCircle, Building, ShieldCheck, Database
} from "lucide-react";

interface ContactViewProps {
  onAddLead: (newLead: any) => void;
  prefillData: any;
}

export default function ContactView({ onAddLead, prefillData }: ContactViewProps) {
  // Traditional form fields state
  const [formData, setFormData] = useState({
    name: "",
    company: prefillData?.company || "",
    email: "",
    phone: "",
    preferredContact: "email",
    interest: prefillData?.category || "Solar PV Energy",
    message: prefillData?.message || ""
  });

  const [formSuccess, setFormSuccess] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Update form fields if prefills arrive from services panel
  useEffect(() => {
    if (prefillData) {
      setFormData(prev => ({
        ...prev,
        company: prefillData.company || prev.company,
        interest: prefillData.category || prev.interest,
        message: prefillData.message || prev.message
      }));
    }
  }, [prefillData]);

  // AI Consultant chatbot conversation state
  const [messages, setMessages] = useState<any[]>([
    {
      role: "model",
      content: prefillData 
        ? `Hello, I see you configured a system specification: **${prefillData.scale || "Custom Setup"}**. I'm your AI Engineering Advisor—ask me anything about panels calculations, CAT6 cabling certification standards, or cooling heat computations to fine-tune your proposal.`
        : "Hello! I'm your AI Engineering Advisor at Casteq IT & Engineering. Ask me anything about Solar Net-Metering, Structured cabling rules, AI CCTV storage allocations, or schedule verification audits of your Metro Manila building."
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, aiGenerating]);

  // Handling Traditional Inquiry Form Submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in Name, Email and Phone details.");
      return;
    }

    setFormSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "Traditional Contact Form"
        })
      });
      const resData = await response.json();
      if (resData.success) {
        onAddLead(resData.data);
        setFormSuccess(true);
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          preferredContact: "email",
          interest: "Solar PV Energy",
          message: ""
        });
      } else {
        alert(resData.error || "Inquiry submission failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Check server connections.");
    } finally {
      setFormSubmitting(false);
    }
  };

  // Handling AI Advisor Chat submission
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMessage = userInput.trim();
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setUserInput("");
    setAiGenerating(true);

    try {
      const chatHistoryForBackend = [
        ...messages.map(m => ({
          role: m.role,
          content: m.content
        })),
        { role: "user", content: userMessage }
      ];

      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistoryForBackend,
          techDetails: prefillData ? {
            category: prefillData.category,
            sector: prefillData.sector,
            scale: prefillData.scale
          } : undefined
        })
      });

      const resData = await response.json();
      if (resData.success) {
        setMessages(prev => [...prev, { role: "model", content: resData.text }]);
      } else {
        setMessages(prev => [...prev, { role: "model", content: `System Alert: ${resData.error || "Network error."}` }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: "model", content: "Error connecting to Casteq IT & Engineering's local AI Node. Please check active services." }]);
    } finally {
      setAiGenerating(false);
    }
  };

  // Quick Chat Sizing Prompts
  const quickQuestions = [
    { label: "Solar Requirements", q: "How much space does a 10 kWp net metering solar need?" },
    { label: "Networking", q: "What is the difference between CAT6 and CAT6A structured layouts?" },
    { label: "CCTV Storage", q: "How many TBs of storage does a 16-camera 4K IP CCTV grid require for monthly logs?" }
  ];

  const triggerQuickQuestion = async (q: string) => {
    setUserInput("");
    setMessages(prev => [...prev, { role: "user", content: q }]);
    setAiGenerating(true);

    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, { role: "user", content: q }]
        })
      });
      const resData = await response.json();
      if (resData.success) {
        setMessages(prev => [...prev, { role: "model", content: resData.text }]);
      } else {
        setMessages(prev => [...prev, { role: "model", content: "Advisor: Service overload. Check key settings." }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: "model", content: "Failed connecting to AI Consultant. Live model offline." }]);
    } finally {
      setAiGenerating(false);
    }
  };

  return (
    <div id="contact-view" className="space-y-16 sm:space-y-24 py-12 sm:py-20 bg-slate-950 text-white text-left">
      
      {/* Page Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-l-4 border-teal-500 pl-6 space-y-4 max-w-3xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-teal-400 font-semibold bg-teal-400/5 px-3 py-1 rounded-full border border-teal-500/10 inline-block font-sans">
            Lead Hub
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Consult an Engineer <br />
            & Book Site Audits
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Fill in our direct inquiry layout to trigger quick coordination for a site visit. Or chat with our smart AI Solutions Advisor right now to compute core sizing limits.
          </p>
        </div>
      </section>

      {/* Main Dual columns split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Traditional Form Card */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-xl text-white">Direct Project Sizing Request</h3>
              <p className="text-xs text-slate-400 font-mono">Replies typically sent within 24 operational hours</p>
            </div>

            {formSuccess ? (
              <div className="bg-slate-950 border border-teal-500/30 p-6 rounded-xl space-y-4 text-center">
                <CheckCircle className="w-12 h-12 text-teal-400 mx-auto animate-pulse" />
                <h4 className="font-display font-bold text-lg text-white">Inquiry Forwarded Successfully</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Your project specs have been securely persisted on our work ledger. One of our engineers will examine your technical message and dial you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSuccess(false)}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-850 rounded-lg text-xs font-semibold text-teal-300 border border-teal-500/20"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-sans text-left">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Your Full Name *</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Regina Castillo"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-teal-400 outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Organization / Company</label>
                    <input 
                      type="text"
                      placeholder="e.g. Apex Office Pasig"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-teal-400 outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Contact Email *</label>
                    <input 
                      type="email"
                      required
                      placeholder="e.g. regina@apex.ph"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-teal-400 outline-none text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Phone Number *</label>
                    <input 
                      type="tel"
                      required
                      placeholder="e.g. +63 935 195 4547"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-teal-400 outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono text-slate-400">System of Interest</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({...formData, interest: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-teal-400 outline-none text-xs"
                    >
                      <option value="Solar PV Energy">Solar PV (Monocrystalline)</option>
                      <option value="IT & Networking">IT Structured Cabling & Routers</option>
                      <option value="CCTV & Security">Security CCTV IP Networks</option>
                      <option value="Electrical Engineering">Electrical load studies / Standby power</option>
                      <option value="Enterprise WiFi System">Enterprise Grade WiFi/Networks</option>
                      <option value="Smart Automation">Biometrics smart door gates</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono text-slate-400">Preferred Coordinate Channel</label>
                    <div className="flex gap-2">
                      {["email", "phone"].map((chan) => (
                        <button
                          key={chan}
                          type="button"
                          onClick={() => setFormData({...formData, preferredContact: chan})}
                          className={`flex-1 p-2.5 rounded-lg border text-center font-medium capitalize transition-all ${
                            formData.preferredContact === chan
                              ? "bg-teal-500/10 border-teal-500 text-teal-300 font-bold"
                              : "bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800"
                          }`}
                        >
                          {chan}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono text-slate-400">Project Description & Requirements Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Provide details about your space scale (sqm, office size, current Meralco bill size)...."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-teal-400 outline-none text-xs leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-4 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-teal-400 to-cyan-400 hover:scale-[1.01] transition-transform flex items-center justify-center space-x-2 shadow"
                >
                  {formSubmitting ? (
                    <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-950 inline-block" />
                  ) : (
                    <>
                      <span>Submit Secure Sizing Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

              </form>
            )}

            {/* Quick dialing shortcut bar for immediate action click targets */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-400 font-sans text-left">
              <a href="tel:+639351954547" className="p-3 bg-slate-950 rounded-xl border border-slate-850 hover:border-slate-700 transition-colors flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-teal-400 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase font-mono">Official Mobile</p>
                  <p className="font-semibold text-white mt-0.5">+63 935 195 4547</p>
                </div>
              </a>

              <a href="mailto:casteq.ite@gmail.com" className="p-3 bg-slate-950 rounded-xl border border-slate-850 hover:border-slate-700 transition-colors flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-cyan-400 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase font-mono">Corporate Mail</p>
                  <p className="font-semibold text-white mt-0.5">casteq.ite@gmail.com</p>
                </div>
              </a>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase font-mono">Luzon Office</p>
                  <p className="font-semibold text-white mt-0.5">Pasig City, NCR</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right: AI Interactive Engineering Advisor Consultation Panel */}
          <div className="lg:col-span-6 flex flex-col h-[610px] bg-slate-900 border border-slate-850 rounded-2xl shadow-xl overflow-hidden relative">
            
            {/* Header bar of Chat consultation */}
            <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-left">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow shadow-teal-500/20">
                  <Sparkles className="w-4 h-4 text-slate-950 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-slate-100 flex items-center">
                    <span>AI Engineering Advisor</span>
                    <span className="ml-2 px-1.5 py-0.5 bg-teal-500/10 border border-teal-500/20 text-teal-400 text-[9px] font-mono rounded">Active</span>
                  </h4>
                  <p className="text-[10px] font-mono text-slate-400">Powered by Gemini 3.5 Core</p>
                </div>
              </div>

              <div className="p-1 px-2.5 bg-slate-900 rounded-md border border-slate-800 font-mono text-[9px] text-slate-500">
                Luzon Rulebook-v1
              </div>
            </div>

            {/* Scrollable messages container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/40 text-left no-scrollbar">
              
              {messages.map((msg, index) => (
                <div 
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-in fade-in duration-200`}
                >
                  <div className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-teal-500 text-slate-950 rounded-tr-none font-medium"
                      : "bg-slate-900 text-slate-300 rounded-tl-none border border-slate-850"
                  }`}>
                    {/* Render helper representing simple markdown bullet spacing cleanly */}
                    <div className="whitespace-pre-wrap font-sans">
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}

              {aiGenerating && (
                <div className="flex justify-start animate-pulse">
                  <div className="bg-slate-900 border border-slate-850 rounded-2xl rounded-tl-none p-3 text-slate-400 text-xs flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-ping" />
                    <span>Advisor is computing payload parameters...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Sizing triggers suggestions */}
            <div className="p-3 bg-slate-950/90 border-t border-slate-850 text-left">
              <p className="text-[9px] font-mono text-slate-500 uppercase mb-2">Frequently asked sizing limits:</p>
              <div className="flex flex-wrap gap-1.5">
                {quickQuestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => triggerQuickQuestion(item.q)}
                    disabled={aiGenerating}
                    className="p-1.5 px-2.5 bg-slate-900 rounded-lg text-[10px] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all cursor-pointer whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input sending bar */}
            <form onSubmit={handleChatSubmit} className="p-3 bg-slate-950 border-t border-slate-800 flex space-x-2">
              <input 
                type="text"
                placeholder="Ask e.g. How much space for 10kWp panels..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                disabled={aiGenerating}
                className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-teal-400 outline-none"
              />
              <button
                type="submit"
                disabled={aiGenerating || !userInput.trim()}
                className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-400 flex items-center justify-center text-slate-950 hover:scale-[1.02] active:scale-95 disabled:opacity-40 select-none transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-slate-900" />
              </button>
            </form>

          </div>

        </div>
      </section>

    </div>
  );
}
