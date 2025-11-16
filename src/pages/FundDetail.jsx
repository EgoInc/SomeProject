import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronDown, ChevronUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";

export default function FundDetail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const fundId = parseInt(searchParams.get("id"));
  
  const [scrollY, setScrollY] = useState(0);
  const [isVerificationOpen, setIsVerificationOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isScrolled = scrollY > 100;

  const fundsData = {
    1: {
      name: "Подари жизнь",
      category: "Онкология • Дети",
      campaigns: [
        {
          id: "c1",
          title: "Сбор на препарат «Винкристин» для Алины",
          recipient: "6 лет, г. Екатеринбург",
          collected: 23400,
          goal: 35000,
        },
        {
          id: "c2",
          title: "Операция для Димы: трансплантация костного мозга",
          recipient: "9 лет, г. Москва",
          collected: 450000,
          goal: 1200000,
        },
        {
          id: "c3",
          title: "Реабилитация после химиотерапии для Кати",
          recipient: "5 лет, г. Санкт-Петербург",
          collected: 67000,
          goal: 150000,
        },
      ],
    },
    2: {
      name: "Вера",
      category: "Паллиативная помощь • Дети",
      campaigns: [
        {
          id: "c4",
          title: "Обезболивающие препараты для хосписа",
          recipient: "Детский хоспис, г. Москва",
          collected: 180000,
          goal: 400000,
        },
        {
          id: "c5",
          title: "Кислородный концентратор для Максима",
          recipient: "7 лет, г. Казань",
          collected: 45000,
          goal: 85000,
        },
      ],
    },
    3: {
      name: "Старость в радость",
      category: "Старшее поколение",
      campaigns: [
        {
          id: "c6",
          title: "Продуктовые наборы для 50 бабушек и дедушек",
          recipient: "Дом престарелых №3, г. Тверь",
          collected: 82000,
          goal: 100000,
        },
        {
          id: "c7",
          title: "Инвалидная коляска для Анны Ивановны",
          recipient: "84 года, г. Воронеж",
          collected: 28000,
          goal: 35000,
        },
        {
          id: "c8",
          title: "Ремонт душевых комнат в интернате",
          recipient: "Психоневрологический интернат, г. Смоленск",
          collected: 320000,
          goal: 500000,
        },
      ],
    },
    4: {
      name: "РЭЙ",
      category: "Животные",
      campaigns: [
        {
          id: "c9",
          title: "Операция на лапе для Рекса",
          recipient: "Собака, 3 года, г. Нижний Новгород",
          collected: 15000,
          goal: 25000,
        },
        {
          id: "c10",
          title: "Корм для приюта на зиму",
          recipient: "Приют «Надежда», г. Самара",
          collected: 120000,
          goal: 200000,
        },
      ],
    },
    5: {
      name: "Красивые дети",
      category: "Челюстно-лицевые патологии • Дети",
      campaigns: [
        {
          id: "c11",
          title: "Операция по исправлению «волчьей пасти» для Саши",
          recipient: "3 года, г. Новосибирск",
          collected: 220000,
          goal: 300000,
        },
        {
          id: "c12",
          title: "Логопедическая реабилитация после операции для Вики",
          recipient: "7 лет, г. Ростов-на-Дону",
          collected: 45000,
          goal: 80000,
        },
      ],
    },
    6: {
      name: "Учитель для России",
      category: "Образование",
      campaigns: [
        {
          id: "c13",
          title: "Оборудование для физической лаборатории",
          recipient: "Школа №7, г. Псков",
          collected: 80000,
          goal: 150000,
        },
        {
          id: "c14",
          title: "Стипендия для молодого учителя математики",
          recipient: "Дарья, 24 года, переезжает в г. Великие Луки",
          collected: 95000,
          goal: 250000,
        },
        {
          id: "c15",
          title: "Ремонт спортивного зала в сельской школе",
          recipient: "Школа с. Ольховка, Саратовская обл.",
          collected: 180000,
          goal: 600000,
        },
      ],
    },
  };

  const fund = fundsData[fundId] || fundsData[1];

  const verificationSteps = [
    "Реестр НКО Минюста — подтверждено",
    "Финансовая отчётность за 2024 — загружена",
    "3 независимых отзыва от партнёров",
    "Личное интервью с руководителем",
    "Проверка на мошенничество — пройдено",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero section */}
      <motion.div
        className="sticky top-0 z-20 transition-all duration-300"
        animate={{
          height: isScrolled ? "80px" : "320px",
        }}
      >
        <div className="relative h-full overflow-hidden">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-pink-50 to-purple-50"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'400\' height=\'400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3ClinearGradient id=\'grad\' x1=\'0%25\' y1=\'0%25\' x2=\'100%25\' y2=\'100%25\'%3E%3Cstop offset=\'0%25\' style=\'stop-color:%234F46E5;stop-opacity:0.1\' /%3E%3Cstop offset=\'100%25\' style=\'stop-color:%23EC4899;stop-opacity:0.1\' /%3E%3C/linearGradient%3E%3C/defs%3E%3Cellipse cx=\'200\' cy=\'200\' rx=\'150\' ry=\'150\' fill=\'url(%23grad)\' /%3E%3Cpath d=\'M150 200 Q140 180 150 160 Q160 140 180 140 Q200 140 210 160 L220 180 L230 160 Q240 140 260 140 Q280 140 290 160 Q300 180 290 200 L220 260 Z\' fill=\'%23EC4899\' opacity=\'0.2\'/%3E%3C/svg%3E")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(40px)',
            }}
          />
          
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(255,255,255,0.9) 70%)',
            }}
          />

          {/* Content */}
          <div className="relative h-full flex flex-col justify-between px-4 sm:px-6 lg:px-8">
            {/* Back button */}
            <div className="pt-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-black/5 rounded-full transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-[#1F2937]" />
              </button>
            </div>

            {/* Fund info */}
            <motion.div
              className="pb-6 max-w-4xl mx-auto w-full text-center"
              animate={{
                scale: isScrolled ? 0.8 : 1,
                opacity: isScrolled ? 0.9 : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Icon */}
              <motion.div
                className="mb-3 flex justify-center"
                animate={{ scale: isScrolled ? 0 : 1, opacity: isScrolled ? 0 : 1 }}
              >
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <defs>
                    <linearGradient id="fundGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4F46E5" />
                      <stop offset="100%" stopColor="#EC4899" />
                    </linearGradient>
                  </defs>
                  <path d="M20 8 L32 32 L8 32 Z" fill="url(#fundGradient)" />
                </svg>
              </motion.div>

              {/* Name */}
              <motion.h1
                className="font-extrabold text-[#1F2937] mb-2"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                animate={{
                  fontSize: isScrolled ? "20px" : "28px",
                }}
              >
                {fund.name}
              </motion.h1>

              {/* Category */}
              <motion.p
                className="text-[#6B7280] mb-3"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                animate={{
                  fontSize: isScrolled ? "12px" : "14px",
                  opacity: isScrolled ? 0.8 : 1,
                }}
              >
                {fund.category}
              </motion.p>

              {/* Verified badge */}
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500 text-white rounded-xl text-sm font-bold shadow-lg">
                  <Check className="w-4 h-4" />
                  Верифицирован
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {/* Campaigns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 space-y-4"
        >
          <h2
            className="text-lg font-bold text-[#1F2937] mb-4"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Активные сборы
          </h2>

          {fund.campaigns.map((campaign, index) => {
            const progressPercent = (campaign.collected / campaign.goal) * 100;
            const remaining = campaign.goal - campaign.collected;

            return (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="backdrop-blur-xl bg-white/50 border border-white/20 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => navigate(createPageUrl("DonateAmount") + `?fundId=${fundId}&campaignId=${campaign.id}`)}
              >
                <h3
                  className="text-xl font-semibold text-[#1F2937] mb-2"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  {campaign.title}
                </h3>
                <p
                  className="text-base text-[#6B7280] mb-4"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                >
                  {campaign.recipient}
                </p>

                {/* Progress bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#1F2937] font-medium">
                      Собрано {campaign.collected.toLocaleString()} ₽ из {campaign.goal.toLocaleString()} ₽
                    </span>
                  </div>
                  <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-base font-bold text-red-500">
                    Осталось {remaining.toLocaleString()} ₽
                  </span>
                  <Button
                    variant="ghost"
                    className="text-indigo-600 hover:text-indigo-700 font-medium"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(createPageUrl("DonateAmount") + `?fundId=${fundId}&campaignId=${campaign.id}`);
                    }}
                  >
                    Помочь →
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Verification accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="backdrop-blur-xl bg-white/50 border border-white/20 rounded-3xl p-6 shadow-lg">
            <button
              onClick={() => setIsVerificationOpen(!isVerificationOpen)}
              className="w-full flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">🔍</div>
                <h3
                  className="text-lg font-semibold text-[#1F2937]"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  Как проходила верификация
                </h3>
              </div>
              <motion.div
                animate={{ rotate: isVerificationOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isVerificationOpen ? (
                  <ChevronUp className="w-5 h-5 text-[#6B7280]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#6B7280]" />
                )}
              </motion.div>
            </button>

            <AnimatePresence>
              {isVerificationOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-3">
                    {verificationSteps.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 4 }}
                        className="flex items-start gap-3 cursor-pointer"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        </motion.div>
                        <p
                          className="text-sm text-[#1F2937]"
                          style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                        >
                          {step}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}