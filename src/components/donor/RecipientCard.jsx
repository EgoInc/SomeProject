import React from "react";
import { motion } from "framer-motion";
import { Eye, Check, Clock, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RecipientCard({ recipient, onTrack }) {
  const statusIcons = {
    completed: Check,
    pending: Loader,
    waiting: Clock,
  };

  const statusColors = {
    completed: "text-emerald-600",
    pending: "text-amber-500",
    waiting: "text-gray-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="backdrop-blur-xl bg-gradient-to-br from-rose-50/40 to-indigo-50/20 border border-white/25 rounded-3xl p-6 shadow-[0_8px_24px_rgba(236,72,153,0.08)] hover:shadow-[0_12px_32px_rgba(236,72,153,0.12)] transition-all"
    >
      {/* Top section */}
      <div className="flex items-start gap-4 mb-6">
        {/* Avatar */}
        <div className="relative">
          <svg width="64" height="64" viewBox="0 0 64 64">
            <defs>
              <linearGradient id="avatarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
            </defs>
            {/* Girl silhouette */}
            <ellipse cx="32" cy="22" rx="14" ry="16" fill="url(#avatarGradient)" opacity="0.6" />
            <rect x="22" y="36" width="20" height="26" rx="10" fill="url(#avatarGradient)" opacity="0.6" />
            {/* Balloon */}
            <motion.g
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="48" cy="14" rx="8" ry="10" fill="url(#avatarGradient)" opacity="0.8" />
              <line x1="48" y1="24" x2="40" y2="36" stroke="url(#avatarGradient)" strokeWidth="1.5" opacity="0.6" />
            </motion.g>
          </svg>
        </div>

        {/* Info */}
        <div className="flex-1">
          <h3
            className="text-xl font-extrabold text-[#1F2937] mb-1"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            {recipient.name} • {recipient.age} {recipient.age === 1 ? "год" : recipient.age < 5 ? "года" : "лет"}
          </h3>
          <p
            className="text-sm text-[#6B7280]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            {recipient.location}
          </p>
        </div>
      </div>

      {/* Progress stages */}
      <div className="space-y-3 mb-6">
        {recipient.stages.map((stage, index) => {
          const Icon = statusIcons[stage.status];
          const colorClass = statusColors[stage.status];

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className={`mt-0.5 ${colorClass}`}>
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <p
                className={`text-sm ${stage.status === "pending" ? "font-semibold text-[#1F2937]" : "text-[#6B7280]"}`}
                style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
              >
                {stage.text}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* CTA */}
      <Button
        onClick={onTrack}
        variant="ghost"
        className="w-full text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 font-medium transition-colors flex items-center justify-center gap-2"
        style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
      >
        <Eye className="w-4 h-4" />
        Следить за {recipient.name}
      </Button>
    </motion.div>
  );
}