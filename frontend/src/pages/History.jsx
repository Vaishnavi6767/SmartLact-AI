import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Calendar, RefreshCcw, Loader2, Activity } from 'lucide-react';

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState('');

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const url = dateFilter ? `/history?date=${dateFilter}` : '/history';
      const res = await axios.get(url);
      setHistory(res.data);
    } catch (err) {
      console.error('Failed to fetch history', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
    
    // Polling every 5 seconds for pending/processing items
    const interval = setInterval(() => {
      if (history.some(item => ['Pending', 'Processing'].includes(item.status))) {
        fetchHistory();
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [dateFilter, history.length]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed': return <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1 w-fit"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>{status}</span>;
      case 'Failed': return <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1 w-fit"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>{status}</span>;
      default: return <span className="bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1 w-fit"><Loader2 className="w-3 h-3 animate-spin" />{status}</span>;
    }
  };

  const getPredictionColor = (pred) => {
    switch(pred) {
      case 'High': return 'text-emerald-600 bg-emerald-50';
      case 'Med': return 'text-blue-600 bg-blue-50';
      case 'Low': return 'text-amber-600 bg-amber-50';
      case 'VeryLow': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div className="py-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
            <Activity className="w-8 h-8 text-secondary" /> 
            Prediction History
          </h1>
          <p className="text-slate-500 mt-1">Review your past sonogram analyses.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-5 w-5 text-slate-400" />
            </div>
            <input 
              type="date" 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary w-full md:w-auto"
            />
          </div>
          <button 
            onClick={fetchHistory}
            className="p-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors focus:outline-none"
            title="Refresh"
          >
            <RefreshCcw className={`w-5 h-5 ${loading ? 'animate-spin text-primary' : ''}`} />
          </button>
        </div>
      </div>

      {loading && history.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      ) : history.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-1">No history found</h3>
          <p className="text-slate-500">Upload a sonogram to see your history.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {history.map((item) => (
            <div key={item._id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col h-full">
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt="Sonogram" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 shadow-sm rounded">
                  {getStatusBadge(item.status)}
                </div>
              </div>
              
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-slate-400 mb-2 font-medium">
                    {new Date(item.createdAt).toLocaleDateString()} at {new Date(item.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                  <div className="mb-4">
                    <p className="text-sm text-slate-500 mb-1 font-medium">Prediction Class</p>
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${getPredictionColor(item.prediction)}`}>
                      {item.prediction}
                    </div>
                  </div>
                </div>
                
                {item.status === 'Completed' && (
                  <div className="mt-2 pt-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-sm text-slate-500 font-medium">Confidence</span>
                    <span className="text-sm font-bold text-slate-700">{item.confidence}%</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;
