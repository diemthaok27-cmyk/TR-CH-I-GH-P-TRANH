import React from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Medal, User, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl border-4 border-[#F2D027] overflow-hidden">
      <div className="bg-[#024059] p-6 text-white flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Trophy className="text-[#F2D027]" />
          BẢNG VINH DANH
        </h2>
        <span className="text-sm font-medium opacity-80">Top 10 Người chơi</span>
      </div>

      <div className="p-6 space-y-4">
        {entries.length === 0 ? (
          <div className="text-center py-12 text-gray-400 italic">
            Chưa có dữ liệu xếp hạng.
          </div>
        ) : (
          entries.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                index === 0 ? 'bg-yellow-50 border-yellow-200' : 'bg-white border-gray-100'
              }`}
            >
              <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                {index < 3 ? (
                  <Medal className={`w-8 h-8 ${
                    index === 0 ? 'text-yellow-500' : index === 1 ? 'text-gray-400' : 'text-amber-600'
                  }`} />
                ) : (
                  <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                )}
              </div>

              <div className="flex-grow">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#024059]">{entry.name}</span>
                  <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-500 font-medium">
                    Lớp {entry.className}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-1 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {entry.date}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xl font-black text-[#024059]">{entry.score}</div>
                <div className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">ĐIỂM</div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
