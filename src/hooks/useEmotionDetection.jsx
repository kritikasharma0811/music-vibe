import { useState, useEffect, useRef, useCallback } from 'react';
import * as faceapi from '@vladmandic/face-api';

export const useEmotionDetection = () => {
  const [isModelsLoaded, setIsModelsLoaded] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [isDetecting, setIsDetecting] = useState(false);
  const videoRef = useRef(null);

  // Load models on mount
  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = '/models';
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        setIsModelsLoaded(true);
      } catch (error) {
        console.error("Error loading face-api models:", error);
      }
    };
    loadModels();
  }, []);

  const detectEmotion = useCallback(async () => {
    if (!videoRef.current || !isModelsLoaded) return;

    try {
      const detections = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (detections) {
        const expressions = detections.expressions;
        // Find the emotion with highest probability
        const highestEmotion = Object.keys(expressions).reduce((a, b) => 
          expressions[a] > expressions[b] ? a : b
        );
        
        setCurrentEmotion(highestEmotion);
        setConfidence(expressions[highestEmotion] * 100);
      }
    } catch (error) {
      console.error("Error detecting emotion:", error);
    }
  }, [isModelsLoaded]);

  // Start continuous detection
  useEffect(() => {
    let intervalId;
    
    if (isDetecting && isModelsLoaded && videoRef.current) {
      intervalId = setInterval(() => {
        detectEmotion();
      }, 500); // Check every 500ms
    }
    
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isDetecting, isModelsLoaded, detectEmotion]);

  return {
    videoRef,
    isModelsLoaded,
    currentEmotion,
    confidence,
    isDetecting,
    startDetection: () => setIsDetecting(true),
    stopDetection: () => setIsDetecting(false),
  };
};

export default useEmotionDetection;
