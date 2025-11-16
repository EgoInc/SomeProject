import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, Building2, FileText, Hash, Globe, Mail, Shield, BarChart3, Video } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createPageUrl } from "@/utils";

export default function FundRegistration() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });

  const steps = [
    { id: 1, icon: FileText, label: "Подача заявки", description: "Расскажите о себе: устав, отчёты, контакты" },
    { id: 2, icon: Shield, label: "Верификация", description: "Мы проверим документы и свяжемся с вами" },
    { id: 3, icon: Globe, label: "Публикация", description: "Ваш фонд появится в Добросфере — с историей помощи" },
  ];

  const benefits = [
    { icon: Shield, text: "Мы не берём комиссию с пожертвований" },
    { icon: BarChart3, text: "Даём аналитику: кто помогает, откуда, сколько" },
    { icon: Video, text: "Помогаем снимать видеоотчёты — шаблоны, инструкции" },
  ];

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        navigate(createPageUrl("FundRegistrationThankYou"));
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <g opacity="0.15">
            <circle cx="20%" cy="30%" r="200" fill="url(#heroGradient)" />
            <circle cx="80%" cy="70%" r="150" fill="url(#heroGradient)" />
          </g>
        </svg>
      </div>

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 px-4 pt-6 pb-4"
      >
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-black/5 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#1F2937]" />
          </button>
        </div>
      </motion.div>

      {/* Hero section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center px-4 mb-12"
      >
        <h1
          className="text-4xl sm:text-5xl font-extrabold text-[#1F2937] mb-4"
          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
        >
          Ваша миссия заслуживает доверия
        </h1>
        <p
          className="text-lg text-[#6B7280] max-w-3xl mx-auto"
          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
        >
          Присоединяйтесь к платформе, где каждый фонд — проверен, а каждая помощь — видима
        </p>
      </motion.div>

      {/* Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative z-10 max-w-5xl mx-auto px-4 mb-12"
      >
        <h2
          className="text-2xl font-semibold text-[#1F2937] mb-6 text-center"
          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
        >
          Как это работает
        </h2>

        <div className="flex items-start justify-between gap-4">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex-1 flex flex-col items-center"
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-all ${
                    currentStep === step.id
                      ? "bg-gradient-to-br from-indigo-500 to-pink-500 shadow-lg"
                      : "bg-gray-200"
                  }`}
                >
                  <step.icon
                    className={`w-8 h-8 ${currentStep === step.id ? "text-white" : "text-gray-400"}`}
                    strokeWidth={1.5}
                  />
                </div>
                <p
                  className={`text-sm font-semibold mb-1 ${
                    currentStep === step.id ? "text-indigo-600" : "text-gray-400"
                  }`}
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  {step.label}
                </p>
                <p
                  className="text-xs text-[#9CA3AF] text-center"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                >
                  {step.description}
                </p>
              </motion.div>
              
              {index < steps.length - 1 && (
                <div className="flex-shrink-0 mt-8 w-16 border-t-2 border-dashed border-indigo-200" />
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 max-w-2xl mx-auto px-4 pb-12"
      >
        <div className="backdrop-blur-xl bg-white/50 border border-white/20 rounded-3xl p-8 shadow-xl">
          <h2
            className="text-2xl font-semibold text-[#1F2937] mb-6"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Расскажите о своём фонде
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Fund name */}
            <div>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                <Input
                  {...register("name", { required: true, minLength: 3 })}
                  placeholder="Название фонда"
                  className="h-14 pl-12 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                />
              </div>
              {errors.name && (
                <p className="text-sm text-red-500 mt-2">Минимум 3 символа</p>
              )}
            </div>

            {/* Description */}
            <div>
              <Textarea
                {...register("description", { maxLength: 120 })}
                placeholder="Краткое описание (до 120 символов)"
                className="min-h-[100px] backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base resize-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              />
              <p
                className="text-xs text-[#9CA3AF] italic mt-2"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                Например: Помогаем детям с РАС в регионах
              </p>
            </div>

            {/* INN/OGRN */}
            <div>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                <Input
                  {...register("inn", { required: true, pattern: /^\d{10,12}$/ })}
                  placeholder="ИНН / ОГРН"
                  className="h-14 pl-12 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                />
              </div>
              {errors.inn && (
                <p className="text-sm text-red-500 mt-2">Введите корректный ИНН (10 или 12 цифр)</p>
              )}
            </div>

            {/* Website */}
            <div>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                <Input
                  {...register("website")}
                  placeholder="Сайт / соцсети (опционально)"
                  className="h-14 pl-12 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
                <Input
                  {...register("email", {
                    required: true,
                    pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  })}
                  type="email"
                  placeholder="Email для связи"
                  className="h-14 pl-12 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-500 mt-2">Введите корректный email</p>
              )}
            </div>

            {/* Benefits */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3
                className="text-lg font-semibold text-[#1F2937] mb-4"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
              >
                Почему фонды выбирают нас
              </h3>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <benefit.icon className="w-5 h-5 text-indigo-600" />
                    <p
                      className="text-sm text-[#4B5563]"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                    >
                      {benefit.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Submit button */}
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div key="button" exit={{ opacity: 0, scale: 0.9 }}>
                  <Button
                    type="submit"
                    disabled={!isValid || isSubmitting}
                    className="w-full h-14 rounded-[18px] text-base font-semibold text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background: isValid && !isSubmitting ? 'linear-gradient(135deg, #4F46E5, #EC4899)' : '#E5E7EB',
                      color: isValid && !isSubmitting ? 'white' : '#9CA3AF',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                    }}
                  >
                    {isSubmitting ? "Отправка..." : "Подать заявку →"}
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
                  Заявка отправлена!
                </motion.div>
              )}
            </AnimatePresence>

            {/* Terms */}
            <p
              className="text-xs text-[#6B7280] text-center"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              Нажимая, вы соглашаетесь с{" "}
              <a href="#" className="text-indigo-600 hover:underline">
                Условиями верификации
              </a>{" "}
              и{" "}
              <a href="#" className="text-indigo-600 hover:underline">
                Политикой прозрачности
              </a>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
}