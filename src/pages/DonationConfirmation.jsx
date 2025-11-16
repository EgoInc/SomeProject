
import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Package, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";

export default function DonationConfirmation() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const amount = searchParams.get("amount") || "2500";
  const recipientName = searchParams.get("recipient") || "Алине";
  
  const [animationStage, setAnimationStage] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timeouts = [
      setTimeout(() => setAnimationStage(1), 300),
      setTimeout(() => setAnimationStage(2), 1500),
      setTimeout(() => setAnimationStage(3), 2500),
      setTimeout(() => setShowContent(true), 3000),
    ];
    return () => timeouts.forEach(clearTimeout);
  }, []);

  const steps = [
    { icon: Mail, text: "Завтра — email с чеком и номером заказа" },
    { icon: Package, text: "Через 3 дня — статус доставки" },
    { icon: Video, text: "Когда Алина получит помощь — вы увидите её видео «спасибо»" },
  ];

  const handleContinue = () => {
    // The createPageUrl function expects "recipientName" as a parameter key,
    // so we pass the variable recipientName (which holds the value from 'recipient' search param).
    navigate(createPageUrl("ThankYouWaiting") + `?recipientName=${recipientName}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden flex flex-col items-center justify-center px-4 py-8">
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(79,70,229,0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(236,72,153,0.1) 0%, transparent 50%)
          `,
        }}
      />

      {/* Transfer animation */}
      <div className="relative w-full max-w-md mb-8">
        <div className="flex items-center justify-between">
          {/* Donor circle */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div
              className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
            >
              А
            </div>
            <p
              className="mt-2 text-base text-[#1F2937] font-medium"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              Анна
            </p>
          </motion.div>

          {/* Transfer wave */}
          <motion.div className="flex-1 flex items-center justify-center relative">
            <AnimatePresence>
              {animationStage >= 1 && (
                <motion.div
                  initial={{ x: -100, scale: 0, opacity: 0 }}
                  animate={{ x: 0, scale: 1, opacity: [0, 1, 0.6] }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute"
                >
                  <svg width="100" height="60" viewBox="0 0 100 60">
                    <defs>
                      <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4F46E5" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M 0 30 Q 25 10, 50 30 T 100 30"
                      stroke="url(#waveGradient)"
                      strokeWidth="3"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Recipient silhouette */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: animationStage >= 2 ? 1 : 0.3,
            }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <motion.div
              className="relative w-16 h-16"
              animate={{
                filter: animationStage >= 2 ? "none" : "grayscale(100%)",
              }}
            >
              <svg width="64" height="64" viewBox="0 0 64 64">
                <defs>
                  <linearGradient id="recipientGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
                {/* Girl silhouette */}
                <ellipse cx="32" cy="20" rx="12" ry="14" fill="url(#recipientGradient)" opacity="0.5" />
                <rect x="24" y="32" width="16" height="24" rx="8" fill="url(#recipientGradient)" opacity="0.5" />
                {/* Balloon */}
                <motion.g
                  animate={{
                    y: animationStage >= 2 ? [0, -3, 0] : 0,
                    opacity: animationStage >= 2 ? 1 : 0.3,
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ellipse cx="46" cy="12" rx="8" ry="10" fill="url(#recipientGradient)" opacity="0.8" />
                  <line x1="46" y1="22" x2="38" y2="32" stroke="url(#recipientGradient)" strokeWidth="1.5" opacity="0.6" />
                </motion.g>
              </svg>
              
              {/* Check mark animation */}
              <AnimatePresence>
                {animationStage >= 3 && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <Check className="w-4 h-4 text-white" strokeWidth={3} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            <p
              className="mt-2 text-base text-[#1F2937] font-medium"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              Алина, 6 лет
            </p>
          </motion.div>
        </div>

        {/* Success message */}
        <AnimatePresence>
          {animationStage >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mt-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-2xl">
                <Check className="w-5 h-5 text-emerald-600" />
                <span
                  className="text-lg font-semibold text-emerald-700"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  Винкристин оплачен
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main content */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-lg"
          >
            {/* Headline */}
            <h1
              className="text-3xl font-extrabold text-[#1F2937] text-center mb-3"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
            >
              Вы помогли Алине
            </h1>

            {/* Description */}
            <p
              className="text-base text-[#6B7280] text-center mb-6"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              Ваши {parseInt(amount).toLocaleString()} ₽ покрыли анализы. Препарат будет заказан завтра утром
            </p>

            {/* Tags */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {["#Анализы", "#Онкология", "#Екатеринбург"].map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="px-3 py-1.5 rounded-2xl text-sm font-medium"
                  style={{
                    backgroundColor: index === 0 ? "#EEF2FF" : index === 1 ? "#FEE2E2" : "#EFF6FF",
                    color: index === 0 ? "#4F46E5" : index === 1 ? "#DC2626" : "#2563EB",
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Next steps */}
            <div className="backdrop-blur-xl bg-white/50 border border-white/20 rounded-3xl p-6 mb-6">
              <h2
                className="text-lg font-semibold text-[#1F2937] mb-4"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
              >
                Что будет дальше?
              </h2>

              <div className="space-y-4">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.15 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-100 to-pink-100 flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <p
                      className="text-sm text-[#4B5563] pt-2"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                    >
                      {step.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button
                onClick={handleContinue}
                className="w-full h-14 rounded-[18px] text-base font-semibold text-white shadow-lg flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #4F46E5, #EC4899)',
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                }}
              >
                Отлично! Жду видео от Алины
                <motion.span
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                >
                  ▶️
                </motion.span>
              </Button>

              <p
                className="text-xs text-[#9CA3AF] text-center mt-4 italic"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                Мы не списали деньги — подтверждение пришлём после верификации фонда
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
