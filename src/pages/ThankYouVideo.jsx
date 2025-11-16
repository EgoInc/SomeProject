import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronDown, ChevronUp, Calendar, Heart, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";

export default function ThankYouVideo() {
  const navigate = useNavigate();
  const [showDetails, setShowDetails] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const timeline = [
    { icon: "📦", date: "2 ноября", text: "Препарат доставлен в клинику" },
    { icon: "💉", date: "4 ноября", text: "Начат курс химиотерапии" },
    { icon: "📸", date: "12 ноября", text: "Съёмка видео (с разрешения семьи)" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8F5] to-[#FEF2F2] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 30% 30%, rgba(236,72,153,0.3) 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(79,70,229,0.2) 0%, transparent 50%)
          `,
        }}
      />

      {/* Header */}
      <div className="relative z-10 px-4 pt-6 pb-4">
        <div className="max-w-4xl mx-auto flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#1F2937]" />
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* Video player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div
            className="relative w-full aspect-video backdrop-blur-[8px] bg-black/10 rounded-[20px] border border-white/20 overflow-hidden cursor-pointer group"
            onClick={() => setIsVideoPlaying(!isVideoPlaying)}
          >
            {/* Video poster */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/30 to-pink-200/30 flex items-center justify-center">
              {/* Silhouette poster */}
              <svg width="300" height="300" viewBox="0 0 300 300" className="opacity-40">
                <defs>
                  <linearGradient id="posterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
                {/* Mother and child silhouette */}
                <ellipse cx="120" cy="100" rx="30" ry="35" fill="url(#posterGradient)" opacity="0.6" />
                <rect x="100" y="130" width="40" height="80" rx="20" fill="url(#posterGradient)" opacity="0.6" />
                <ellipse cx="180" cy="130" rx="22" ry="26" fill="url(#posterGradient)" opacity="0.5" />
                <rect x="165" y="152" width="30" height="58" rx="15" fill="url(#posterGradient)" opacity="0.5" />
              </svg>

              {/* Play button */}
              <motion.div
                className="absolute"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-gradient-to-r from-indigo-600 to-pink-600 border-b-[12px] border-b-transparent ml-1"
                    style={{ borderLeftColor: '#4F46E5' }}
                  />
                </div>
              </motion.div>

              {/* Video label */}
              <div className="absolute bottom-6 left-6 backdrop-blur-md bg-white/80 rounded-2xl px-4 py-2">
                <p
                  className="text-lg font-semibold text-[#1F2937]"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  Видео от Алины
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Info section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-3xl p-6 mb-6"
        >
          <h1
            className="text-2xl font-extrabold text-[#1F2937] mb-3"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Спасибо от Алины и её мамы
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-[#6B7280]" />
            <p
              className="text-sm text-[#6B7280]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              Записано 12 ноября 2025, после получения препарата
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {["#Екатеринбург", "#Онкология", "#Видео"].map((tag, index) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-2xl text-sm font-medium"
                style={{
                  backgroundColor: index === 0 ? "#EFF6FF" : index === 1 ? "#FEE2E2" : "#F3E8FF",
                  color: index === 0 ? "#2563EB" : index === 1 ? "#DC2626" : "#7C3AED",
                  fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Timeline accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-3xl p-6 mb-6"
        >
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full flex items-center justify-between text-left"
          >
            <h2
              className="text-lg font-semibold text-[#1F2937]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
            >
              Как прошла помощь
            </h2>
            <motion.div
              animate={{ rotate: showDetails ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {showDetails ? (
                <ChevronUp className="w-5 h-5 text-[#6B7280]" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#6B7280]" />
              )}
            </motion.div>
          </button>

          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 space-y-4">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <p
                          className="text-xs font-medium text-[#9CA3AF] mb-0.5"
                          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                        >
                          {item.date}
                        </p>
                        <p
                          className="text-sm text-[#4B5563]"
                          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                        >
                          {item.text}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="backdrop-blur-xl bg-gradient-to-br from-pink-50/60 to-rose-50/60 border border-white/30 rounded-3xl p-8 mb-6 text-center"
        >
          <div className="text-6xl text-pink-400 mb-4 leading-none">"</div>
          <p
            className="text-lg italic text-[#1F2937] mb-4"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Спасибо, Анна. Теперь я знаю — есть люди, которые думают о нас
          </p>
          <p
            className="text-sm text-[#6B7280]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            — Мама Алины
          </p>

          {/* Animated heart */}
          <motion.div
            className="mt-6"
            animate={{
              scale: [1, 1.03, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart className="w-6 h-6 text-pink-500 mx-auto" fill="currentColor" />
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Button
            onClick={() => console.log("Send message")}
            className="w-full h-14 rounded-[18px] text-base font-semibold text-white shadow-lg flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #4F46E5, #EC4899)',
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
            }}
          >
            <Mail className="w-5 h-5" />
            Отправить Алине тёплые слова
          </Button>
        </motion.div>
      </div>
    </div>
  );
}