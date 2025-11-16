import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Bell, Mail, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";

export default function ThankYou() {
  const navigate = useNavigate();
  const location = useLocation();
  const donorName = location.state?.donorName || "Друг";
  
  const [animationStage, setAnimationStage] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);

    // Animation timeline
    const timeouts = [
      setTimeout(() => setAnimationStage(1), 500),
      setTimeout(() => setAnimationStage(2), 1500),
      setTimeout(() => setAnimationStage(3), 2000),
      setTimeout(() => setAnimationStage(4), 2500),
      setTimeout(() => setShowButton(true), 2800),
    ];

    return () => timeouts.forEach(clearTimeout);
  }, []);

  const handleContinue = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      navigate(createPageUrl("DonorDashboard"));
    }, 800);
  };

  const firstLetter = donorName.charAt(0).toUpperCase();
  const restOfName = donorName.slice(1);

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Animated gradient background with pulse */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-indigo-50/5 to-pink-50/5"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Backdrop blur layer */}
      <div className="absolute inset-0 backdrop-blur-sm" />

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-indigo-300/20 to-pink-300/20"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Skip button */}
      <button
        onClick={() => navigate(createPageUrl("DonorDashboard"))}
        className="absolute top-6 right-6 z-20 p-2 text-[#9CA3AF] hover:text-[#6B7280] transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <AnimatePresence mode="wait">
          {!isTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: 100, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center"
            >
              {/* Avatar circle animation */}
              <div className="relative mb-8">
                {/* Stage 0-1: Empty circle with loader */}
                <AnimatePresence>
                  {animationStage === 0 && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.3 }}
                      exit={{ opacity: 0 }}
                      className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full border-2 border-dashed border-indigo-500 flex items-center justify-center"
                    >
                      <motion.div
                        className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Stage 1-2: Gradient fill with first letter */}
                <AnimatePresence>
                  {animationStage >= 1 && animationStage < 3 && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full relative overflow-hidden"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-pink-500"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center text-white font-extrabold text-5xl sm:text-6xl"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                        style={{
                          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                          textShadow: "0 2px 8px rgba(0,0,0,0.1)",
                        }}
                      >
                        {firstLetter}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Stage 3+: Final avatar */}
                <AnimatePresence>
                  {animationStage >= 3 && (
                    <motion.div
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-extrabold text-5xl sm:text-6xl shadow-xl"
                      style={{
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                      }}
                    >
                      {firstLetter}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Text animation */}
              <div className="text-center mb-8">
                <AnimatePresence mode="wait">
                  {animationStage < 3 ? (
                    <motion.div
                      key="initial-text"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="text-2xl sm:text-3xl font-semibold text-[#1F2937]"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                    >
                      {animationStage >= 2 && (
                        <>
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            {firstLetter}
                          </motion.span>
                          {restOfName.split("").map((letter, i) => (
                            <motion.span
                              key={i}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: i * 0.08, duration: 0.3 }}
                            >
                              {letter}
                            </motion.span>
                          ))}
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: restOfName.length * 0.08 }}
                          >
                            {" "}теперь в Добросфере
                          </motion.span>
                        </>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="ready-text"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-2xl sm:text-3xl font-semibold text-[#1F2937]"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                    >
                      Готовы помочь кому-то прямо сейчас?
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Button with pulse animation */}
              <AnimatePresence>
                {showButton && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, type: "spring" }}
                    className="mb-12"
                  >
                    <motion.div
                      animate={{
                        scale: [1, 1.02, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Button
                        onClick={handleContinue}
                        className="h-14 px-8 rounded-[18px] text-base font-semibold text-white shadow-[0_4px_16px_rgba(79,70,229,0.3)] flex items-center gap-3"
                        style={{
                          background: 'linear-gradient(135deg, #4F46E5, #EC4899)',
                          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                        }}
                      >
                        <motion.div
                          animate={{
                            rotate: [0, -10, 10, -10, 0],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 3,
                          }}
                        >
                          <Bell className="w-5 h-5" />
                        </motion.div>
                        Посмотреть фонды
                      </Button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom text */}
              <AnimatePresence>
                {showButton && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-start gap-2 max-w-md text-sm text-[#6B7280] text-center px-4"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                  >
                    <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Мы пришлём вам первое письмо с историей помощи через 24 часа — даже если вы ещё не жертвовали
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}