import React, { useState } from 'react';
import AuthModal from '../components/AuthModal';

const Landing = ({ setIsAuthenticated }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="absolute top-6 right-6 flex gap-4 z-10">
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="px-6 py-2.5 rounded-full font-semibold text-slate-700 bg-white shadow-sm border border-slate-200 hover:bg-slate-50 hover:shadow transition-all"
        >
          Login
        </button>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="px-6 py-2.5 rounded-full font-semibold text-white bg-primary hover:bg-emerald-600 shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5"
        >
          Sign Up
        </button>
      </div>

      <div className="max-w-5xl w-full px-6 flex flex-col md:flex-row items-center justify-between z-10 gap-12">
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-500 border-4 border-white">
               {/* SVG Logo Mock - Cow Udder Sonogram Concept */}
               <svg className="w-32 h-32 md:w-40 md:h-40 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 14c.83 .64 2.077 1.017 3.5 1c1.423 .017 2.67 -.36 3.5 -1c.83 .64 2.077 1.017 3.5 1c1.423 .017 2.67 -.36 3.5 -1c.83 .64 2.077 1.017 3.5 1c1.423 .017 2.67 -.36 3.5 -1"/>
                <path d="M8 3c-.5 0 -1 .5 -1 1.5s.5 1.5 1 1.5s1 -.5 1 -1.5s-.5 -1.5 -1 -1.5z"/>
                <path d="M16 3c-.5 0 -1 .5 -1 1.5s.5 1.5 1 1.5s1 -.5 1 -1.5s-.5 -1.5 -1 -1.5z"/>
                <path d="M12 18c-1.5 0 -3 .5 -3 1.5s1.5 1.5 3 1.5s3 -.5 3 -1.5s-1.5 -1.5 -3 -1.5z"/>
                <circle cx="12" cy="10" r="4" className="text-primary" stroke="currentColor"/>
              </svg>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
            <span className="text-secondary block">Dairy</span>
            <span className="text-primary block -mt-2">Sonogram.ai</span>
          </h1>
          <h2 className="text-2xl font-semibold text-slate-700 mb-6">AI Lactation Predictor</h2>
          <div className="space-y-3 text-lg text-slate-600 max-w-md mx-auto md:mx-0">
            <p className="flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Upload sonograms seamlessly
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              4-class prediction (VeryLow/Low/Med/High)
            </p>
            <p className="flex items-center justify-center md:justify-start gap-2 text-primary font-medium bg-primary/10 w-fit px-4 py-1.5 rounded-full mx-auto md:mx-0 mt-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              91% accuracy on 384 cows
            </p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="mt-10 bg-secondary hover:bg-blue-900 text-white text-lg font-semibold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-3 mx-auto md:mx-0"
          >
            Get Started Now
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>
      </div>

      <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} setIsAuthenticated={setIsAuthenticated} />
    </div>
  );
};

export default Landing;
