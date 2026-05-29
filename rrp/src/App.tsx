import React, { useState, useEffect } from "react";
import { Sparkles, Filter, Compass, ChevronDown, Landmark, Search, HelpCircle, Phone, ArrowRight, Heart, Gift, ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "./types";
import { PRODUCTS } from "./data";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import ProductDetailModal from "./components/ProductDetailModal";
import StoreReviews from "./components/StoreReviews";
import footerLogo from "./assets/images/regenerated_image_1779788785410.jpg";

export default function App() {
  const [activeTab, setActiveTab] = useState<"shop" | "about">("shop");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filters & Sorting state
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [sortBy, setSortBy] = useState<"default" | "low-high" | "high-low">("default");
  const [viewMode, setViewMode] = useState<"slider" | "grid">("slider");

  // Filter & Sort Logic Applied to the Catalog Products
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.material.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      activeCategory === "Semua" || product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "low-high") return a.price - b.price;
    if (sortBy === "high-low") return b.price - a.price;
    return 0; // maintain database order
  });

  return (
    <div className="min-h-screen bg-[#D4EFEA] flex flex-col justify-between" id="nara_app_root">
      
      {/* Editorial Announcement Ticker Bar */}
      <div className="bg-[#111111] text-[#EBEAE4] py-2 px-4 border-b border-[#2C2C29] text-center overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-mono tracking-[0.2em] uppercase">
          <div className="hidden md:flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-stone-400">STATUS: ONLINE ATELIER</span>
          </div>
          <div className="flex-1 text-center md:text-left md:pl-8 text-[11px] font-sans text-stone-200 animate-pulse">
            ✨ GRATIS ONGKIR SE-INDONESIA UNTUK TRANSKASI &gt; Rp1.500.000 • KODE PROMO: <strong className="text-white font-mono">RRP10</strong>
          </div>
        </div>
      </div>

      {/* Navigation section */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Screen Router Box */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: CATATALOG SHOP SECTION */}
          {activeTab === "shop" && (
            <motion.div
              key="shop-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-12 pb-20"
            >
              {/* Full Luxury Hero */}
              <Hero
                onExplore={() => {
                  const element = document.getElementById("nara_boutique_collection");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                onSelectProduct={setSelectedProduct}
              />

              {/* Main Directory Catalog */}
              <div id="nara_boutique_collection" className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-10 scroll-mt-24">
                
                {/* Modern Editorial Filter Shelf */}
                <div className="p-8 bg-white border border-[#C8D6D2] rounded-3xl shadow-xs space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-[#8C8C78]">KURASI BUTIK</span>
                      <h3 className="font-serif text-2xl font-light text-neutral-900 leading-tight">Telusuri Lini Busana</h3>
                    </div>
                    
                    {/* Search Field */}
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-4 top-4 h-4 w-4 text-stone-400" />
                      <input
                        id="search-input"
                        type="text"
                        placeholder="Cari kaos, parfum, supima, oud..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3.5 bg-[#F1F6F4] border border-[#C8D6D2] rounded-xl text-xs font-sans placeholder-stone-400 focus:outline-none focus:border-neutral-900 focus:bg-white transition-all text-neutral-900"
                      />
                    </div>
                  </div>

                  {/* Filter controls & Sorter Row */}
                  <div className="flex flex-wrap items-center justify-between pt-6 border-t border-[#C8D6D2]/60 gap-4">
                    <div className="flex flex-wrap gap-2.5">
                      {["Semua", "T-Shirt", "Parfume"].map((category) => (
                        <button
                          key={category}
                          onClick={() => setActiveCategory(category)}
                          className={`px-5 py-2.5 text-xs font-mono uppercase tracking-widest rounded-full transition-all cursor-pointer ${
                            activeCategory === category
                              ? "bg-neutral-950 text-neutral-50 font-bold shadow-md"
                              : "bg-[#F1F6F4] border border-[#C8D6D2] text-stone-600 hover:border-neutral-500 hover:text-neutral-900"
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>

                    {/* View Layout & Sorter Controls */}
                    <div className="flex flex-wrap items-center gap-4">
                      {/* Interactive View Selector */}
                      <div className="flex items-center bg-[#F1F6F4] p-1 border border-[#C8D6D2] rounded-xl">
                        <button
                          type="button"
                          onClick={() => setViewMode("slider")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
                            viewMode === "slider"
                              ? "bg-neutral-950 text-white font-bold shadow-xs"
                              : "text-stone-600 hover:text-neutral-900"
                          }`}
                          title="Tampilan Geser ke Samping"
                        >
                          <ChevronRight className="h-3.5 w-3.5 rotate-180 sm:rotate-0" />
                          <span>Miring / Geser</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode("grid")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer ${
                            viewMode === "grid"
                              ? "bg-neutral-950 text-white font-bold shadow-xs"
                              : "text-stone-600 hover:text-neutral-900"
                          }`}
                          title="Tampilan Grid Seluruhnya"
                        >
                          <LayoutGrid className="h-3.5 w-3.5" />
                          <span>Koleksi Grid</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 hidden sm:inline-block">Urutkan:</span>
                        <select
                          value={sortBy}
                          onChange={(e: any) => setSortBy(e.target.value)}
                          className="px-4 py-3 bg-[#F1F6F4] border border-[#C8D6D2] hover:border-neutral-900 rounded-xl text-xs font-mono text-neutral-900 focus:outline-none transition-colors"
                        >
                          <option value="default">Rekomendasi Utama</option>
                          <option value="low-high">Harga: Rendah - Tinggi</option>
                          <option value="high-low">Harga: Tinggi - Rendah</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub category descriptor counters */}
                <div className="flex items-center justify-between border-b border-[#C8D6D2] pb-4">
                  <span className="text-xs font-mono text-stone-500 uppercase tracking-widest">
                    Katalog Aktif &gt; <strong className="text-neutral-900 font-semibold">{activeCategory}</strong>
                  </span>
                  <span className="text-xs font-mono text-stone-500">
                    Ditemukan <strong>{sortedProducts.length}</strong> busana pilihan
                  </span>
                </div>

                {/* Products Display Container */}
                {sortedProducts.length === 0 ? (
                  <div className="text-center py-20 bg-white border border-[#C8D6D2] rounded-2xl space-y-4">
                    <p className="font-serif text-lg text-stone-500 italic">Maaf, tidak ada busana yang cocok dengan kriteria pencarian Anda</p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setActiveCategory("Semua");
                      }}
                      className="px-6 py-3 bg-neutral-950 text-white rounded-full text-xs font-mono uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                    >
                      Reset Filter Pencarian
                    </button>
                  </div>
                ) : viewMode === "slider" ? (
                  /* HORIZONTAL SWIPING CAROUSEL SLIDER VIEW */
                  <div className="relative group px-1">
                    {/* Floating Navigation Controls on hover */}
                    <button
                      type="button"
                      onClick={() => {
                        const container = document.getElementById("horizontal_products_scroller");
                        if (container) {
                          container.scrollBy({ left: -360, behavior: "smooth" });
                        }
                      }}
                      className="absolute -left-3 md:-left-5 top-[40%] -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white text-neutral-950 hover:bg-neutral-950 hover:text-white border border-[#C8D6D2] shadow-lg flex items-center justify-center cursor-pointer opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 pointer-events-auto"
                      title="Sebelumnya"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        const container = document.getElementById("horizontal_products_scroller");
                        if (container) {
                          container.scrollBy({ left: 360, behavior: "smooth" });
                        }
                      }}
                      className="absolute -right-3 md:-right-5 top-[40%] -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white text-neutral-950 hover:bg-neutral-950 hover:text-white border border-[#C8D6D2] shadow-lg flex items-center justify-center cursor-pointer opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 pointer-events-auto"
                      title="Berikutnya"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>

                    {/* Draggable/Swipable Snap Scroller Area */}
                    <div
                      id="horizontal_products_scroller"
                      className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-2 select-none -mx-4 px-4 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                      {sortedProducts.map((product) => (
                        <div
                          key={product.id}
                          className="snap-start snap-always shrink-0 w-[275px] sm:w-[325px] flex flex-col"
                        >
                          <ProductCard
                            product={product}
                            onSelect={setSelectedProduct}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Premium horizontal indicators */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-[#C8D6D2]/40">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping" />
                        <span className="text-[10px] font-mono text-[#8C8C78] uppercase tracking-[0.2em] font-bold">
                          SENTUH & GESER SAMPING UNTUK EKSPLORASI DETAIL PRODUK
                        </span>
                      </div>
                      <span className="hidden sm:inline text-stone-300">•</span>
                      <div className="flex gap-0.5">
                        {sortedProducts.slice(0, 5).map((_, i) => (
                          <span key={i} className={`h-1 rounded-full ${i === 0 ? "w-4 bg-neutral-950" : "w-1 bg-stone-300 animate-pulse"}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* CLASSIC PORTRAIT GRID VIEW */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
                    {sortedProducts.map((product) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ProductCard
                          product={product}
                          onSelect={setSelectedProduct}
                        />
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Elegant WhatsApp contact section moved to the main shop tab */}
                <div className="mt-16 p-8 bg-white border border-[#C8D6D2] rounded-3xl text-center space-y-4 max-w-2xl mx-auto shadow-xs animate-fade-in">
                  <h4 className="font-serif text-xl font-light text-neutral-900">Ada Pertanyaan Mengenai Koleksi Kami?</h4>
                  <p className="text-xs text-stone-500 max-w-sm mx-auto font-sans leading-relaxed">
                    Tim customer service butik kami selalu siap menjawab panduan ukuran kustom, detail bahan kain, maupun transaksi pemesanan Anda via WhatsApp.
                  </p>
                  <div className="flex justify-center pt-2">
                    <button
                      onClick={() => {
                        const waText = encodeURIComponent("Halo RRP Atelier! 🌸 Saya ingin bertanya seputar produk, ukuran, atau bantuan pemesanan di butik RRP.");
                        window.open(`https://wa.me/6288222226023?text=${waText}`, "_blank");
                      }}
                      className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-mono uppercase tracking-widest rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all cursor-pointer shadow-md"
                    >
                      <Phone className="h-4 w-4" />
                      Hubungi via WhatsApp
                    </button>
                  </div>
                </div>

                {/* Store Rating & Reviews Block */}
                <StoreReviews />

              </div>
            </motion.div>
          )}

          {/* TAB 3: ABOUT RRP PAGE */}
          {activeTab === "about" && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl mx-auto px-4 py-16 text-left space-y-12"
            >
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="text-xs font-mono uppercase tracking-widest text-[#8c8c78] font-bold block">TENTANG BRAND KAMI</span>
                <h2 className="font-serif text-4xl font-normal text-neutral-900 leading-tight">
                  Cerita Berdirinya RRP Atelier
                </h2>
                <div className="h-1 w-12 bg-[#8c8c78] mx-auto rounded-full mt-3" />
              </div>

              {/* Editorial block */}
              <div className="prose prose-neutral mx-auto font-sans font-light leading-relaxed text-neutral-700 space-y-6">
                <p>
                  Didirikan atas dasar idealisme mode berkelanjutan, <strong>RRP Atelier</strong> didedikasikan untuk menciptakan kaos basic bersiluet modern rileks minimalis namun berpotongan presisi tinggi. Di tengah cepatnya pergulatan tren industri fast-fashion yang memproduksi kaos tipis sekali pakai, kami berani berdiri sebaliknya: memperlambat laju, memikirkan ketebalan gramasi benang secara mendalam, serta merawat kenyamanan bernapas pori-pori kulit secara tulus.
                </p>
                
                <blockquote className="font-serif text-xl italic text-neutral-800 border-l-4 border-[#8c8c78] pl-5 my-6">
                  “Sebuah kaos adalah pondasi paling hakiki dari gaya hidup harian Anda. Ia adalah jalinan cara Anda berekspresi secara jujur tanpa kepura-puraan.”
                </blockquote>

                <p>
                  Seluruh lini material kami — mulai dari <strong>Katun Supima Organik Belgia</strong> super lembut hingga tenunan <strong>Katun Ultra-Heavyweight 16s & 24s combed</strong> yang tangguh — terkurasi dengan kualifikasi ketat kualitas tinggi, sangat menyerap keringat di suhu tropis Indonesia, ramah untuk kulit sensitif, serta tidak akan menyusut pasca pencucian. Kami menjunjung tinggi martabat jahitan rantai presisi ganda standar internasional.
                </p>
              </div>

              {/* Grid values */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <div className="p-6 bg-white rounded-2xl border border-stone-200/80 space-y-3">
                  <div className="h-10 w-10 flex items-center justify-center bg-[#8c8c78]/10 text-[#8c8c78] rounded-full font-bold">
                    1
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-950">Ethically Sourced</h4>
                  <p className="text-xs text-neutral-500 font-sans leading-relaxed">
                    Kami mendukung kelestarian pertanian organik Belgia tanpa pestisida berbahaya, serta memastikan perajin lokal kami memperoleh kese待遇 dan penghargaan upah yang bermartabat.
                  </p>
                </div>

                <div className="p-6 bg-white rounded-2xl border border-stone-200/80 space-y-3">
                  <div className="h-10 w-10 flex items-center justify-center bg-[#8c8c78]/10 text-[#8c8c78] rounded-full font-bold">
                    2
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-950">Timeless Silhouette Design</h4>
                  <p className="text-xs text-[#71715e] font-sans leading-relaxed">
                    Kami memadukan kearifan tailor konvensional kami untuk membantu Anda mengeksplorasi padu padan warna yang paling melengkapi proporsi tubuh Anda demi menghindari limbah belanja impulsif.
                  </p>
                </div>
              </div>



            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER BRANDS */}
      <footer className="bg-neutral-950 text-neutral-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-stone-900 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="space-y-4">
            <img src={footerLogo} alt="RRP Logo" className="h-10 object-contain" />
            <p className="text-xs text-neutral-500 font-sans leading-relaxed">
              Boutique linen modern berkelas tinggi dengan kepedulian lingkungan tulus. Menemani setiap babak perjalanan keseharian Anda penuh keanggunan.
            </p>
            <p className="text-[10px] text-neutral-600 font-mono">
              © 2026 RRP Atelier Indonesia. All rights reserved. Registered Trademark.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-mono text-xs uppercase tracking-widest text-[#8c8c78] font-bold">Menu Navigasi</h5>
            <ul className="text-xs space-y-2 font-mono">
              <li><button onClick={() => setActiveTab("shop")} className="hover:text-white cursor-pointer transition-colors text-left block w-full">Gelar Koleksi Busana</button></li>
              <li><button onClick={() => setActiveTab("about")} className="hover:text-white cursor-pointer transition-colors text-left block w-full">Kisah Di Balik Kain RRP</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-mono text-xs uppercase tracking-widest text-[#8c8c78] font-bold">Layanan Pelanggan</h5>
            <ul className="text-xs space-y-2 font-mono">
              <li>Pengiriman Se-Indonesia (JNE, Sicepat, Paxel)</li>
              <li>Gratis Ongkir Transaksi di atas Rp1.500.000</li>
              <li>Pertukaran Ukuran Garansi 7 Hari</li>
              <li className="text-emerald-500 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                Dukungan Toko via WhatsApp Aktif
              </li>
            </ul>
          </div>

        </div>
      </footer>

      {/* MODALS & DRAWERS SELECTION WRAPPERS */}
      <AnimatePresence>
        
        {/* Product details modal */}
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}

      </AnimatePresence>

    </div>
  );
}
