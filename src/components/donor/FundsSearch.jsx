import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function FundsSearch({ onSearch, onFilterChange }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState([]);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  const [advancedFilters, setAdvancedFilters] = useState({
    region: "all",
    helpType: [],
    videoOnly: false,
    urgent: "any",
  });

  const quickFilters = [
    { id: "children", label: "Дети" },
    { id: "elderly", label: "Старшее поколение" },
    { id: "animals", label: "Животные" },
    { id: "medicine", label: "Медицина" },
    { id: "education", label: "Образование" },
    { id: "crisis", label: "Кризисные ситуации" },
  ];

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    onSearch(value);
  };

  const handleQuickFilterToggle = (filterId) => {
    const newFilters = activeFilters.includes(filterId)
      ? activeFilters.filter((f) => f !== filterId)
      : [...activeFilters, filterId];
    
    setActiveFilters(newFilters);
    onFilterChange({ quick: newFilters, advanced: advancedFilters });
  };

  const handleApplyAdvanced = () => {
    onFilterChange({ quick: activeFilters, advanced: advancedFilters });
    setShowAdvancedFilters(false);
  };

  const handleResetAdvanced = () => {
    const reset = {
      region: "all",
      helpType: [],
      videoOnly: false,
      urgent: "any",
    };
    setAdvancedFilters(reset);
    onFilterChange({ quick: activeFilters, advanced: reset });
  };

  return (
    <>
      {/* Search bar (collapsible) */}
      <motion.div
        initial={false}
        animate={{ height: isSearchOpen ? "auto" : 0 }}
        className="overflow-hidden"
      >
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
            <Input
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder='Например: "дети", "Москва", "лечение"'
              className="h-[52px] pl-12 pr-12 backdrop-blur-xl bg-white/40 border border-white/20 rounded-[14px] text-base focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            />
            {searchQuery && (
              <button
                onClick={() => handleSearchChange("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-[#9CA3AF]" />
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Quick filters */}
      <div className="px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h3
            className="text-sm font-semibold text-[#1F2937]"
            style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
          >
            Темы
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <Search className="w-5 h-5 text-[#6B7280]" />
            </button>
            <button
              onClick={() => setShowAdvancedFilters(true)}
              className="flex items-center gap-1 px-3 py-1.5 text-sm text-[#6B7280] hover:text-[#1F2937] hover:bg-black/5 rounded-full transition-colors"
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Ещё
            </button>
          </div>
        </div>

        {/* Horizontal scroll chips */}
        <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide">
          {quickFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleQuickFilterToggle(filter.id)}
              className={`flex-shrink-0 snap-start px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilters.includes(filter.id)
                  ? "bg-indigo-100 text-indigo-700 border-2 border-indigo-500"
                  : "bg-white/30 text-gray-700 border border-white/20 hover:border-indigo-300"
              }`}
              style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced filters modal */}
      <AnimatePresence>
        {showAdvancedFilters && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAdvancedFilters(false)}
              className="fixed inset-0 bg-black/30 z-40"
            />

            {/* Modal */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl max-h-[80vh] overflow-y-auto"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2
                    className="text-xl font-bold text-[#1F2937]"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                  >
                    Фильтры
                  </h2>
                  <button
                    onClick={() => setShowAdvancedFilters(false)}
                    className="p-2 hover:bg-black/5 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-[#6B7280]" />
                  </button>
                </div>

                {/* Region */}
                <div className="mb-6">
                  <h3
                    className="text-sm font-semibold text-[#1F2937] mb-3"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                  >
                    Регион
                  </h3>
                  <div className="space-y-2">
                    {["all", "moscow", "spb", "siberia", "fareast"].map((region) => (
                      <label key={region} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          checked={advancedFilters.region === region}
                          onChange={() => setAdvancedFilters({ ...advancedFilters, region })}
                          className="w-4 h-4 text-indigo-600"
                        />
                        <span className="text-sm text-[#4B5563]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}>
                          {region === "all" ? "Все" : region === "moscow" ? "Москва" : region === "spb" ? "СПб" : region === "siberia" ? "Сибирь" : "Дальний Восток"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Help type */}
                <div className="mb-6">
                  <h3
                    className="text-sm font-semibold text-[#1F2937] mb-3"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                  >
                    Тип помощи
                  </h3>
                  <div className="space-y-2">
                    {["money", "items", "time"].map((type) => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={advancedFilters.helpType.includes(type)}
                          onChange={(e) => {
                            const newTypes = e.target.checked
                              ? [...advancedFilters.helpType, type]
                              : advancedFilters.helpType.filter((t) => t !== type);
                            setAdvancedFilters({ ...advancedFilters, helpType: newTypes });
                          }}
                          className="w-4 h-4 text-indigo-600 rounded"
                        />
                        <span className="text-sm text-[#4B5563]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}>
                          {type === "money" ? "Деньги" : type === "items" ? "Вещи" : "Время"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Video reports */}
                <div className="mb-6">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={advancedFilters.videoOnly}
                      onChange={(e) => setAdvancedFilters({ ...advancedFilters, videoOnly: e.target.checked })}
                      className="w-4 h-4 text-indigo-600 rounded"
                    />
                    <span className="text-sm font-semibold text-[#1F2937]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}>
                      Только с видеоотчётами
                    </span>
                  </label>
                </div>

                {/* Urgency */}
                <div className="mb-8">
                  <h3
                    className="text-sm font-semibold text-[#1F2937] mb-3"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif' }}
                  >
                    Срочность
                  </h3>
                  <div className="space-y-2">
                    {["any", "urgent"].map((urgency) => (
                      <label key={urgency} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          checked={advancedFilters.urgent === urgency}
                          onChange={() => setAdvancedFilters({ ...advancedFilters, urgent: urgency })}
                          className="w-4 h-4 text-indigo-600"
                        />
                        <span className="text-sm text-[#4B5563]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}>
                          {urgency === "any" ? "Любая" : "Срочно (менее 7 дней)"}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-4">
                  <Button
                    variant="ghost"
                    onClick={handleResetAdvanced}
                    className="text-[#6B7280] hover:text-[#1F2937]"
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif' }}
                  >
                    Сбросить
                  </Button>
                  <Button
                    onClick={handleApplyAdvanced}
                    className="flex-1 h-12 rounded-[18px] text-base font-semibold text-white"
                    style={{
                      background: 'linear-gradient(135deg, #4F46E5, #EC4899)',
                      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif',
                    }}
                  >
                    Применить
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}