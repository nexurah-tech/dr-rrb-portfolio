'use client';

import { useState, useEffect } from 'react';
import LaunchCountdown from './LaunchCountdown';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import confetti from 'canvas-confetti';



export default function LaunchGuard({ children }: { children: React.ReactNode }) {
  const [isLaunched, setIsLaunched] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const pathname = usePathname();


  
  const FALLBACK_LAUNCH_TIME = process.env.NEXT_PUBLIC_LAUNCH_TIME || '2026-05-01T09:00:00+05:30';
  const [effectiveLaunchTime, setEffectiveLaunchTime] = useState(FALLBACK_LAUNCH_TIME);



  useEffect(() => {
    const checkLaunchStatus = async () => {
      try {
        const response = await fetch('/api/admin/settings');
        const data = await response.json();
        const targetTime = data.launch_time;
        setEffectiveLaunchTime(targetTime);
        
        const now = new Date().getTime();
        const target = new Date(targetTime).getTime();


        // Check for preview bypass or admin route
        const params = new URLSearchParams(window.location.search);
        if (params.get('preview') === 'true' || pathname?.startsWith('/admin')) {
          setIsLaunched(true);
          setIsChecking(false);
          return;
        }

        if (now >= target) {
          setIsLaunched(true);
        }
      } catch (error) {
        console.error("Failed to fetch launch settings:", error);
        // Fallback to initial state if API fails
        const now = new Date().getTime();
        const target = new Date(effectiveLaunchTime).getTime();
        if (now >= target) setIsLaunched(true);

      } finally {
        setIsChecking(false);
      }
    };

    checkLaunchStatus();
  }, [pathname]);

  const handleLaunch = () => {
    // Fire confetti!
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10000 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    setIsLaunched(true);
  };




  if (isChecking) return null; // Avoid flicker

  return (
    <>
      <AnimatePresence mode="wait">
        {!isLaunched ? (
          <motion.div
            key="countdown"
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 1, ease: 'easeInOut' }}
          >
            <LaunchCountdown 
              launchTime={effectiveLaunchTime} 
              onLaunch={handleLaunch} 
            />


          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >

            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
