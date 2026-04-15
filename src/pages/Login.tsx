import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, School, Play } from 'lucide-react';

export const Login: React.FC = () => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && className) {
      localStorage.setItem('van_gogh_user', JSON.stringify({ name, className }));
      navigate('/select-mode');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#f5f5f0] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1200px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg" 
          className="w-full h-full object-cover"
          alt="background"
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/90 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl border-4 border-[#F2D027] relative z-10"
      >
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-[#F2D027] rounded-2xl mb-4 shadow-lg">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg/220px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg" 
              className="w-16 h-16 rounded-lg object-cover"
              alt="Van Gogh"
            />
          </div>
          <h1 className="text-3xl font-black text-[#024059] tracking-tight">VAN GOGH ART QUEST</h1>
          <p className="text-gray-500 font-medium mt-2 italic">Khám phá nghệ thuật qua từng cử chỉ</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#024059] uppercase tracking-widest ml-1">Họ và tên</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nhập tên của bạn..."
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-[#F2D027] focus:ring-0 transition-all outline-none font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-[#024059] uppercase tracking-widest ml-1">Lớp</label>
            <div className="relative">
              <School className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                required
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="Ví dụ: 6A1..."
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-[#F2D027] focus:ring-0 transition-all outline-none font-medium"
              />
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-[#024059] text-white py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-[#024059]/90 transition-all flex items-center justify-center gap-2"
          >
            BẮT ĐẦU <Play className="w-5 h-5 fill-current" />
          </motion.button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <button 
            onClick={() => navigate('/admin')}
            className="text-xs font-bold text-gray-400 hover:text-[#024059] transition-colors uppercase tracking-widest"
          >
            Dành cho giáo viên
          </button>
        </div>
      </motion.div>
    </div>
  );
};
