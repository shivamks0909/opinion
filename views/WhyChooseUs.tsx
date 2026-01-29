
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, BarChart4, Headphones, Users, Target } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      title: "Vetted Panels",
      desc: "We don't buy third-party leads. Our respondents are verified via double-opt-in and continuous profiling.",
      icon: <Users className="w-8 h-8" />
    },
    {
      title: "Fast Turnaround",
      desc: "Real-time field tracking means you see results as they happen, not weeks later.",
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "Data Integrity",
      desc: "Advanced fraud detection and human sanity checks on every single survey response.",
      icon: <ShieldCheck className="w-8 h-8" />
    },
    {
      title: "Deep Analysis",
      desc: "We don't just dump charts. Our senior analysts provide actionable strategic summaries.",
      icon: <BarChart4 className="w-8 h-8" />
    },
    {
      title: "Targeted Reach",
      desc: "Ability to find the most niche audiences, from pediatric oncologists to high-net-worth investors.",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: "Dedicated Support",
      desc: "A single point of contact for your project from kickoff to final presentation.",
      icon: <Headphones className="w-8 h-8" />
    }
  ];

  return (
    <div className="pt-40">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">The OpinionInsights Advantage.</h1>
          <p className="text-xl text-slate-500">Why the world's leading consulting firms and brands choose us for their most critical data needs.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8">
                {r.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{r.title}</h3>
              <p className="text-slate-500 leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WhyChooseUs;
