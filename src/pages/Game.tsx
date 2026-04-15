import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QuizGame } from '../components/QuizGame';
import { PuzzleGame } from '../components/PuzzleGame';
import { mockQuestions, saveScore } from '../services/mockData';
import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';

export const Game: React.FC = () => {
  const { mode } = useParams<{ mode: string }>();
  const navigate = useNavigate();
  const [isFinished, setIsFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const handleComplete = (score: number) => {
    setFinalScore(score);
    setIsFinished(true);
    
    const user = JSON.parse(localStorage.getItem('van_gogh_user') || '{"name": "Ẩn danh", "className": "N/A"}');
    saveScore({
      name: user.name,
      className: user.className,
      score: score
    });
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[3rem] p-10 shadow-2xl border-8 border-[#F2D027] text-center"
        >
          <div className="w-24 h-24 bg-[#F2D027] rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <span className="text-4xl">🏆</span>
          </div>
          <h1 className="text-4xl font-black text-[#024059] mb-2">TUYỆT VỜI!</h1>
          <p className="text-gray-500 font-medium mb-8">Bạn đã hoàn thành thử thách.</p>
          
          <div className="bg-gray-50 rounded-3xl p-6 mb-8 border-2 border-gray-100">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Tổng điểm của bạn</p>
            <div className="text-6xl font-black text-[#024059]">{finalScore}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/select-mode')}
              className="bg-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all"
            >
              Chế độ khác
            </button>
            <button 
              onClick={() => navigate('/leaderboard')}
              className="bg-[#024059] text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-[#024059]/90 transition-all"
            >
              Bảng xếp hạng
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0] pb-12">
      <nav className="p-6 flex items-center gap-4">
        <button 
          onClick={() => navigate('/select-mode')}
          className="p-3 bg-white rounded-2xl shadow-md text-[#024059] hover:scale-110 transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-black text-[#024059] uppercase tracking-tight">
          {mode === 'quiz' ? 'Thử thách Trắc nghiệm' : 'Thử thách Ghép tranh'}
        </h1>
      </nav>

      <div className="container mx-auto px-4">
        {mode === 'quiz' ? (
          <QuizGame questions={mockQuestions} onComplete={handleComplete} />
        ) : (
          <PuzzleGame 
            image="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Vincent_Willem_van_Gogh_-_Quatorze_tournesols_-_Google_Art_Project.jpg/1200px-Vincent_Willem_van_Gogh_-_Quatorze_tournesols_-_Google_Art_Project.jpg" 
            onComplete={handleComplete} 
          />
        )}
      </div>
    </div>
  );
};
