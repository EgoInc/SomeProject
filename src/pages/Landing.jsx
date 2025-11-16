import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { createPageUrl } from "@/utils";

export default function Landing() {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const cards = [
    {
      title: "Я фонд",
      description: "Пройдите верификацию и рассказывайте, кому вы помогли",
      icon: Building2,
      gradient: "from-indigo-500/10 to-purple-500/5",
      iconColor: "text-indigo-600",
      route: createPageUrl("FundRegistration"),
    },
    {
      title: "Я хочу помочь",
      description: "Выбирайте фонды, жертвуйте — и получайте благодарности от тех, кому помогли",
      icon: Heart,
      gradient: "from-pink-500/10 to-rose-500/5",
      iconColor: "text-pink-600",
      route: createPageUrl("DonorRegistration"),
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {/* Subtle grid texture */}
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

      {/* Animated gradient blobs with parallax */}
      <motion.div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.08]"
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
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-[0.08]"
        style={{
          background: "radial-gradient(circle, rgba(236,72,153,0.8) 0%, transparent 70%)",
        }}
        animate={{
          x: mousePosition.x * -0.3,
          y: mousePosition.y * -0.3,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-2xl mx-auto text-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              <span className="text-[#1E1B4B]">Добр</span>
              <span 
                className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent"
              >
                о
              </span>
              <span className="text-[#1E1B4B]">сфера</span>
            </h1>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] mb-2 leading-tight"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Помогайте — и видьте,<br />как меняются жизни
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-[#6B7280] mb-12"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
          >
            Выберите, как вы участвуете в добре
          </motion.p>

          {/* Interactive cards */}
          <div className="space-y-4 max-w-lg mx-auto">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(card.route)}
                className="group relative cursor-pointer"
              >
                {/* Glassmorphism card */}
                <div className="relative overflow-hidden rounded-[20px] p-8 backdrop-blur-xl bg-white/30 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:shadow-[0_12px_48px_rgba(0,0,0,0.08)]">
                  {/* Inner gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-100`} />
                  
                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className={`mb-4 ${card.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                      <card.icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    
                    <h3 
                      className="text-xl sm:text-2xl font-semibold text-[#1F2937] mb-2"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                    >
                      {card.title}
                    </h3>
                    
                    <p 
                      className="text-sm sm:text-base text-[#6B7280] leading-relaxed"
                      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Hover shine effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 sm:mt-16"
          >
            <p 
              className="text-xs sm:text-sm text-[#9CA3AF]"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              © 2025 Добросфера. Все фонды проходят строгую проверку.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}