import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutGrid, HelpCircle, Trophy, LogOut } from 'lucide-react';

export const ModeSelect: React.FC = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('van_gogh_user') || '{"name": "Bạn", "className": ""}');

  const modes = [
    {
      id: 'quiz',
      title: 'Trắc nghiệm',
      description: 'Nhận diện tranh bằng cử chỉ tay (A, B, C, D)',
      icon: HelpCircle,
      color: 'bg-[#024059]',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/300px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'
    },
    {
      id: 'puzzle',
      title: 'Ghép tranh',
      description: 'Sắp xếp các mảnh ghép để hoàn thiện tác phẩm',
      icon: LayoutGrid,
      color: 'bg-[#F2D027]',
      textColor: 'text-black',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Vincent_Willem_van_Gogh_-_Quatorze_tournesols_-_Google_Art_Project.jpg/300px-Vincent_Willem_van_Gogh_-_Quatorze_tournesols_-_Google_Art_Project.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f0] p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Chào mừng trở lại,</h2>
            <h1 className="text-3xl font-black text-[#024059]">{user.name} <span className="text-lg font-medium opacity-50">({user.className})</span></h1>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => navigate('/leaderboard')}
              className="p-3 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all text-[#024059]"
            >
              <Trophy className="w-6 h-6" />
            </button>
            <button 
              onClick={() => {
                localStorage.removeItem('van_gogh_user');
                navigate('/');
              }}
              className="p-3 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all text-red-500"
            >
              <LogOut className="w-6 h-6" />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {modes.map((mode, idx) => (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/game/${mode.id}`)}
              className={`group relative overflow-hidden rounded-[2.5rem] shadow-2xl text-left h-[400px] ${mode.color} ${mode.textColor || 'text-white'}`}
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity">
                <img src={mode.image} className="w-full h-full object-cover" alt={mode.title} />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="relative h-full p-8 flex flex-col justify-end">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
                  <mode.icon className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black mb-2">{mode.title}</h3>
                <p className="text-sm font-medium opacity-80 max-w-[200px]">{mode.description}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-12 p-8 bg-white rounded-[2rem] shadow-xl border-4 border-[#F2D027]/20 flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-[#F2D027] flex items-center justify-center flex-shrink-0">
            <Trophy className="w-10 h-10 text-black" />
          </div>
          <div>
            <h4 className="text-xl font-bold text-[#024059]">Bạn đã sẵn sàng chinh phục?</h4>
            <p className="text-gray-500">Hãy chọn một chế độ chơi để bắt đầu hành trình khám phá nghệ thuật của Van Gogh.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
