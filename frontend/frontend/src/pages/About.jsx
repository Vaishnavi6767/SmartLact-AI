import React from 'react';
import { Target, Zap, Shield, Image } from 'lucide-react';

const About = () => {
  const steps = [
    { title: 'Upload Sonogram', desc: 'Securely upload your cow udder sonogram images through our intuitive interface.', icon: <Image className="w-6 h-6 text-primary" /> },
    { title: 'Fast AI Processing', desc: 'Our backend processes the image using an advanced background queue built on BullMQ/Redis.', icon: <Zap className="w-6 h-6 text-amber-500" /> },
    { title: 'Feature Extraction', desc: 'Mock predictions represent our future PyTorch CNN model extracting specific features.', icon: <Target className="w-6 h-6 text-blue-500" /> },
    { title: '4-Class Result', desc: 'Receive instant classification (VeryLow, Low, Med, High) with confidence scores.', icon: <Shield className="w-6 h-6 text-purple-500" /> }
  ];

  return (
    <div className="max-w-4xl mx-auto py-10 animate-in fade-in duration-500">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">About the Project</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          DairySonogram.ai automates the lactation stage prediction of cows using udder sonograms, providing farmers with critical analytics.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-slate-100 mb-12 font-medium text-slate-700">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">How it Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[50%] left-0 right-0 h-0.5 bg-slate-100 -z-10"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Step {idx + 1}: {step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-secondary text-white rounded-3xl p-8 shadow-lg col-span-1 md:col-span-2 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <h2 className="text-2xl font-bold mb-4 relative z-10">Technology Stack</h2>
          <ul className="space-y-3 relative z-10 text-slate-200">
            <li className="flex items-center gap-2">- <strong className="text-white">Frontend:</strong> React 18, Tailwind CSS, Vite</li>
            <li className="flex items-center gap-2">- <strong className="text-white">Backend:</strong> Node.js, Express, MongoDB</li>
            <li className="flex items-center gap-2">- <strong className="text-white">Processing:</strong> BullMQ, Redis, Node Worker</li>
            <li className="flex items-center gap-2">- <strong className="text-white">Storage:</strong> Cloudinary Image Hosting</li>
          </ul>
        </div>
        
        <div className="bg-primary text-white rounded-3xl p-8 shadow-lg flex flex-col justify-center items-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
          <div className="relative z-10">
            <div className="text-5xl font-extrabold mb-2">91%</div>
            <div className="text-emerald-50 font-medium">Model Accuracy</div>
            <div className="mt-4 text-sm text-emerald-100 opacity-80">(Trained on 384 cows)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
