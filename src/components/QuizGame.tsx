import React, { useState, useEffect, useCallback } from 'react';
import { Question, Gesture } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { HandTracker } from './HandTracker';
import { CheckCircle2, XCircle, Timer, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizGameProps {
  questions: Question[];
  onComplete: (score: number) => void;
}

export const QuizGame: React.FC<QuizGameProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [currentGesture, setCurrentGesture] = useState<Gesture>('none');
  const [holdProgress, setHoldProgress] = useState(0);
  const [lastGesture, setLastGesture] = useState<Gesture>('none');

  const currentQuestion = questions[currentIndex];

  if (!currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-3xl shadow-xl border-4 border-[#F2D027] max-w-md mx-auto">
        <h2 className="text-2xl font-bold text-[#024059] mb-4 text-center">Không tìm thấy câu hỏi!</h2>
        <button 
          onClick={() => onComplete(score)}
          className="bg-[#024059] text-white px-8 py-3 rounded-full font-bold hover:bg-[#024059]/90 transition-all"
        >
          Quay lại
        </button>
      </div>
    );
  }

  // Map gesture to option index
  const gestureToIndex = (g: Gesture): number | null => {
    if (g === 'fist') return 0;
    if (g === 'one') return 1;
    if (g === 'two') return 2;
    if (g === 'three') return 3;
    return null;
  };

  const handleAnswer = useCallback((index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === currentQuestion.correctAnswer) {
      setScore(prev => prev + Math.floor(timeLeft * 10));
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsAnswered(false);
        setTimeLeft(15);
        setHoldProgress(0);
      } else {
        onComplete(score + (index === currentQuestion.correctAnswer ? Math.floor(timeLeft * 10) : 0));
      }
    }, 2000);
  }, [currentIndex, currentQuestion, isAnswered, questions.length, score, timeLeft, onComplete]);

  useEffect(() => {
    if (isAnswered) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleAnswer(-1); // Time out
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [handleAnswer, isAnswered]);

  // Handle gesture confirmation (hold for 1.5s)
  useEffect(() => {
    if (isAnswered) return;

    if (currentGesture !== 'none' && currentGesture !== 'none') {
      if (currentGesture === lastGesture) {
        const interval = setInterval(() => {
          setHoldProgress(prev => {
            if (prev >= 100) {
              const idx = gestureToIndex(currentGesture);
              if (idx !== null) handleAnswer(idx);
              return 100;
            }
            return prev + 5; // 20 steps * 100ms = 2s
          });
        }, 100);
        return () => clearInterval(interval);
      } else {
        setLastGesture(currentGesture);
        setHoldProgress(0);
      }
    } else {
      setHoldProgress(0);
    }
  }, [currentGesture, lastGesture, isAnswered, handleAnswer]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-6xl mx-auto p-4">
      <div className="space-y-6">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-2xl border-4 border-[#F2D027]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2 bg-[#024059] text-white px-4 py-2 rounded-full">
              <Timer className="w-5 h-5" />
              <span className="font-bold text-lg">{timeLeft}s</span>
            </div>
            <div className="flex items-center gap-2 bg-[#F2D027] text-black px-4 py-2 rounded-full">
              <Trophy className="w-5 h-5" />
              <span className="font-bold text-lg">{score}</span>
            </div>
            <div className="text-sm font-bold text-[#024059]">
              Câu {currentIndex + 1} / {questions.length}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="aspect-video rounded-2xl overflow-hidden shadow-inner bg-gray-100">
                <img 
                  src={currentQuestion.image} 
                  alt="Artwork" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <h2 className="text-2xl font-bold text-[#024059] leading-tight">
                {currentQuestion.question}
              </h2>

              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const isCorrect = idx === currentQuestion.correctAnswer;
                  const isSelected = idx === selectedOption;
                  const gestureMatch = gestureToIndex(currentGesture) === idx;

                  let bgColor = "bg-white border-gray-200 hover:border-[#F2D027]";
                  if (isAnswered) {
                    if (isCorrect) bgColor = "bg-green-100 border-green-500 text-green-700";
                    else if (isSelected) bgColor = "bg-red-100 border-red-500 text-red-700";
                  } else if (gestureMatch) {
                    bgColor = "bg-[#F2D027]/20 border-[#F2D027] ring-4 ring-[#F2D027]/30";
                  }

                  return (
                    <motion.button
                      key={idx}
                      whileHover={!isAnswered ? { scale: 1.02 } : {}}
                      whileTap={!isAnswered ? { scale: 0.98 } : {}}
                      onClick={() => !isAnswered && handleAnswer(idx)}
                      disabled={isAnswered}
                      className={`relative flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${bgColor}`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg ${
                        gestureMatch && !isAnswered ? 'bg-[#F2D027] text-black' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="font-medium text-lg">{option}</span>
                      
                      {isAnswered && isCorrect && <CheckCircle2 className="ml-auto text-green-500" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle className="ml-auto text-red-500" />}
                      
                      {gestureMatch && !isAnswered && (
                        <div className="absolute bottom-0 left-0 h-1 bg-[#F2D027] transition-all duration-100" style={{ width: `${holdProgress}%` }} />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="lg:sticky lg:top-8 space-y-6">
        <div className="bg-[#024059] rounded-3xl p-6 shadow-2xl border-4 border-[#F2D027]/30">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            ĐIỀU KHIỂN BẰNG TAY
          </h3>
          <HandTracker 
            onGestureDetected={setCurrentGesture} 
            activeGesture={currentGesture}
          />
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <p className="text-white/60 text-[10px] uppercase font-bold mb-1">Hướng dẫn</p>
              <p className="text-white/90 text-xs">Giữ cử chỉ tay trong 2 giây để chọn đáp án.</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 border border-white/10">
              <p className="text-white/60 text-[10px] uppercase font-bold mb-1">Tình trạng</p>
              <p className="text-white/90 text-xs">
                {currentGesture === 'none' ? 'Chưa thấy tay' : 'Đã nhận diện'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
