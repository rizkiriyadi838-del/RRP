import React, { useState } from "react";
import { Sparkles, Menu, X, Landmark, Compass, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeTab: "shop" | "about";
  setActiveTab: (tab: "shop" | "about") => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "shop", label: "Koleksi Busana", icon: null },
    { id: "about", label: "Tentang RRP", icon: null },
  ] as const;

  return (
    <header id="nara_header" className="sticky top-0 z-40 bg-neutral-50/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Brand Name */}
          <div className="flex-1 lg:flex-none">
            <button
              onClick={() => setActiveTab("shop")}
              className="flex items-center gap-2 group text-left cursor-pointer"
            >
              <div className="h-16 w-auto max-w-[120px] flex items-center justify-center group-hover:rotate-6 transition-transform duration-500">
                <img src="/logo.png" alt="RRP Logo" className="h-full w-auto object-contain drop-shadow-md" onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling?.classList.remove("hidden");
                }} />
                <Compass className="h-8 w-8 stroke-[1.8] text-neutral-900 hidden group-hover:rotate-45 transition-transform duration-500" />
              </div>
              <div>
                <h1 className="font-serif text-2xl font-bold tracking-widest text-neutral-900 uppercase">
                  RRP
                </h1>
                <p className="text-[10px] uppercase tracking-widest text-[#8c8c78] font-mono leading-none">
                  T-SHIRT | PARFUME
                </p>
              </div>
            </button>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive ? "text-neutral-950 font-semibold" : "text-neutral-500 hover:text-neutral-900"
                  }`}
                >
                  {Icon && <Icon className={`h-4 w-4 ${isActive ? "text-[#8c8c78] animate-bounce-subtle" : ""}`} />}
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-950"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center justify-end flex-1 gap-2 sm:gap-4">
            {/* Search Icon */}
            <button
              onClick={() => {
                setActiveTab("shop");
                setTimeout(() => {
                  const searchInput = document.getElementById("search-input");
                  if (searchInput) {
                    searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
                    setTimeout(() => searchInput.focus(), 500);
                  }
                }, 100);
              }}
              className="p-2 sm:p-2.5 rounded-full hover:bg-neutral-100 text-neutral-800 transition-colors cursor-pointer flex items-center justify-center"
              aria-label="Cari Produk"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full lg:hidden hover:bg-neutral-100 text-neutral-800"
            >
              {mobileMenuOpen ? <X className="h-6 w-6 md:hidden lg:hidden" /> : <Menu className="h-6 w-6 lg:hidden" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-stone-200 bg-neutral-50 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`nav-button-mobile w-full text-left px-4 py-3 rounded-lg text-sm font-medium tracking-wide flex items-center gap-2 cursor-pointer transition-all ${
                      isActive ? "bg-neutral-900 text-white" : "hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
