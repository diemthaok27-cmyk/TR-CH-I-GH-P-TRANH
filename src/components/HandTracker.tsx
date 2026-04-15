import React, { useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { useHandGesture } from '../hooks/useHandGesture';
import { Gesture } from '../types';
import { motion } from 'motion/react';

interface HandTrackerProps {
  onGestureDetected: (gesture: Gesture) => void;
  activeGesture: Gesture;
}

export const HandTracker: React.FC<HandTrackerProps> = ({ onGestureDetected, activeGesture }) => {
  const webcamRef = useRef<Webcam>(null);
  const { gesture } = useHandGesture(webcamRef.current?.video || null);

  useEffect(() => {
    onGestureDetected(gesture);
  }, [gesture, onGestureDetected]);

  return (
    <div className="relative w-full max-w-md mx-auto aspect-video rounded-2xl overflow-hidden border-4 border-[#F2D027] shadow-xl bg-black">
      <Webcam
        ref={webcamRef}
        mirrored
        audio={false}
        disablePictureInPicture={true}
        forceScreenshotSourceSize={false}
        imageSmoothing={true}
        onUserMedia={() => {}}
        onUserMediaError={() => {}}
        screenshotFormat="image/webp"
        screenshotQuality={0.92}
        className="w-full h-full object-cover"
        videoConstraints={{
          width: 640,
          height: 480,
          facingMode: "user"
        }}
      />
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-mono">
        LIVE TRACKING
      </div>
      
      <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
        <motion.div 
          animate={{ scale: gesture !== 'none' ? 1.1 : 1 }}
          className={`px-4 py-2 rounded-xl backdrop-blur-md border-2 transition-colors ${
            gesture !== 'none' ? 'bg-[#F2D027]/80 border-[#F2D027] text-black' : 'bg-black/50 border-white/20 text-white'
          }`}
        >
          <span className="text-sm font-bold uppercase tracking-wider">
            {gesture === 'none' ? 'Đang chờ tay...' : `Nhận diện: ${gesture.toUpperCase()}`}
          </span>
        </motion.div>
      </div>

      {/* Visual feedback for gesture mapping */}
      <div className="absolute top-4 right-4 flex flex-col gap-1">
        {[
          { g: 'fist', l: 'A', icon: '✊' },
          { g: 'one', l: 'B', icon: '☝️' },
          { g: 'two', l: 'C', icon: '✌️' },
          { g: 'three', l: 'D', icon: '🖐️' },
        ].map((item) => (
          <div 
            key={item.g}
            className={`flex items-center gap-2 px-2 py-1 rounded-lg text-[10px] font-bold transition-all ${
              gesture === item.g ? 'bg-[#F2D027] text-black scale-110' : 'bg-black/40 text-white/60'
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
