import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Lock, Check, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createPageUrl } from "@/utils";

export default function DonorRegistration() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });

  const email = watch("email");
  const name = watch("name");

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 15,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const formatPhoneNumber = (value) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, "");
    const phoneNumberLength = phoneNumber.length;

    if (phoneNumberLength < 2) return phoneNumber;
    if (phoneNumberLength < 5) {
      return `+${phoneNumber.slice(0, 1)} (${phoneNumber.slice(1)}`;
    }
    if (phoneNumberLength < 8) {
      return `+${phoneNumber.slice(0, 1)} (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4)}`;
    }
    if (phoneNumberLength < 10) {
      return `+${phoneNumber.slice(0, 1)} (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)}-${phoneNumber.slice(7)}`;
    }
    return `+${phoneNumber.slice(0, 1)} (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)}-${phoneNumber.slice(7, 9)}-${phoneNumber.slice(9, 11)}`;
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    try {
      await base44.entities.Donor.create({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
      });

      setIsSuccess(true);

      setTimeout(() => {
        navigate(createPageUrl("ThankYou"), { state: { donorName: data.name } });
      }, 1500);
    } catch (error) {
      console.error("Registration error:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Background effects */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <motion.div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, rgba(79,70,229,0.8) 0%, transparent 70%)",
        }}
        animate={{
          x: mousePosition.x * 0.5,
          y: mousePosition.y * 0.5,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />
      
      <motion.div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.8) 0%, transparent 70%)",
        }}
        animate={{
          x: mousePosition.x * -0.3,
          y: mousePosition.y * -0.3,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />

      {/* Header */}
      <div className="relative z-10 px-4 pt-6 sm:pt-8">
        <div className="max-w-2xl mx-auto flex items-center">
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#1F2937]" />
          </button>
          <h1 
            className="flex-1 text-center text-lg font-semibold text-[#1F2937] pr-9"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Регистрация
          </h1>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg mx-auto"
        >
          {/* Hero illustration */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              duration: 0.8, 
              type: "spring",
              bounce: 0.4 
            }}
            className="flex justify-center mb-8"
          >
            <svg
              width="200"
              height="200"
              viewBox="0 0 200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-lg"
            >
              <defs>
                <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              
              <motion.path
                d="M60 80 Q55 70 60 60 T70 50 Q80 50 85 60 L100 80 L115 60 Q120 50 130 50 T140 60 Q145 70 140 80 L100 120 Z"
                stroke="url(#heartGradient)"
                strokeWidth="3"
                fill="url(#heartGradient)"
                fillOpacity="0.1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              
              <motion.circle
                cx="50"
                cy="90"
                r="30"
                stroke="url(#heartGradient)"
                strokeWidth="2.5"
                fill="none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.3 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              />
              
              <motion.circle
                cx="150"
                cy="90"
                r="30"
                stroke="url(#heartGradient)"
                strokeWidth="2.5"
                fill="none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.3 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </svg>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-3 text-center"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Как вас зовут?
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base text-[#6B7280] mb-8 text-center"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Мы покажем, кому вы помогли — по имени и с благодарностью
          </motion.p>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="relative backdrop-blur-xl bg-white/30 border border-white/25 rounded-3xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
              {/* Inner gradient overlay */}
              <div className="absolute inset-0 bg-gradient-radial from-indigo-500/3 via-transparent to-transparent opacity-100 rounded-3xl" />

              <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 space-y-5">
                {/* Name field */}
                <div>
                  <div className="relative">
                    <Input
                      {...register("name", {
                        required: true,
                        minLength: 2,
                        pattern: /^[А-Яа-яЁёA-Za-z\-'\s]+$/,
                      })}
                      placeholder="Анна, Дмитрий, Мария…"
                      className="h-14 px-4 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                    />
                    {errors.name && (
                      <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                    )}
                  </div>
                  {errors.name && (
                    <p className="text-sm text-red-500 mt-2 ml-1">
                      Введите корректное имя (минимум 2 символа)
                    </p>
                  )}
                </div>

                {/* Email field */}
                <div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
                    <Input
                      {...register("email", {
                        required: true,
                        pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      })}
                      type="email"
                      placeholder="anna@example.com"
                      className="h-14 pl-12 pr-12 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                    />
                    <AnimatePresence>
                      {email && !errors.email && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        >
                          <Check className="w-5 h-5 text-green-500" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                    {errors.email && (
                      <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
                    )}
                  </div>
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-2 ml-1">
                      Введите корректный email
                    </p>
                  )}
                </div>

                {/* Phone field (optional) */}
                <div>
                  <label className="block text-sm text-[#9CA3AF] mb-2 ml-1" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}>
                    Телефон (необязательно)
                  </label>
                  <Input
                    {...register("phone")}
                    placeholder="+7 (999) 000-00-00"
                    onChange={(e) => {
                      e.target.value = formatPhoneNumber(e.target.value);
                    }}
                    className="h-12 px-4 backdrop-blur-xl bg-white/20 border border-white/15 rounded-2xl text-base focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/5 transition-all"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                  />
                </div>

                {/* Submit button */}
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    <motion.div
                      key="button"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <Button
                        type="submit"
                        disabled={!isValid || isSubmitting}
                        className="w-full h-[52px] rounded-2xl text-base font-semibold text-white shadow-[0_4px_12px_rgba(79,70,229,0.2)] transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                        style={{
                          background: isValid && !isSubmitting 
                            ? 'linear-gradient(135deg, #4F46E5, #EC4899)'
                            : '#E5E7EB',
                          color: isValid && !isSubmitting ? 'white' : '#9CA3AF',
                          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif'
                        }}
                      >
                        {isSubmitting ? "Отправка..." : "Продолжить →"}
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-full h-[52px] rounded-2xl flex items-center justify-center text-base font-semibold text-white"
                      style={{
                        background: 'linear-gradient(135deg, #10B981, #059669)',
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif'
                      }}
                    >
                      <Check className="w-5 h-5 mr-2" />
                      Готово!
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>

          {/* Security note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 flex items-center justify-center gap-2 text-sm text-[#9CA3AF]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            <Lock className="w-4 h-4" />
            <span>Ваши данные защищены. Мы не передаём их третьим лицам</span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}