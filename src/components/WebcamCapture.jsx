import React, { useEffect, useRef, forwardRef } from 'react';
import { FaCamera, FaTimes } from 'react-icons/fa';
import GlassCard from './GlassCard.jsx';
import Button from './Button.jsx';

const WebcamCapture = forwardRef(({ onStart, onStop, isDetecting }, ref) => {
  const localVideoRef = useRef(null);
  const streamRef = useRef(null);

  // Sync the forwarded ref with local ref
  useEffect(() => {
    if (ref) {
      if (typeof ref === 'function') {
        ref(localVideoRef.current);
      } else {
        ref.current = localVideoRef.current;
      }
    }
  }, [ref]);

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
      if (onStart) onStart();
    } catch (err) {
      console.error("Error accessing webcam:", err);
      alert("Could not access webcam. Please ensure permissions are granted.");
    }
  };

  const stopVideo = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = null;
      }
    }
    if (onStop) onStop();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => stopVideo();
  }, []);

  return (
    <GlassCard className="flex flex-col items-center">
      <div className="relative w-full max-w-sm aspect-video bg-black rounded-xl overflow-hidden mb-4 border border-white/10 shadow-lg shadow-[var(--color-primary-cyan)]/20">
        <video 
          ref={localVideoRef} 
          autoPlay 
          muted 
          className="w-full h-full object-cover transform scale-x-[-1]"
        />
        {!isDetecting && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <FaCamera className="text-4xl text-gray-400" />
          </div>
        )}
      </div>
      
      <div className="flex space-x-4">
        {!isDetecting ? (
          <Button onClick={startVideo} variant="primary">
            Start Camera
          </Button>
        ) : (
          <Button onClick={stopVideo} variant="secondary" className="flex items-center space-x-2">
            <FaTimes /> <span>Stop Camera</span>
          </Button>
        )}
      </div>
    </GlassCard>
  );
});

export default WebcamCapture;
