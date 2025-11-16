import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";

export default function FundCard({ fund, onDonate }) {
  const navigate = useNavigate();

  const IconComponent = () => {
    const shapes = {
      circle: (
        <circle cx="24" cy="24" r="16" fill="url(#gradient)" />
      ),
      square: (
        <rect x="8" y="8" width="32" height="32" rx="4" fill="url(#gradient)" />
      ),
      triangle: (
        <path d="M24 8 L40 40 L8 40 Z" fill="url(#gradient)" />
      ),
      heart: (
        <path d="M24 38 L10 24 Q8 20 10 16 Q14 12 18 12 Q22 12 24 16 Q26 12 30 12 Q34 12 38 16 Q40 20 38 24 Z" fill="url(#gradient)" />
      ),
      wave: (
        <path d="M8 24 Q16 16 24 24 T40 24" stroke="url(#gradient)" strokeWidth="4" fill="none" />
      ),
      star: (
        <path d="M24 8 L28 20 L40 20 L30 28 L34 40 L24 32 L14 40 L18 28 L8 20 L20 20 Z" fill="url(#gradient)" />
      ),
    };

    return (
      <svg width="48" height="48" viewBox="0 0 48 48">
        <defs>
          <linearGradient id={`gradient-${fund.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <g id="gradient">{shapes[fund.icon] || shapes.circle}</g>
      </svg>
    );
  };

  const handleClick = () => {
    navigate(createPageUrl("FundDetail") + `?id=${fund.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative cursor-pointer"
      onClick={handleClick}
    >
      <div className="relative backdrop-blur-[10px] bg-white/30 border border-white/20 rounded-[18px] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-all duration-300">
        {/* Inner gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-pink-500/5 rounded-[18px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative z-10">
          {/* Top: Icon + Tag */}
          <div className="flex items-start justify-between mb-4">
            <IconComponent />
            <span
              className="px-2.5 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-xl"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              {fund.tag}
            </span>
          </div>

          {/* Center: Title + Description */}
          <h3
            className="text-base font-semibold text-[#1F2937] mb-2"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            {fund.name}
          </h3>
          <p
            className="text-sm text-[#6B7280] mb-4 line-clamp-2"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            {fund.description}
          </p>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span
                className="text-xs font-medium text-[#1F2937]"
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                Собрано {fund.progress}%
              </span>
            </div>
            <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${fund.progress}%` }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full"
              />
            </div>
          </div>

          {/* Button */}
          <Button
            onClick={(e) => {
              e.stopPropagation();
              handleClick();
            }}
            variant="ghost"
            className="w-full text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 font-medium transition-colors"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Помочь
          </Button>
        </div>
      </div>
    </motion.div>
  );
}