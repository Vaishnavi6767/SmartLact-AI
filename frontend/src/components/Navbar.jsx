import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogOut, Upload, History, Info, Menu } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleLogout = async () => {
    try {
      await axios.post('/auth/logout');
      navigate('/');
      window.location.reload();
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  const navLinks = [
    { to: '/home', icon: <span className="font-bold text-xl tracking-tight text-white flex items-center gap-2"><svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 14c.83 .64 2.077 1.017 3.5 1c1.423 .017 2.67 -.36 3.5 -1c.83 .64 2.077 1.017 3.5 1c1.423 .017 2.67 -.36 3.5 -1c.83 .64 2.077 1.017 3.5 1c1.423 .017 2.67 -.36 3.5 -1"/><path d="M8 3c-.5 0 -1 .5 -1 1.5s.5 1.5 1 1.5s1 -.5 1 -1.5s-.5 -1.5 -1 -1.5z"/><path d="M16 3c-.5 0 -1 .5 -1 1.5s.5 1.5 1 1.5s1 -.5 1 -1.5s-.5 -1.5 -1 -1.5z"/></svg>DairySonogram.ai</span>, exact: true, className: "mr-6" },
    { to: '/upload', icon: <Upload className="w-5 h-5" />, label: 'Upload' },
    { to: '/history', icon: <History className="w-5 h-5" />, label: 'History' },
    { to: '/about', icon: <Info className="w-5 h-5" />, label: 'About' },
  ];

  return (
    <nav className="bg-secondary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            {navLinks.slice(0, 1).map((link, idx) => (
              <NavLink key={idx} to={link.to} className={`flex items-center gap-2 hover:scale-105 transition-transform ${link.className || ''}`}>
                {link.icon}
              </NavLink>
            ))}
            <div className="hidden md:flex items-baseline space-x-4 ml-6">
              {navLinks.slice(1).map((link, idx) => (
                <NavLink key={idx} to={link.to} className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-colors ${isActive ? 'bg-primary text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}>
                  {link.icon}
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-md font-medium text-slate-300 hover:bg-red-600 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-700 focus:outline-none bg-slate-800">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-secondary">
            {navLinks.slice(1).map((link, idx) => (
              <NavLink key={idx} to={link.to} onClick={() => setIsOpen(false)} className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-primary text-white' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}>
                {link.icon}
                {link.label}
              </NavLink>
            ))}
            <button onClick={handleLogout} className="flex w-full text-left items-center gap-2 px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:bg-red-600 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
