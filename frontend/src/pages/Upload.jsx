import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { UploadCloud, Image as ImageIcon, Loader2 } from 'lucide-react';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'image/png': ['.png'],
    },
    maxFiles: 1,
  });

  const handleSubmit = async () => {
    if (!file) return toast.error('Please select an image first');

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success(res.data.message || 'Upload successful');
      navigate('/history');
    } catch (err) {
      toast.error('Upload failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-4">Analyze Sonogram</h1>
        <p className="text-slate-500 text-lg">Upload a cow udder sonogram to start the AI prediction.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100">
        {!preview ? (
          <div 
            {...getRootProps()} 
            className={`border-4 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[300px]
              ${isDragActive ? 'border-primary bg-emerald-50 scale-[1.02]' : 'border-slate-200 hover:border-primary/50 hover:bg-slate-50'}`}
          >
            <input {...getInputProps()} />
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-400 group-hover:text-primary group-hover:bg-emerald-100 transition-colors">
              <UploadCloud className={`w-10 h-10 ${isDragActive ? 'text-primary animate-bounce' : ''}`} />
            </div>
            {isDragActive ? (
              <p className="text-xl font-bold text-primary">Drop the image here ...</p>
            ) : (
              <div className="space-y-2">
                <p className="text-xl font-semibold text-slate-700">Drag & drop your sonogram here</p>
                <p className="text-slate-500 text-sm">Or click to browse files (JPEG, PNG)</p>
              </div>
            )}
          </div>
        ) : (
          <div className="animate-in fade-in duration-300">
            <div className="relative rounded-2xl overflow-hidden shadow-md max-h-[400px] flex items-center justify-center bg-slate-100 mb-8 border border-slate-200">
              <img src={preview} alt="Upload preview" className="object-contain w-full h-full max-h-[400px]" />
              <button 
                onClick={() => { setFile(null); setPreview(null); }}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm hover:bg-red-50 text-red-500 p-2 rounded-full shadow-lg transition-colors"
                title="Remove image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            
            <div className="flex gap-4 max-w-sm mx-auto">
              <button 
                onClick={() => { setFile(null); setPreview(null); }}
                className="flex-1 px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit} 
                className="flex-1 bg-primary hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><ImageIcon className="w-5 h-5" /> Analyze</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Upload;
