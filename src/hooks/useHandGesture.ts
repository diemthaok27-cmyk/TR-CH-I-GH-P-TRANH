import { useEffect, useRef, useState } from 'react';
import { Hands, Results } from '@mediapipe/hands';
import * as drawingUtils from '@mediapipe/drawing_utils';
import { Gesture } from '../types';

export const useHandGesture = (videoElement: HTMLVideoElement | null) => {
  const [gesture, setGesture] = useState<Gesture>('none');
  const [confidence, setConfidence] = useState(0);
  const handsRef = useRef<Hands | null>(null);

  useEffect(() => {
    if (!videoElement) return;

    const hands = new Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    });

    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    hands.onResults((results: Results) => {
      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const landmarks = results.multiHandLandmarks[0];
        const detectedGesture = analyzeGesture(landmarks);
        setGesture(detectedGesture);
        setConfidence(results.multiHandedness[0].score);
      } else {
        setGesture('none');
        setConfidence(0);
      }
    });

    handsRef.current = hands;

    let animationFrameId: number;
    const processVideo = async () => {
      if (videoElement.readyState >= 2) {
        await hands.send({ image: videoElement });
      }
      animationFrameId = requestAnimationFrame(processVideo);
    };

    processVideo();

    return () => {
      cancelAnimationFrame(animationFrameId);
      hands.close();
    };
  }, [videoElement]);

  const analyzeGesture = (landmarks: any[]): Gesture => {
    // Simple finger counting logic
    // Tip indices: Thumb(4), Index(8), Middle(12), Ring(16), Pinky(20)
    // Base indices: Thumb(2), Index(6), Middle(10), Ring(14), Pinky(18)
    
    const isFingerUp = (tipIdx: number, baseIdx: number) => {
      return landmarks[tipIdx].y < landmarks[baseIdx].y;
    };

    const indexUp = isFingerUp(8, 6);
    const middleUp = isFingerUp(12, 10);
    const ringUp = isFingerUp(16, 14);
    const pinkyUp = isFingerUp(20, 18);
    
    // Thumb is a bit different (horizontal check usually better but vertical works for simple cases)
    const thumbUp = landmarks[4].x < landmarks[3].x; // Adjust based on left/right hand if needed

    const fingersCount = [indexUp, middleUp, ringUp, pinkyUp].filter(Boolean).length;

    if (fingersCount === 0) return 'fist';
    if (fingersCount === 1) return 'one';
    if (fingersCount === 2) return 'two';
    if (fingersCount >= 3) return 'three';
    
    return 'none';
  };

  return { gesture, confidence };
};
