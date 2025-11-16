import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, MessageCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import DonorHeader from "../components/donor/DonorHeader";
import DonorTabs from "../components/donor/DonorTabs";
import FundCard from "../components/donor/FundCard";
import RecipientCard from "../components/donor/RecipientCard";
import FundsSearch from "../components/donor/FundsSearch";

export default function DonorDashboard() {
  const [activeTab, setActiveTab] = useState("recipients");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ quick: [], advanced: {} });

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const { data: donor } = useQuery({
    queryKey: ['donor', user?.email],
    queryFn: async () => {
      const donors = await base44.entities.Donor.filter({ email: user.email });
      return donors[0];
    },
    enabled: !!user?.email,
  });

  const { data: donations = [] } = useQuery({
    queryKey: ['donations', donor?.email],
    queryFn: () => base44.entities.Donation.filter({ donor_email: donor.email }),
    enabled: !!donor?.email,
  });

  const recipients = [
    {
      id: 1,
      name: "Алина",
      age: 6,
      location: "Екатеринбург",
      stages: [
        { status: "completed", text: "Анализы оплачены" },
        { status: "pending", text: "Ждём поставку «Винкристина»" },
        { status: "waiting", text: "Видео «спасибо» — в процессе" },
      ],
    },
  ];

  const hasRecipients = donations.length > 0 || recipients.length > 0;

  const allFunds = [
    {
      id: 1,
      name: "Подари жизнь",
      description: "Помогаем детям с онкологией в 42 регионах России",
      tag: "Онкология",
      icon: "heart",
      progress: 67,
      category: "children",
      campaigns: [
        { id: "c1", title: "Сбор на препарат «Винкристин» для Алины", recipient: "6 лет, г. Екатеринбург", collected: 23400, goal: 35000 },
        { id: "c2", title: "Операция для Димы: трансплантация костного мозга", recipient: "9 лет, г. Москва", collected: 450000, goal: 1200000 },
        { id: "c3", title: "Реабилитация после химиотерапии для Кати", recipient: "5 лет, г. Санкт-Петербург", collected: 67000, goal: 150000 },
      ],
    },
    {
      id: 2,
      name: "Вера",
      description: "Паллиативная помощь детям с тяжёлыми заболеваниями",
      tag: "Дети",
      icon: "star",
      progress: 45,
      category: "children",
      campaigns: [
        { id: "c4", title: "Обезболивающие препараты для хосписа", recipient: "Детский хоспис, г. Москва", collected: 180000, goal: 400000 },
        { id: "c5", title: "Кислородный концентратор для Максима", recipient: "7 лет, г. Казань", collected: 45000, goal: 85000 },
      ],
    },
    {
      id: 3,
      name: "Старость в радость",
      description: "Адресная помощь одиноким пожилым людям в домах престарелых",
      tag: "Старшее поколение",
      icon: "circle",
      progress: 82,
      category: "elderly",
      campaigns: [
        { id: "c6", title: "Продуктовые наборы для 50 бабушек и дедушек", recipient: "Дом престарелых №3, г. Тверь", collected: 82000, goal: 100000 },
        { id: "c7", title: "Инвалидная коляска для Анны Ивановны", recipient: "84 года, г. Воронеж", collected: 28000, goal: 35000 },
        { id: "c8", title: "Ремонт душевых комнат в интернате", recipient: "Психоневрологический интернат, г. Смоленск", collected: 320000, goal: 500000 },
      ],
    },
    {
      id: 4,
      name: "РЭЙ",
      description: "Помощь бездомным животным: спасение, лечение, пристройство",
      tag: "Животные",
      icon: "wave",
      progress: 54,
      category: "animals",
      campaigns: [
        { id: "c9", title: "Операция на лапе для Рекса", recipient: "Собака, 3 года, г. Нижний Новгород", collected: 15000, goal: 25000 },
        { id: "c10", title: "Корм для приюта на зиму", recipient: "Приют «Надежда», г. Самара", collected: 120000, goal: 200000 },
      ],
    },
    {
      id: 5,
      name: "Красивые дети",
      description: "Помощь детям с челюстно-лицевыми патологиями",
      tag: "Дети",
      icon: "triangle",
      progress: 73,
      category: "children",
      campaigns: [
        { id: "c11", title: "Операция по исправлению «волчьей пасти» для Саши", recipient: "3 года, г. Новосибирск", collected: 220000, goal: 300000 },
        { id: "c12", title: "Логопедическая реабилитация после операции для Вики", recipient: "7 лет, г. Ростов-на-Дону", collected: 45000, goal: 80000 },
      ],
    },
    {
      id: 6,
      name: "Учитель для России",
      description: "Привлекаем талантливых учителей в школы небольших городов",
      tag: "Образование",
      icon: "square",
      progress: 38,
      category: "education",
      campaigns: [
        { id: "c13", title: "Оборудование для физической лаборатории", recipient: "Школа №7, г. Псков", collected: 80000, goal: 150000 },
        { id: "c14", title: "Стипендия для молодого учителя математики", recipient: "Дарья, 24 года, переезжает в г. Великие Луки", collected: 95000, goal: 250000 },
        { id: "c15", title: "Ремонт спортивного зала в сельской школе", recipient: "Школа с. Ольховка, Саратовская обл.", collected: 180000, goal: 600000 },
      ],
    },
  ];

  // Filter funds
  const filteredFunds = allFunds.filter((fund) => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        fund.name.toLowerCase().includes(query) ||
        fund.description.toLowerCase().includes(query) ||
        fund.tag.toLowerCase().includes(query);
      
      if (!matchesSearch) return false;
    }

    // Quick filters
    if (filters.quick.length > 0) {
      if (!filters.quick.includes(fund.category)) return false;
    }

    return true;
  });

  const handleDonate = (fund) => {
    console.log("Donate to:", fund);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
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

      <DonorHeader donor={donor} donationsCount={donations.length} hasRecipients={hasRecipients} />
      <DonorTabs activeTab={activeTab} onTabChange={setActiveTab} hasRecipients={hasRecipients} />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "funds" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Section header with search */}
            <div className="mb-4">
              <h2
                className="text-xl font-extrabold text-[#1F2937] mb-1"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
              >
                Проверенные фонды
              </h2>
              <p
                className="text-sm text-[#6B7280]"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                Каждый прошёл 7 этапов верификации
              </p>
            </div>

            {/* Search and filters */}
            <FundsSearch
              onSearch={setSearchQuery}
              onFilterChange={setFilters}
            />

            {/* Funds grid */}
            {filteredFunds.length > 0 ? (
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
                {filteredFunds.map((fund, index) => (
                  <motion.div
                    key={fund.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <FundCard fund={fund} onDonate={handleDonate} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16 backdrop-blur-xl bg-white/30 border border-white/20 rounded-3xl"
              >
                <div className="text-6xl mb-4">🕊️</div>
                <h3
                  className="text-xl font-bold text-[#1F2937] mb-2"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  Ничего не найдено
                </h3>
                <p
                  className="text-sm text-[#6B7280]"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                >
                  Попробуйте убрать фильтры — помощь важна в любой форме
                </p>
              </motion.div>
            )}

            {/* CTA */}
            {filteredFunds.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3 p-4 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl"
              >
                <Lightbulb className="w-5 h-5 text-[#9CA3AF] flex-shrink-0 mt-0.5" />
                <p
                  className="text-sm text-[#9CA3AF] italic"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                >
                  Хотите видеть только фонды с видеоотчётами? Настройте предпочтения в профиле
                </p>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === "recipients" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {recipients.length > 0 ? (
              <>
                <div className="mb-6">
                  <h2
                    className="text-xl font-extrabold text-[#1F2937] mb-1"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                  >
                    Ваши подопечные
                  </h2>
                  <p
                    className="text-sm text-[#6B7280]"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                  >
                    Следите за тем, как ваша помощь меняет жизни
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {recipients.map((recipient) => (
                    <RecipientCard
                      key={recipient.id}
                      recipient={recipient}
                      onTrack={() => console.log("Track", recipient.name)}
                    />
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-start gap-3 p-4 backdrop-blur-xl bg-white/30 border border-white/20 rounded-2xl"
                >
                  <MessageCircle className="w-5 h-5 text-[#9CA3AF] flex-shrink-0 mt-0.5" />
                  <p
                    className="text-sm text-[#9CA3AF] italic"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                  >
                    Когда Алина запишет видео — оно появится здесь. Обычно это происходит в течение недели после получения помощи
                  </p>
                </motion.div>
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-gray-500">У вас пока нет подопечных</p>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === "donations" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-lg text-gray-500">История пожертвований появится здесь</p>
          </motion.div>
        )}

        {activeTab === "thanks" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-lg text-gray-500">Благодарности появятся здесь</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}