import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaderboard } from '../components/Leaderboard';
import { getLeaderboard } from '../services/mockData';
import { ChevronLeft } from 'lucide-react';

export const LeaderboardPage: React.FC = () => {
  const navigate = useNavigate();
  const entries = getLeaderboard();

  return (
    <div className="min-h-screen bg-[#f5f5f0] p-6">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-12 flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="p-3 bg-white rounded-2xl shadow-md text-[#024059] hover:scale-110 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-black text-[#024059] uppercase tracking-tight">
            Quay lại
          </h1>
        </nav>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-[#024059] mb-4">BẢNG VINH DANH</h1>
          <p className="text-gray-500 font-medium italic">Những nghệ sĩ nhí xuất sắc nhất trong tuần</p>
        </div>

        <Leaderboard entries={entries} />
        
        <div className="mt-12 text-center">
          <button 
            onClick={() => navigate('/select-mode')}
            className="bg-[#024059] text-white px-12 py-4 rounded-2xl font-bold shadow-xl hover:bg-[#024059]/90 transition-all"
          >
            CHƠI NGAY
          </button>
        </div>
      </div>
    </div>
  );
};
