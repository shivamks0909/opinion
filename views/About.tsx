
import React from 'react';
import { motion } from 'framer-motion';
import { SITE_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-32">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-emerald-600 font-semibold tracking-wide uppercase text-sm mb-4">Our Legacy</h2>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-8">
              Pioneering Data <br /> Intelligence.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-6">
              Founded in 2012, {SITE_NAME} was built on a single premise: that data is only as good as the integrity of the source. In an era of automated, low-quality surveys, we chose a different path.
            </p>
            <p className="text-lg text-slate-500 leading-relaxed">
              Today, we operate in over 45 countries, managing proprietary panels and conducting high-stakes research for the world's most influential organizations. Our methodology blends rigorous scientific discipline with modern digital tools.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-emerald-50 rounded-[4rem] overflow-hidden">
               <img src="https://picsum.photos/800/800?grayscale" alt="Team at work" className="w-full h-full object-cover mix-blend-multiply opacity-80" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-xs">
              <div className="text-4xl font-bold text-emerald-600 mb-2">12+ Years</div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Of Research Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-slate-900 py-32 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-emerald-400 font-semibold mb-4">OUR PRINCIPLES</h2>
            <h3 className="text-4xl font-bold">The Values That Drive Us.</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "Radical Transparency", desc: "Every data point we deliver is backed by a verifiable audit trail. We believe in showing our work." },
              { title: "Global Perspective", desc: "Cultural nuances are the keys to market success. Our local field teams live and breathe the markets they study." },
              { title: "Technological Agility", desc: "We utilize AI and machine learning to refine data quality while maintaining human-centric analysis." }
            ].map((v, i) => (
              <div key={i} className="space-y-4">
                <div className="text-2xl font-bold border-b border-white/10 pb-4 mb-4">{v.title}</div>
                <p className="text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
