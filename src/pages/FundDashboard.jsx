import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Settings, Check, Plus, Edit, Upload, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FundDashboard() {
  const [activeTab, setActiveTab] = useState("campaigns");

  const fund = {
    name: "Счастливый день",
    avatar: "🌟",
    verified: true,
    videoProgress: { completed: 3, total: 5 },
  };

  const campaigns = [
    {
      id: 1,
      status: "active",
      title: "Винкристин для Алины",
      collected: 23400,
      goal: 35000,
      deadline: "30 ноября",
    },
    {
      id: 2,
      status: "completed",
      title: "Операция для Максима",
      collected: 85000,
      goal: 85000,
      deadline: "Завершён",
    },
  ];

  const videoTracker = [
    { name: "Алина", status: "completed" },
    { name: "Иван", status: "waiting" },
    { name: "Мария", status: "completed" },
    { name: "Егор", status: "completed" },
    { name: "Дима", status: "waiting" },
  ];

  const progressPercent = (fund.videoProgress.completed / fund.videoProgress.total) * 100;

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

      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-20 backdrop-blur-[20px] bg-white/40 border-b border-white/20"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.1), transparent)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            {/* Left: Avatar + Name */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-2xl shadow-lg"
                >
                  {fund.avatar}
                </motion.div>
                
                {/* Verified badge */}
                {fund.verified && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg"
                  >
                    <Check className="w-3 h-3 text-white" strokeWidth={2.5} />
                  </motion.div>
                )}
              </div>
              
              <div>
                <h2
                  className="text-base font-semibold text-[#1F2937]"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  {fund.name}
                </h2>
                <p
                  className="text-xs text-emerald-600 flex items-center gap-1"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                >
                  <Check className="w-3 h-3" />
                  Верифицирован
                </p>
              </div>
            </div>

            {/* Right: Icons */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
                <Bell className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
              </button>
              <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
                <Settings className="w-5 h-5 text-[#6B7280]" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="pb-3">
            <div className="flex items-center justify-between mb-2">
              <p
                className="text-xs text-[#9CA3AF]"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                {fund.videoProgress.completed} из {fund.videoProgress.total} сборов — с видеоотчётами
              </p>
            </div>
            <div className="relative h-0.5 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="bg-white/30 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 relative">
            {["campaigns", "reports", "recipients", "settings"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="relative py-3 px-4 transition-colors"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                <span
                  className={`font-medium text-sm ${
                    activeTab === tab ? "text-[#1F2937]" : "text-[#9CA3AF]"
                  }`}
                >
                  {tab === "campaigns" ? "Сборы" : tab === "reports" ? "Отчёты" : tab === "recipients" ? "Подопечные" : "Настройки"}
                </span>
                {activeTab === tab && (
                  <motion.div
                    layoutId="fundActiveTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-pink-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "campaigns" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Campaigns */}
              <div className="lg:col-span-2 space-y-4">
                {campaigns.map((campaign, index) => {
                  const progressPercent = (campaign.collected / campaign.goal) * 100;
                  
                  return (
                    <motion.div
                      key={campaign.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="backdrop-blur-xl bg-white/50 border border-white/20 rounded-3xl p-6 shadow-lg"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                campaign.status === "active"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-gray-100 text-gray-600"
                              }`}
                              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                            >
                              {campaign.status === "active" ? "Активен" : "Завершён"}
                            </span>
                          </div>
                          <h3
                            className="text-lg font-semibold text-[#1F2937]"
                            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                          >
                            {campaign.title}
                          </h3>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-[#1F2937]">
                            {campaign.collected.toLocaleString()} ₽ из {campaign.goal.toLocaleString()} ₽
                          </span>
                        </div>
                        <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: index * 0.1 }}
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
                          />
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-[#6B7280]">До {campaign.deadline}</p>
                        <div className="flex items-center gap-2">
                          {campaign.status === "active" ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                            >
                              <Edit className="w-4 h-4 mr-1" />
                              Редактировать
                            </Button>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                            >
                              <Upload className="w-4 h-4 mr-1" />
                              Добавить отчёт
                            </Button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Video tracker */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="backdrop-blur-xl bg-gradient-to-br from-indigo-50/50 to-pink-50/50 border border-white/30 rounded-3xl p-6 shadow-lg h-fit"
              >
                <h3
                  className="text-lg font-semibold text-[#1F2937] mb-4"
                  style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                >
                  Видеоотчёты
                </h3>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#6B7280]">Прогресс</span>
                    <span className="text-sm font-semibold text-indigo-600">
                      {fund.videoProgress.completed} / {fund.videoProgress.total}
                    </span>
                  </div>
                  <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
                    />
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  {videoTracker.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/30 transition-colors"
                    >
                      {item.status === "completed" ? (
                        <Check className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300 animate-pulse" />
                      )}
                      <span
                        className={`text-sm ${
                          item.status === "completed" ? "text-[#1F2937]" : "text-[#9CA3AF]"
                        }`}
                        style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                      >
                        {item.name}
                      </span>
                      <span className="ml-auto text-xs text-[#9CA3AF]">
                        {item.status === "completed" ? "записано" : "ожидает помощи"}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full border-indigo-300 text-indigo-600 hover:bg-indigo-50"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Снять новое видео
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}

        {["reports", "recipients", "settings"].includes(activeTab) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-lg text-gray-500">Этот раздел скоро появится</p>
          </motion.div>
        )}
      </div>

      {/* Sticky CTA */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, type: "spring" }}
        className="fixed bottom-0 left-0 right-0 z-30 backdrop-blur-[16px] bg-white/70 border-t border-black/5"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <p
            className="text-sm text-[#6B7280]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Хотите запустить новый сбор?
          </p>
          <Button
            className="h-12 px-6 rounded-[18px] text-base font-semibold text-white shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #4F46E5, #EC4899)',
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
            }}
          >
            <Plus className="w-5 h-5 mr-2" />
            Новый сбор
          </Button>
        </div>
      </motion.div>
    </div>
  );
}