import React from "react";
import { ShieldCheck, HelpCircle, ThumbsUp, Building, Award, UserCheck, Phone, Mail } from "lucide-react";
import CompanyLogo from "./CompanyLogo";
import { TRUST_SIGNALS } from "../data";

export default function AboutView() {
  return (
    <div id="about-view" className="space-y-16 sm:space-y-24 py-12 sm:py-20 bg-slate-950 text-white text-left">
      
      {/* Page Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-l-4 border-teal-500 pl-6 space-y-4 max-w-3xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-teal-400 font-semibold bg-teal-400/5 px-3 py-1 rounded-full border border-teal-500/10 inline-block">
            Who We Are
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Pioneering Technical Integrity <br />
            & Electrical Engineering Standards
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Founded with a vision to deliver premium, reliable structural designs across Luzon. From high-capacity solar setups to certified server rooms, we combine technical safety with direct customer trust.
          </p>
        </div>
      </section>

      {/* Corporate profile narrative */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Securing System Performance Under Strict compliance.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              At Casteq IT & Engineering, we believe that modern infrastructure is the spine of any thriving business. Too many installations in Metro Manila suffer from poor planning—resulting in unventilated server closets, risky line balance overrides, or solar panel structures that warp in typhoon seasons.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We started our contracting operations to redefine craftsmanship. Led by certified engineers, every copper drop represents perfect structural alignment. Every commercial backup generator panel complies strictly with the Philippine Electrical Code.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">Our Mission</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  To supply top-tier engineering layouts and hardware frameworks that guarantees customer safety, maximizes renewable savings, and unlocks continuous BPO up-time.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                  <CompanyLogo className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-white font-display">Our Vision</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  To stand as South Luzon's preeminent, fully licensed technical systems and solar integration firm, recognizable by our professional engineering rigor and flawless track records.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Core Credentials Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 p-[1px] border border-slate-800 shadow-xl">
              <div className="bg-slate-900 p-6 rounded-2xl space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">Verified Engineering Credentials</h3>
                  <p className="text-[10px] font-mono text-teal-400 uppercase tracking-wider mt-1">Regulatory Compliance</p>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="flex items-start space-x-3 bg-slate-950 p-3 rounded-lg">
                    <div className="p-1 rounded bg-teal-500/10 text-teal-400 font-bold mt-0.5 font-mono">PEE</div>
                    <div>
                      <p className="font-semibold text-slate-200">Registered Professional Electrical Engineers</p>
                      <p className="text-slate-400 text-[11px] mt-0.5">Dual-signatory permissions for building electrical layouts.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 bg-slate-950 p-3 rounded-lg">
                    <div className="p-1 rounded bg-cyan-500/10 text-cyan-400 font-bold mt-0.5 font-mono">Cabling</div>
                    <div>
                      <p className="font-semibold text-slate-200">Structured Cabling Technicians</p>
                      <p className="text-slate-400 text-[11px] mt-0.5">Certified CAT6A Fluke analyzer test and termination credentials.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 bg-slate-950 p-3 rounded-lg">
                    <div className="p-1 rounded bg-amber-500/10 text-amber-400 font-bold mt-0.5 font-mono">Solar</div>
                    <div>
                      <p className="font-semibold text-slate-200">DOE Solar Net-Metering Accredited</p>
                      <p className="text-slate-400 text-[11px] mt-0.5">Providing seamless coordination for local grid buy-back programs.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-850 text-center">
                  <p className="text-xs text-slate-400">Need immediate validation for an ongoing layout?</p>
                  <p className="font-display font-semibold text-sm text-teal-300 mt-2">Engr. J. Castillo - Senior Power Director</p>
                  <p className="text-[11px] text-slate-500 font-mono mt-1">Casteq IT & Engineering Operations Command</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Highlight of Leadership Focus & Values */}
      <section className="bg-slate-900/40 border-y border-slate-800/80 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-400/5 px-3 py-1 rounded-full border border-amber-500/10">
              Technical Principles
            </span>
            <h2 className="font-display font-bold text-3xl text-white">
              Why Project Developers Prioritize Casteq IT & Engineering
            </h2>
            <p className="text-slate-400 text-sm">
              We maintain high expectations for our technicians because system issues directly manifest as downtime or hazards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center text-teal-400">
                <ThumbsUp className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">Absolute Craftsmanship</h3>
              <p className="text-sm text-slate-350 leading-relaxed">
                No shortcut wiring behind drywall. Every data drops conforms to standards, bundled neatly, and physically labeled on all patch panels for seamless long-term maintenance.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center text-cyan-400">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white font-display">Contract Integrity</h3>
              <p className="text-sm text-slate-350 leading-relaxed">
                We deliver what we invoice. No downgrading to cheap non-copper clad aluminum lines or thin solar mounting gauges. We use premium, Tier-1 materials.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center text-amber-400">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">Client Alignment</h3>
              <p className="text-sm text-slate-350 leading-relaxed">
                We design with real cost considerations. We calculate system capacities based on recorded usage data, ensuring you generate the maximum return on investments without over-buying equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
