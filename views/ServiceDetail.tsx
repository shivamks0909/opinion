
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SERVICES, getIcon } from '../constants';
import { CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = SERVICES.find(s => s.id === id);

  if (!service) return <Navigate to="/404" />;

  return (
    <div className="pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-6">
        <Link to="/services" className="inline-flex items-center text-slate-400 hover:text-emerald-600 mb-12 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Services
        </Link>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mb-8">
              {getIcon(service.icon, "w-10 h-10")}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-8 leading-tight">
              {service.title}
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-10">
              {service.fullDesc}
            </p>
            
            <div className="space-y-6 mb-12">
              <h3 className="font-bold text-slate-900 text-lg">Key Capabilities:</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                    <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/request-quote"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all active:scale-95"
            >
              Discuss This Service <ArrowRight size={20} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:sticky lg:top-40"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img src={`https://picsum.photos/seed/${service.id}/800/1000?grayscale`} alt={service.title} className="w-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
