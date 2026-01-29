
import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_NAME } from '../constants';
import { Linkedin, Twitter, Mail, Globe, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center text-white font-bold text-lg">
                O
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-800">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Empowering global enterprises with high-fidelity market research and precision data intelligence since 2012.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-500 hover:border-emerald-500 transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-500 hover:border-emerald-500 transition-colors">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-500 hover:border-emerald-500 transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-6">Explore</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="text-slate-500 hover:text-emerald-600">Our Story</Link></li>
              <li><Link to="/services" className="text-slate-500 hover:text-emerald-600">Research Services</Link></li>
              <li><Link to="/why-choose-us" className="text-slate-500 hover:text-emerald-600">Why Choose Us</Link></li>
              <li><Link to="/geo-reach" className="text-slate-500 hover:text-emerald-600">Global Reach</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-6">Industries</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services/healthcare-research" className="text-slate-500 hover:text-emerald-600">Healthcare</Link></li>
              <li><Link to="/services/itdm-research" className="text-slate-500 hover:text-emerald-600">Enterprise Tech</Link></li>
              <li><Link to="/services/b2b-research" className="text-slate-500 hover:text-emerald-600">B2B Markets</Link></li>
              <li><Link to="/services/mothers-infant" className="text-slate-500 hover:text-emerald-600">Infant Care</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-slate-800 mb-6">Headquarters</h4>
            <div className="flex items-start space-x-3 text-sm text-slate-500">
              <MapPin size={18} className="text-emerald-500 shrink-0" />
              <span>1200 Avenue of the Americas, Floor 32, New York, NY 10036</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-slate-500">
              <Phone size={18} className="text-emerald-500 shrink-0" />
              <span>+1 (212) 555-0198</span>
            </div>
            <div className="flex items-center space-x-3 text-sm text-slate-500">
              <Globe size={18} className="text-emerald-500 shrink-0" />
              <span>hello@opinioninsights.global</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} OpinionInsights Global Ltd. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
            <a href="#" className="hover:text-slate-600">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
