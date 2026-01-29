
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowLeft } from 'lucide-react';

const ThankYou: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-xl px-6"
      >
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-10">
          <CheckCircle size={48} />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-6">Inquiry Received.</h1>
        <p className="text-xl text-slate-500 mb-10 leading-relaxed">
          Thank you for reaching out. One of our strategic research directors will review your requirements and contact you within 24 business hours.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:gap-4 transition-all"
        >
          <ArrowLeft size={20} /> Back to Homepage
        </Link>
      </motion.div>
    </div>
  );
};

export default ThankYou;
