import React from "react";
import { motion } from "framer-motion";
import { Heart, History, Users, Gift } from "lucide-react";

export default function DonorTabs({ activeTab, onTabChange, hasRecipients = false }) {
  const tabs = [
    { id: "funds", name: "Фонды", icon: Heart },
    { id: "donations", name: "Мои помощи", icon: History },
    { id: "recipients", name: "Подопечные", icon: Users, badge: hasRecipients },
    { id: "thanks", name: "Благодарности", icon: Gift },
  ];

  return (
    <div className="bg-white/30 backdrop-blur-sm border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-6 relative">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative py-3 px-4 flex items-center gap-2 transition-colors"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              <div className="relative">
                <tab.icon className="w-5 h-5" strokeWidth={1.5} />
                {tab.badge && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-gradient-to-br from-pink-400 to-rose-400"
                  />
                )}
              </div>
              <span
                className={`font-medium text-sm ${
                  activeTab === tab.id ? "text-[#1F2937]" : "text-[#9CA3AF]"
                }`}
              >
                {tab.name}
              </span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 to-pink-500"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}