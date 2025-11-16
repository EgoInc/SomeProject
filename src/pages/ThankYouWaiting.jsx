import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, Smartphone, Video, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";

export default function ThankYouWaiting() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const recipientName = searchParams.get("recipient") || "Алина";

  const [envelopeStage, setEnvelopeStage] = useState(0);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 4 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 2,
      duration: Math.random() * 8 + 12,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);

    // Envelope animation timeline
    const timeouts = [
      setTimeout(() => setEnvelopeStage(1), 300),
      setTimeout(() => setEnvelopeStage(2), 800),
      setTimeout(() => setEnvelopeStage(3), 1300),
    ];

    return () => timeouts.forEach(clearTimeout);
  }, []);

  const steps = [
    { icon: Package, text: "Помощь доставлена" },
    { icon: Smartphone, text: "Фонд предлагает записать" },
    { icon: Video, text: "Вы получаете видео" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF9F9] to-[#FDF2F8] relative overflow-hidden flex flex-col items-center justify-center px-4 py-8">
      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            background: 'radial-gradient(circle, rgba(236,72,153,0.4), transparent)',
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Animated envelope */}
      <div className="relative mb-8">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <defs>
            <linearGradient id="envelopeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>

          {/* Bottom part */}
          <motion.rect
            x="30"
            y="70"
            width="100"
            height="60"
            rx="8"
            fill="url(#envelopeGradient)"
            opacity="0.9"
            initial={{ y: 100, opacity: 0 }}
            animate={{
              y: envelopeStage >= 1 ? 70 : 100,
              opacity: envelopeStage >= 1 ? 0.9 : 0,
            }}
            transition={{ duration: 0.5, type: "spring" }}
          />

          {/* Top flap */}
          <motion.path
            d="M 30 70 L 80 95 L 130 70"
            stroke="url(#envelopeGradient)"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: envelopeStage >= 2 ? 1 : 0,
              opacity: envelopeStage >= 2 ? 1 : 0,
            }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />

          {/* Play icon */}
          <motion.g
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: envelopeStage >= 3 ? 1 : 0,
              opacity: envelopeStage >= 3 ? 1 : 0,
            }}
            transition={{ duration: 0.4, type: "spring" }}
          >
            <circle cx="80" cy="95" r="18" fill="white" opacity="0.9" />
            <path d="M 74 88 L 74 102 L 88 95 Z" fill="url(#envelopeGradient)" />
          </motion.g>
        </svg>

        {/* Breathing animation */}
        {envelopeStage >= 3 && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="w-full max-w-lg text-center"
      >
        <h1
          className="text-3xl font-extrabold text-[#1F2937] mb-3"
          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
        >
          {recipientName} записывает для вас видео
        </h1>

        <p
          className="text-base text-[#6B7280] mb-8"
          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
        >
          Обычно это занимает 1–5 дней
        </p>

        {/* Why not immediately? */}
        <div className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-3xl p-6 mb-6">
          <h2
            className="text-lg font-semibold text-[#1F2937] mb-3 text-left"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Почему не сразу?
          </h2>

          <p
            className="text-sm text-[#4B5563] text-left leading-relaxed"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Мы не просим заранее. Видео записывается только после реальной помощи — чтобы благодарность была искренней. 
            Фонд помогает съёмке, но слова — только от {recipientName === "Алине" ? "Алины" : recipientName} и её мамы
          </p>
        </div>

        {/* Process steps */}
        <div className="flex items-center justify-between mb-8 px-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8 + index * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center mb-2">
                <step.icon className="w-6 h-6 text-pink-600" />
              </div>
              <p
                className="text-xs text-[#6B7280] text-center max-w-[80px]"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                {step.text}
              </p>
              {index < steps.length - 1 && (
                <motion.div
                  className="absolute left-[calc(33.33%+24px)] w-[calc(33.33%-48px)] h-0.5 bg-gradient-to-r from-pink-300 to-transparent"
                  style={{ top: "24px" }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 2 + index * 0.2, duration: 0.5 }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Notification panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6 }}
          className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-3xl p-5 mb-6"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-100 to-pink-100 flex items-center justify-center flex-shrink-0">
              <Bell className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="text-left">
              <h3
                className="text-sm font-semibold text-[#1F2937] mb-1"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
              >
                Вы получите уведомление
              </h3>
              <p
                className="text-sm text-[#6B7280]"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                Когда видео будет готово — оно появится в разделе «Благодарности» и придёт на почту
              </p>
            </div>
          </div>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
        >
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl("DonorDashboard"))}
            className="text-base font-medium text-indigo-600 hover:text-indigo-700 underline-offset-4 hover:underline"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Помочь ещё кому-то
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}