
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, MapPin, Users, CheckCircle } from 'lucide-react';

const GeoReach: React.FC = () => {
  return (
    <div className="pt-40">
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Unlimited Reach. <br /> Local Precision.</h1>
          <p className="text-xl text-slate-500">Conducting research in 45+ markets with local facilitators and verified panel populations.</p>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
             <Globe size={800} className="translate-x-1/2 -translate-y-1/4" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-16 relative z-10">
            <div>
              <h2 className="text-3xl font-bold mb-10">Regional Capability</h2>
              <div className="space-y-8">
                {[
                  { region: "North America", coverage: "US, Canada, Mexico (Full coverage)" },
                  { region: "Europe & UK", coverage: "Tier 1 & 2 markets across EU" },
                  { region: "Asia Pacific", coverage: "China, Japan, Singapore, Australia, India" },
                  { region: "MENA & LATAM", coverage: "Emerging market specialists in 12+ countries" }
                ].map((r, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <MapPin className="text-emerald-400 mt-1 shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">{r.region}</h4>
                      <p className="text-slate-400">{r.coverage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-10 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">Panel Statistics</h3>
              <div className="space-y-10">
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Global HCPs</div>
                  <div className="text-3xl font-bold text-emerald-400">450k+</div>
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">B2B Decision Makers</div>
                  <div className="text-3xl font-bold text-emerald-400">1.2M+</div>
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Active Consumer Panel</div>
                  <div className="text-3xl font-bold text-emerald-400">8M+</div>
                </div>
                <div className="flex justify-between items-end border-b border-white/10 pb-4">
                  <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Tech Professionals</div>
                  <div className="text-3xl font-bold text-emerald-400">320k+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GeoReach;
