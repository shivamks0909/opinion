
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowUpRight, PlayCircle } from 'lucide-react';
import Hero3D from '../components/Hero3D';
import { SERVICES, getIcon } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 lg:pt-56 lg:pb-48 overflow-hidden min-h-screen flex items-center">
        <Hero3D />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Next-Gen Market Research is Here</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-8"
            >
              Precision Data for the <span className="text-emerald-600">Modern Enterprise</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-500 leading-relaxed mb-10 max-w-2xl"
            >
              OpinionInsights delivers high-fidelity qualitative and quantitative research insights across global markets, helping Fortune 500 companies navigate complex landscapes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/request-quote"
                className="bg-slate-900 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-95 group"
              >
                Start Your Project <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="bg-white text-slate-600 px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 border border-slate-200 hover:border-emerald-200 hover:text-emerald-600 transition-all active:scale-95"
              >
                View Services
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 hidden lg:block"
        >
          <div className="w-6 h-10 border-2 border-slate-200 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-emerald-500 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-12">
            Trusted by Industry Leaders Worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-bold text-slate-400">MICROSOFT</div>
            <div className="text-2xl font-bold text-slate-400">SAMSUNG</div>
            <div className="text-2xl font-bold text-slate-400">HEALTHLINE</div>
            <div className="text-2xl font-bold text-slate-400">ACCENTURE</div>
            <div className="text-2xl font-bold text-slate-400">PFIZER</div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-4">Core Competencies</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Specialized Intelligence for Specialized Industries.
              </h3>
            </div>
            <Link to="/services" className="text-slate-900 font-semibold flex items-center gap-2 hover:text-emerald-600 transition-colors group">
              Explore All Services <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                  {getIcon(service.icon, "w-8 h-8")}
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
                <p className="text-slate-500 mb-8 leading-relaxed">
                  {service.shortDesc}
                </p>
                <Link 
                  to={`/services/${service.id}`}
                  className="inline-flex items-center font-semibold text-slate-900 group-hover:text-emerald-600 transition-colors"
                >
                  Learn More <ChevronRight size={18} className="ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Link>
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50/50 rounded-bl-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 overflow-hidden relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-24 relative overflow-hidden text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-400/30 to-transparent"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to unlock global insights?</h2>
              <p className="text-emerald-50 text-xl mb-12 max-w-2xl mx-auto opacity-90">
                Join the leading brands that rely on OpinionInsights for decision-critical data.
              </p>
              <Link
                to="/request-quote"
                className="bg-white text-emerald-700 px-10 py-5 rounded-full font-bold text-lg hover:bg-emerald-50 transition-all shadow-2xl shadow-black/10 inline-block"
              >
                Get Started Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
