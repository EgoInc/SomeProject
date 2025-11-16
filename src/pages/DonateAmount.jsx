import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createPageUrl } from "@/utils";

export default function DonateAmount() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fundId = parseInt(searchParams.get("fundId"));
  const campaignId = searchParams.get("campaignId");

  const [selectedOption, setSelectedOption] = useState(null);
  const [customAmount, setCustomAmount] = useState("");

  const campaignsData = {
    c1: {
      name: "Алина",
      recipient: "Алине",
      title: "Алина ждёт «Винкристин»",
      description: "Без него — перерыв в лечении",
      options: [
        { id: 1, amount: 500, icon: "💊", title: "1 упаковка витаминов", description: "Поддержит иммунитет" },
        { id: 2, amount: 2500, icon: "🩺", title: "Анализы перед курсом", description: "Чтобы лечение началось вовремя" },
        { id: 3, amount: 10000, icon: "💉", title: "Полный курс «Винкристина»", description: "Даст шанс на ремиссию" },
      ],
    },
    c2: {
      name: "Дима",
      recipient: "Диме",
      title: "Диме нужна трансплантация",
      description: "Операция спасёт ему жизнь",
      options: [
        { id: 1, amount: 5000, icon: "🩸", title: "Анализы для донора", description: "Поиск совместимого донора" },
        { id: 2, amount: 50000, icon: "🏥", title: "Предоперационная подготовка", description: "Химиотерапия и обследование" },
        { id: 3, amount: 200000, icon: "💉", title: "Операция", description: "Трансплантация костного мозга" },
      ],
    },
    c3: {
      name: "Катя",
      recipient: "Кате",
      title: "Катя восстанавливается после химиотерапии",
      description: "Реабилитация поможет вернуться к нормальной жизни",
      options: [
        { id: 1, amount: 3000, icon: "🏃", title: "1 день в центре реабилитации", description: "Физиотерапия и ЛФК" },
        { id: 2, amount: 15000, icon: "💊", title: "Курс иммунотерапии", description: "Восстановление иммунитета" },
        { id: 3, amount: 50000, icon: "🏥", title: "Полный курс реабилитации", description: "30 дней в центре" },
      ],
    },
    c4: {
      name: "детей хосписа",
      recipient: "детям хосписа",
      title: "Обезболивающие для хосписа",
      description: "Дети не должны страдать от боли",
      options: [
        { id: 1, amount: 2000, icon: "💊", title: "Препараты на 1 день", description: "Для всех пациентов" },
        { id: 2, amount: 20000, icon: "💉", title: "Обезболивающие на месяц", description: "Для 10 детей" },
        { id: 3, amount: 100000, icon: "🏥", title: "Квартальный запас", description: "Для всего хосписа" },
      ],
    },
    c5: {
      name: "Максима",
      recipient: "Максиму",
      title: "Максиму нужен кислород",
      description: "Концентратор необходим для дыхания",
      options: [
        { id: 1, amount: 5000, icon: "🫁", title: "Аренда на месяц", description: "Временное решение" },
        { id: 2, amount: 25000, icon: "⚙️", title: "Половина стоимости", description: "Помогите собрать" },
        { id: 3, amount: 85000, icon: "💨", title: "Полная стоимость", description: "Максим получит свой аппарат" },
      ],
    },
  };

  const campaign = campaignsData[campaignId] || campaignsData.c1;
  const donationOptions = campaign.options;

  const getAmountForCalculation = () => {
    if (customAmount) return parseInt(customAmount) || 0;
    if (selectedOption) return selectedOption.amount;
    return 0;
  };

  const getDynamicMessage = () => {
    const amount = getAmountForCalculation();
    if (amount === 0) return "";
    if (amount < 500) return `Ваши ${amount.toLocaleString()} ₽ — важный вклад в помощь ${campaign.name}`;
    
    const options = donationOptions;
    if (amount < options[1].amount) return `Ваши ${amount.toLocaleString()} ₽ покроют ${options[0].title.toLowerCase()}`;
    if (amount < options[2].amount) return `Ваши ${amount.toLocaleString()} ₽ покроют ${options[1].title.toLowerCase()}`;
    return `Ваши ${amount.toLocaleString()} ₽ покроют ${options[2].title.toLowerCase()}`;
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setCustomAmount(value);
    setSelectedOption(null);
  };

  const handleDonate = () => {
    const amount = getAmountForCalculation();
    navigate(createPageUrl("DonationConfirmation") + `?amount=${amount}&recipient=${campaign.recipient}`);
  };

  const isValid = getAmountForCalculation() >= 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* Background effects */}
      <div 
        className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, .05) 25%, rgba(0, 0, 0, .05) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, .05) 75%, rgba(0, 0, 0, .05) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 px-4 pt-6 pb-4"
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#1F2937]" />
            </button>
            <h1
              className="text-lg font-semibold text-[#1F2937]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
            >
              Помощь {campaign.name}
            </h1>
          </div>
          <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <Info className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col px-4 pb-32 overflow-y-auto">
        <div className="max-w-2xl mx-auto w-full">
          {/* Hero illustration */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-center mb-8"
          >
            <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto mb-4">
              <defs>
                <linearGradient id="illustrationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              {/* Girl silhouette */}
              <ellipse cx="100" cy="60" rx="25" ry="28" fill="url(#illustrationGradient)" opacity="0.3" />
              <rect x="85" y="85" width="30" height="50" rx="15" fill="url(#illustrationGradient)" opacity="0.3" />
              {/* Balloon */}
              <motion.g
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <ellipse cx="140" cy="40" rx="20" ry="25" fill="url(#illustrationGradient)" opacity="0.5" />
                <line x1="140" y1="65" x2="110" y2="85" stroke="url(#illustrationGradient)" strokeWidth="2" opacity="0.3" />
              </motion.g>
            </svg>
            
            <h2
              className="text-2xl font-extrabold text-[#1F2937] mb-2"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
            >
              {campaign.title}
            </h2>
            <p
              className="text-base text-[#6B7280]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              {campaign.description}
            </p>
          </motion.div>

          {/* Donation options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <h3
              className="text-lg font-semibold text-[#1F2937] mb-4"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
            >
              Выберите, как помочь
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {donationOptions.map((option, index) => (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  onClick={() => handleOptionSelect(option)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative p-5 backdrop-blur-[8px] bg-white/30 rounded-2xl transition-all ${
                    selectedOption?.id === option.id
                      ? "border-2 border-indigo-500 shadow-[0_0_0_4px_rgba(79,70,229,0.1)]"
                      : "border border-white/20 hover:border-indigo-300"
                  }`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-3">{option.icon}</div>
                    <div
                      className="text-2xl font-bold text-[#1F2937] mb-2"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                    >
                      ₽ {option.amount.toLocaleString()}
                    </div>
                    <div
                      className="text-sm font-medium text-[#1F2937] mb-1"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                    >
                      {option.title}
                    </div>
                    <div
                      className="text-xs text-[#6B7280]"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                    >
                      {option.description}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Custom amount */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-6"
          >
            <label
              className="block text-sm text-[#6B7280] mb-3"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              Или введите свою сумму
            </label>
            <div className="relative backdrop-blur-xl bg-white/40 border border-white/20 rounded-2xl p-4">
              <div className="flex items-center">
                <span
                  className="text-4xl font-extrabold text-[#9CA3AF] mr-2"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  ₽
                </span>
                <Input
                  type="text"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  placeholder="0"
                  className="flex-1 text-4xl font-extrabold text-[#1F2937] bg-transparent border-none focus:ring-0 text-right p-0"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                />
              </div>
              <p
                className="text-xs text-[#9CA3AF] text-right mt-2"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                Минимум 100 ₽
              </p>
            </div>
          </motion.div>

          {/* Dynamic message */}
          {isValid && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 backdrop-blur-xl bg-indigo-50/50 border border-indigo-100 rounded-2xl"
            >
              <p
                className="text-sm text-indigo-900 text-center"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                💡 {getDynamicMessage()}
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Sticky CTA */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.8, type: "spring" }}
        className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-[16px] bg-white/70 border-t border-black/5"
      >
        <div className="max-w-2xl mx-auto px-4 py-4">
          <Button
            disabled={!isValid}
            onClick={handleDonate}
            className="w-full h-14 rounded-[18px] text-base font-semibold text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
            style={{
              background: isValid ? 'linear-gradient(135deg, #4F46E5, #EC4899)' : '#E5E7EB',
              color: isValid ? 'white' : '#9CA3AF',
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
            }}
          >
            Подарить {campaign.name} шанс
            {isValid && (
              <motion.span
                className="ml-2"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                🎁
              </motion.span>
            )}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}