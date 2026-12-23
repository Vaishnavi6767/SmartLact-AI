import React from 'react';
import { NavLink } from 'react-router-dom';
import { Upload, History } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
        Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">DairySonogram.ai</span>
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl mb-12">
        Get started by uploading your cow udder sonograms or check your previous prediction history.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
        <NavLink to="/upload" className="group p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary/30 transition-all flex flex-col items-center gap-4 hover:-translate-y-1">
          <div className="w-16 h-16 bg-emerald-50 text-primary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <Upload className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Upload Sonogram</h2>
          <p className="text-slate-500">Drag and drop images for instant 4-class prediction via our AI model.</p>
        </NavLink>

        <NavLink to="/history" className="group p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-secondary/30 transition-all flex flex-col items-center gap-4 hover:-translate-y-1">
          <div className="w-16 h-16 bg-blue-50 text-secondary rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300">
            <History className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">View History</h2>
          <p className="text-slate-500">Browse your past predictions, filter by date, and review confidence scores.</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Home;
