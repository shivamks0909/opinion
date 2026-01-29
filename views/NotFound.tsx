
import React from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center px-6">
        <div className="text-9xl font-bold text-emerald-100 mb-4">404</div>
        <h1 className="text-4xl font-bold text-slate-900 mb-6">Page Not Found</h1>
        <p className="text-xl text-slate-500 mb-10 max-w-md mx-auto">
          The intelligence you're looking for might have moved. Let's get you back on track.
        </p>
        <Link 
          to="/" 
          className="bg-emerald-600 text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all inline-block"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
