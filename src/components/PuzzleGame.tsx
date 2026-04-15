import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, RefreshCcw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PuzzleGameProps {
  image: string;
  gridSize?: number;
  onComplete: (score: number) => void;
}

export const PuzzleGame: React.FC<PuzzleGameProps> = ({ image, gridSize = 3, onComplete }) => {
  const [pieces, setPieces] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [moves, setMoves] = useState(0);
  const [startTime] = useState(Date.now());
  const [currentTime, setCurrentTime] = useState(Date.now());

  const totalPieces = gridSize * gridSize;

  const initializePuzzle = useCallback(() => {
    const initialPieces = Array.from({ length: totalPieces }, (_, i) => i);
    // Shuffle pieces
    for (let i = initialPieces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [initialPieces[i], initialPieces[j]] = [initialPieces[j], initialPieces[i]];
    }
    setPieces(initialPieces);
    setSolved(false);
    setMoves(0);
  }, [totalPieces]);

  useEffect(() => {
    initializePuzzle();
  }, [initializePuzzle]);

  useEffect(() => {
    if (solved) return;
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [solved]);

  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);

  const handlePieceClick = (index: number) => {
    if (solved) return;
    if (selectedPiece === null) {
      setSelectedPiece(index);
    } else {
      if (selectedPiece !== index) {
        handleSwap(selectedPiece, index);
      }
      setSelectedPiece(null);
    }
  };

  const handleSwap = (idx1: number, idx2: number) => {
    if (solved) return;
    const newPieces = [...pieces];
    [newPieces[idx1], newPieces[idx2]] = [newPieces[idx2], newPieces[idx1]];
    setPieces(newPieces);
    setMoves(prev => prev + 1);

    // Check if solved
    const isSolved = newPieces.every((p, i) => p === i);
    if (isSolved) {
      setSolved(true);
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      const score = Math.max(100, 1000 - timeTaken * 5 - moves * 2);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
      });
      setTimeout(() => onComplete(score), 3000);
    }
  };

  const timeElapsed = Math.floor((currentTime - startTime) / 1000);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border-4 border-[#F2D027]">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-[#024059]">
            <Timer className="w-6 h-6" />
            <span className="text-xl font-bold">{timeElapsed}s</span>
          </div>
          <div className="flex items-center gap-2 text-[#024059]">
            <RefreshCcw className="w-6 h-6" />
            <span className="text-xl font-bold">{moves} bước</span>
          </div>
        </div>
        <button 
          onClick={initializePuzzle}
          className="bg-[#024059] text-white px-6 py-2 rounded-full font-bold hover:bg-[#024059]/90 transition-colors"
        >
          Làm mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div 
            className="grid gap-1 bg-gray-200 p-1 rounded-xl shadow-2xl border-4 border-[#024059]"
            style={{ 
              gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
              aspectRatio: '1/1'
            }}
          >
            {pieces.map((pieceIdx, i) => (
              <motion.div
                key={`${pieceIdx}-${i}`}
                layout
                drag
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.1}
                onDragEnd={(_, info) => {
                  // Simple logic to find nearest neighbor to swap
                  // For a real game, we'd calculate based on drop position
                  // But for this demo, we'll just allow clicking to swap or simple drag
                }}
                onClick={() => handlePieceClick(i)}
                className={`relative cursor-pointer overflow-hidden rounded-sm transition-all ${
                  solved ? 'pointer-events-none' : ''
                } ${selectedPiece === i ? 'ring-4 ring-[#F2D027] z-10 scale-95' : 'hover:scale-[1.02]'}`}
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: `${gridSize * 100}%`,
                  backgroundPosition: `${(pieceIdx % gridSize) * (100 / (gridSize - 1))}% ${Math.floor(pieceIdx / gridSize) * (100 / (gridSize - 1))}%`,
                }}
              >
                {!solved && (
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="text-white/20 font-bold text-xs">{pieceIdx + 1}</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          <p className="text-center text-[#024059] font-medium italic">
            Mẹo: Click vào các mảnh để hoán đổi vị trí (Tính năng đang phát triển: Kéo thả)
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white/90 p-6 rounded-3xl shadow-xl border-4 border-[#F2D027]">
            <h3 className="text-xl font-bold text-[#024059] mb-4">Tranh mẫu</h3>
            <div className="aspect-square rounded-xl overflow-hidden shadow-inner border-2 border-gray-100">
              <img src={image} alt="Sample" className="w-full h-full object-cover opacity-50" />
            </div>
          </div>

          <AnimatePresence>
            {solved && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500 text-white p-6 rounded-3xl shadow-xl flex items-center gap-4"
              >
                <CheckCircle2 className="w-12 h-12" />
                <div>
                  <h3 className="text-2xl font-bold">Hoàn thành!</h3>
                  <p>Bạn đã ghép xong bức tranh tuyệt đẹp này.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
