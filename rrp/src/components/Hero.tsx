import React from "react";
import { Sparkles, ArrowRight, Eye, Flame, Check } from "lucide-react";
import { motion } from "motion/react";
import { PRODUCTS } from "../data";
import { Product } from "../types";

interface HeroProps {
  onExplore: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function Hero({ onExplore, onSelectProduct }: HeroProps) {
  // Grab the first 3 featured products to show directly in the hero above-the-fold
  const heroFeaturedProducts = PRODUCTS.slice(0, 3);

  return (
    <section id="hero_rrp" className="relative bg-[#E2ECE9] pt-8 pb-16 md:py-20 border-b border-[#C8D6D2] overflow-hidden">
      {/* Editorial Grid Lines for Structural Modern Grid Style */}
      <div className="absolute inset-y-0 left-8 md:left-20 lg:left-28 w-[1px] bg-[#C8D6D2]/60 pointer-events-none" />
      <div className="absolute inset-y-0 right-8 md:right-20 lg:right-28 w-[1px] bg-[#C8D6D2]/60 pointer-events-none" />
      
      {/* Ambient Lighting Accents */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#BCCBC7]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#CADBD7]/30 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-12">
        
        {/* Intro Typographic Row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between text-left gap-6 border-b border-[#C8D6D2] pb-10">
          <div className="space-y-4 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1F1F1F]/5 rounded-full border border-neutral-900/10 text-[9px] font-mono uppercase tracking-[0.25em] text-[#555546] font-semibold"
            >
              <Flame className="h-3.5 w-3.5 text-orange-500 animate-pulse" />
              <span>RRP BASIC STUDIO: HEAVYWEIGHT TEE SPECIALIST</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extralight tracking-tight leading-[1.05] text-neutral-950"
            >
              Bentuk Sederhana.<br />
              <span className="italic font-normal text-[#8C8C78]">Bahan Luar Biasa.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed max-w-lg font-light"
            >
              Sambut evolusi kaos ternyaman Anda. <strong className="font-semibold text-neutral-900">RRP Atelier</strong> mendefinisikan ulang kaos basic dengan menggunakan gramasi katun combed ultra-heavyweight tebal 16-24s asal AS serta kelembutan mewah sutra Supima Belgia.
            </motion.p>
          </div>

          {/* Quick Action Pillars */}
          <div className="flex flex-wrap gap-3 lg:pb-2">
            <button
              onClick={onExplore}
              className="group px-6 py-3.5 bg-neutral-950 hover:bg-neutral-900 text-white font-mono text-[10px] uppercase tracking-widest font-bold rounded-xl flex items-center gap-2.5 transition-all cursor-pointer shadow-md shadow-neutral-950/10"
            >
              LIHAT SEMUA KAOS
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* HIGH-IMPACT INSTANT PRODUCT IMAGES SHOWCASE */}
        <div className="space-y-6 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#8C8C78] font-bold block">
              ✦ LANGSUNG LIHAT & CHECKOUT BEST-SELLERS
            </span>
            <span className="hidden sm:inline-block h-[1px] flex-1 bg-[#E3E1D5]/60 mx-6" />
            <span className="text-[10px] font-mono text-neutral-500 uppercase">Interactive Preview</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {heroFeaturedProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * idx }}
                className="group relative bg-[#FCFCFB] rounded-2xl border border-[#DCDAD0] p-3.5 hover:border-neutral-900 hover:shadow-xl hover:shadow-[#8C8C78]/10 transition-all duration-500 flex flex-col justify-between"
              >
                {/* Image Stage Container */}
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-[#ECEAE0] mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Premium Tag */}
                  <span className="absolute top-3 left-3 bg-[#111] text-white font-mono text-[8px] uppercase tracking-widest px-2.5 py-1 rounded-md">
                    {idx === 0 ? "🔥 OUTSTANDING" : idx === 1 ? "💎 ULTIMATE" : "✨ VINTAGE LOOK"}
                  </span>

                  {/* Quick look backdrop button */}
                  <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="px-5 py-2.5 bg-white text-neutral-950 hover:bg-neutral-950 hover:text-white transition-all duration-300 font-mono text-[9px] uppercase tracking-widest font-bold rounded-lg shadow-xl cursor-pointer flex items-center gap-1.5"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Detail Kaos
                    </button>
                  </div>
                </div>

                {/* Info and Purchase Strip */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono uppercase text-[#8C8C78] tracking-widest block font-semibold leading-none">
                      {product.material}
                    </span>
                    <h4 className="font-serif text-base font-semibold text-neutral-900 group-hover:text-[#8C8C78] transition-colors line-clamp-1">
                      {product.name}
                    </h4>
                    <p className="text-[11px] text-neutral-500 font-sans line-clamp-2 font-light leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E3E1D5]/60 flex items-center justify-between">
                    <div>
                      <span className="text-[8px] uppercase font-mono text-[#8C8C78] tracking-widest block">HARGA RESMI</span>
                      <span className="font-mono text-sm font-bold text-neutral-950">
                        Rp{product.price.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="pt-6 border-t border-[#E3E1D5] grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-[#8C8C78] tracking-widest block">UKURAN TERPANTAU</span>
            <p className="text-xs text-neutral-700 font-light">S, M, L, XL, XXL Lengkap</p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-[#8C8C78] tracking-widest block">TEKNIK WARPING</span>
            <p className="text-xs text-neutral-700 font-light">Tidak Menyusut Pasca Cuci</p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-[#8C8C78] tracking-widest block">METODE SABLON</span>
            <p className="text-xs text-neutral-700 font-light">Plastisol Retro & Bordir Presisi</p>
          </div>
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-[#8C8C78] tracking-widest block">METODE PENGIRIMAN</span>
            <p className="text-xs text-neutral-700 font-light">Sameday & Bebas Ongkir Se-ID</p>
          </div>
        </div>

      </div>
    </section>
  );
}
