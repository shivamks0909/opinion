
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { Briefcase, ClipboardCheck } from 'lucide-react';

const RequestQuote: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    navigate('/thank-you');
  };

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Request a Strategic Quote</h1>
          <p className="text-xl text-slate-500">Describe your research requirements and our analysts will build a custom proposal.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl shadow-emerald-900/5 border border-slate-100"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                  Contact Person
                </label>
                <input required type="text" className="w-full bg-slate-50 border-slate-200 rounded-xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="Name" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                  Company Website
                </label>
                <input required type="text" className="w-full bg-slate-50 border-slate-200 rounded-xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="example.com" />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                Select Service Focus
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES.map((s) => (
                  <label key={s.id} className="relative flex items-center p-4 cursor-pointer group">
                    <input type="radio" name="service" value={s.id} className="peer hidden" />
                    <div className="absolute inset-0 border-2 border-slate-100 rounded-2xl group-hover:border-emerald-200 peer-checked:border-emerald-500 peer-checked:bg-emerald-50/50 transition-all"></div>
                    <div className="relative z-10 flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-emerald-500 peer-checked:text-emerald-600">
                        <Briefcase size={20} />
                      </div>
                      <span className="font-semibold text-slate-700">{s.title}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                Estimated Project Scope / Budget
              </label>
              <select className="w-full bg-slate-50 border-slate-200 rounded-xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none appearance-none">
                <option>$10k - $25k</option>
                <option>$25k - $50k</option>
                <option>$50k - $100k</option>
                <option>$100k+</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                Brief Project Description
              </label>
              <textarea required rows={4} className="w-full bg-slate-50 border-slate-200 rounded-xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 focus:outline-none" placeholder="Describe the target audience, geography, and research goals."></textarea>
            </div>

            <button
              disabled={isSubmitting}
              className="w-full bg-slate-900 text-white font-bold py-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50 text-xl"
            >
              {isSubmitting ? 'Processing...' : (
                <>Submit Quote Request <ClipboardCheck size={24} /></>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default RequestQuote;
