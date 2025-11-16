import React from "react";
import { motion } from "framer-motion";
import { Bell, Settings, Users } from "lucide-react";

export default function DonorHeader({ donor, donationsCount = 0, hasRecipients = false }) {
  const firstLetter = donor?.name?.charAt(0).toUpperCase() || "Д";
  const progressPercent = Math.min(donationsCount * 34, 100);

  const getStatus = () => {
    if (donationsCount === 0) return "Начинающий ангел";
    if (donationsCount < 3) return "Ангел с подопечными";
    return "Герой добра";
  };

  return (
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
                className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
              >
                {firstLetter}
              </motion.div>
              
              {/* Recipients indicator */}
              {hasRecipients && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center shadow-lg"
                >
                  <Users className="w-3 h-3 text-white" strokeWidth={2.5} />
                </motion.div>
              )}
            </div>
            
            <div>
              <h2
                className="text-base font-semibold text-[#1F2937]"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
              >
                Привет, {donor?.name || "Друг"}
              </h2>
              <p
                className="text-xs text-[#6B7280]"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                {getStatus()}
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
              Вы помогли {donationsCount} {donationsCount === 1 ? "человеку" : "людям"}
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
  );
}