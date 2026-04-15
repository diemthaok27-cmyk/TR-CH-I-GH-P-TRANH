import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Plus, Edit, Trash2, Settings, Users, Database } from 'lucide-react';
import { mockQuestions } from '../services/mockData';

export const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState(mockQuestions);

  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa câu hỏi này?')) {
      setQuestions(prev => prev.filter(q => q.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#024059] text-white p-6 hidden md:flex flex-col">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-[#F2D027] rounded-xl flex items-center justify-center text-black font-black">AD</div>
          <h1 className="font-black text-xl tracking-tight">ADMIN PANEL</h1>
        </div>

        <nav className="space-y-2 flex-grow">
          <button className="w-full flex items-center gap-3 p-3 bg-white/10 rounded-xl font-bold">
            <Database className="w-5 h-5" /> Quản lý câu hỏi
          </button>
          <button className="w-full flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl font-medium text-white/60">
            <Users className="w-5 h-5" /> Quản lý học sinh
          </button>
          <button className="w-full flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl font-medium text-white/60">
            <Settings className="w-5 h-5" /> Cài đặt game
          </button>
        </nav>

        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm font-bold"
        >
          <ChevronLeft className="w-4 h-4" /> Quay lại Game
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-black text-[#024059]">Quản lý câu hỏi</h2>
            <p className="text-gray-500">Thêm, sửa hoặc xóa các câu hỏi trong bộ đề Van Gogh.</p>
          </div>
          <button className="bg-[#024059] text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg hover:bg-[#024059]/90 transition-all">
            <Plus className="w-5 h-5" /> Thêm câu hỏi mới
          </button>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {questions.map((q, idx) => (
            <motion.div 
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-6"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100">
                <img src={q.image} alt="Question" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">Trắc nghiệm</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full">ID: {q.id}</span>
                </div>
                <h3 className="text-lg font-bold text-[#024059]">{q.question}</h3>
                <p className="text-sm text-gray-400 mt-1">Đáp án đúng: <span className="text-green-600 font-bold">{q.options[q.correctAnswer]}</span></p>
              </div>

              <div className="flex gap-2">
                <button className="p-3 text-gray-400 hover:text-[#024059] hover:bg-gray-50 rounded-xl transition-all">
                  <Edit className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => handleDelete(q.id)}
                  className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#F2D027] p-6 rounded-[2rem] shadow-xl">
            <h4 className="font-black text-black text-xl mb-1">Tổng số câu hỏi</h4>
            <div className="text-4xl font-black text-black">{questions.length}</div>
          </div>
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
            <h4 className="font-bold text-[#024059] text-xl mb-1">Lượt chơi hôm nay</h4>
            <div className="text-4xl font-black text-[#024059]">42</div>
          </div>
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
            <h4 className="font-bold text-[#024059] text-xl mb-1">Điểm trung bình</h4>
            <div className="text-4xl font-black text-[#024059]">745</div>
          </div>
        </div>
      </main>
    </div>
  );
};
