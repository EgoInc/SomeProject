import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createPageUrl } from "@/utils";

export default function SendMessage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const recipientName = searchParams.get("recipient") || "Алине";
  
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const templates = [
    {
      id: 1,
      label: "С поддержкой",
      text: "Держитесь! Вы сильные — и у вас всё получится",
    },
    {
      id: 2,
      label: "С надеждой",
      text: "Верьте в лучшее. Каждый день — это шаг вперёд",
    },
    {
      id: 3,
      label: "Просто спасибо",
      text: "Спасибо вам за доверие. Это большая честь — быть рядом",
    },
  ];

  const handleTemplateClick = (text) => {
    setMessage(text);
  };

  const handleSend = () => {
    setIsSending(true);
    
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      
      setTimeout(() => {
        navigate(createPageUrl("DonorDashboard") + "?tab=thanks");
      }, 2000);
    }, 1000);
  };

  const isValid = message.trim().length >= 10;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8F5] to-[#FEF2F2] relative overflow-hidden">
      {/* Subtle background */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(236,72,153,0.2) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(79,70,229,0.2) 0%, transparent 50%)
          `,
        }}
      />

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 px-4 pt-6 pb-4"
      >
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5 text-[#1F2937]" />
          </button>
          
          <h1
            className="text-xl font-semibold text-[#1F2937] mb-1"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Написать {recipientName}
          </h1>
          <p
            className="text-sm text-[#6B7280]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Фонд передаст ваше письмо семье
          </p>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 pb-8">
        {/* Hero illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <div className="relative backdrop-blur-xl bg-gradient-to-br from-pink-100/40 to-indigo-100/40 border border-white/30 rounded-2xl p-8 text-center">
            {/* Paper illustration */}
            <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto mb-4">
              <defs>
                <linearGradient id="paperGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EC4899" />
                  <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
              </defs>
              {/* Folded paper */}
              <rect x="20" y="20" width="80" height="80" rx="8" fill="url(#paperGradient)" opacity="0.15" />
              <path d="M 30 40 L 90 40 M 30 55 L 90 55 M 30 70 L 70 70" stroke="url(#paperGradient)" strokeWidth="2" opacity="0.3" />
              {/* Pencil */}
              <motion.g
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect x="65" y="50" width="4" height="30" rx="2" fill="url(#paperGradient)" opacity="0.6" />
                <path d="M 67 80 L 65 85 L 69 85 Z" fill="url(#paperGradient)" opacity="0.8" />
              </motion.g>
            </svg>

            <p
              className="text-base italic text-[#1F2937]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              Ваши слова важны
            </p>
          </div>
        </motion.div>

        {/* Message input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder='Например: "Алина, я очень рада, что смогла помочь. Берегите себя!"'
            className="min-h-[140px] backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base resize-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          />
          <p
            className="text-sm text-[#6B7280] mt-2 flex items-center gap-1"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            📝 Можно написать от себя или выбрать шаблон ниже
          </p>
        </motion.div>

        {/* Templates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3 mb-6"
        >
          {templates.map((template, index) => (
            <motion.button
              key={template.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              onClick={() => handleTemplateClick(template.text)}
              className={`w-full text-left p-4 backdrop-blur-xl bg-white/20 border border-dashed border-white/30 rounded-xl transition-all hover:border-indigo-400 hover:bg-indigo-50/20 ${
                message === template.text ? "border-indigo-500 border-solid bg-indigo-50/20" : ""
              }`}
            >
              <p
                className="text-xs font-semibold text-indigo-600 mb-1"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                {template.label}
              </p>
              <p
                className={`text-sm ${message === template.text ? "font-semibold text-[#1F2937]" : "text-[#6B7280]"}`}
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                "{template.text}"
              </p>
            </motion.button>
          ))}
        </motion.div>

        {/* Warning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-100 rounded-xl mb-6"
        >
          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p
            className="text-sm text-red-700"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Мы не передаём контакты, ФИО, координаты. Письмо проходит модерацию фонда на уважительность. Анонимность — для защиты всех
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {!isSent ? (
              <motion.div key="button" exit={{ opacity: 0, scale: 0.9 }}>
                <Button
                  disabled={!isValid || isSending}
                  onClick={handleSend}
                  className="w-full h-14 rounded-[18px] text-base font-semibold text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: isValid && !isSending ? 'linear-gradient(135deg, #4F46E5, #EC4899)' : '#E5E7EB',
                    color: isValid && !isSending ? 'white' : '#9CA3AF',
                    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                  }}
                >
                  {isSending ? "Отправка..." : "Отправить письмо →"}
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full h-14 rounded-[18px] flex items-center justify-center text-base font-semibold text-white bg-gradient-to-r from-emerald-500 to-green-500"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
              >
                <Check className="w-5 h-5 mr-2" />
                Письмо отправлено фонду
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}