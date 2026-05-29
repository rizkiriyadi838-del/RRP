import React, { useState, useEffect } from "react";
import { X, ShieldCheck, RefreshCw, Scissors, Star } from "lucide-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}
import { motion } from "motion/react";
import { Product } from "../types";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [errorText, setErrorText] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Review states
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");

  // Reset local state when product changes
  useEffect(() => {
    setSelectedSize(product.sizes[0] || "");
    setSelectedColor(product.colors[0] || "");
    setQuantity(1);
    setErrorText("");
    setCurrentImageIndex(0);

    if (product) {
      const saved = localStorage.getItem(`rrp_reviews_${product.id}`);
      if (saved) {
        try {
          setReviews(JSON.parse(saved));
        } catch(e) {}
      } else {
        setReviews([]);
      }
    }
  }, [product]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) return;
    
    const newReview: Review = {
      id: Date.now().toString(),
      name: newReviewName,
      rating: newReviewRating,
      comment: newReviewComment,
      date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    if (product) {
       localStorage.setItem(`rrp_reviews_${product.id}`, JSON.stringify(updated));
    }
    
    setNewReviewName("");
    setNewReviewComment("");
    setNewReviewRating(5);
  };

  const handleCheckoutWhatsApp = () => {
    if (!selectedSize) {
      setErrorText("Pilih ukuran terlebih dahulu!");
      return;
    }
    if (!selectedColor) {
      setErrorText("Pilih warna terlebih dahulu!");
      return;
    }
    
    const message = encodeURIComponent(`Halo RRP Atelier! 🌸 Saya ingin memesan produk berikut:
    
Produk: ${product.name}
Ukuran: ${selectedSize}
Warna: ${selectedColor}
Jumlah: ${quantity}
Harga Total: Rp${(product.price * quantity).toLocaleString("id-ID")}
    
Mohon bantuan untuk proses pemesanan selanjutnya. Terima kasih!`);
    
    window.open(`https://wa.me/6288222226023?text=${message}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-start sm:items-center justify-center p-3 sm:p-5 md:p-8">
      
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-neutral-900/70 backdrop-blur-xs"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="relative bg-white rounded-[24px] sm:rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-y-auto overflow-x-hidden shadow-2xl z-10 flex flex-col my-auto"
        id="product_detail_modal"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 shrink-0">
        
        {/* Close Button - Fixed on mobile viewport, absolute on desktop/tablet */}
        <button
          onClick={onClose}
          className="fixed top-4 right-4 sm:absolute sm:top-4 sm:right-4 z-50 p-2.5 rounded-full bg-neutral-950/90 sm:bg-white/80 text-white sm:text-neutral-800 backdrop-blur-md border border-neutral-800/20 sm:border-stone-100 shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-all"
          title="Tutup Detail"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Column 1: Image Showcase */}
        <div className="relative flex flex-col md:h-full bg-stone-100 overflow-hidden min-h-[300px] sm:min-h-[400px] md:min-h-[500px]">
          <div className="relative flex-1 w-full flex items-center justify-center">
            <img
              src={product.images && product.images.length > 0 ? product.images[currentImageIndex] : product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-contain p-4 bg-white"
              referrerPolicy="no-referrer"
            />
            {/* Tag Overlay */}
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3.5 py-1 text-xs font-mono tracking-widest text-[#8c8c78] uppercase bg-white border border-stone-200 rounded-full font-bold shadow-sm">
                Premium {product.category}
              </span>
            </div>
            
            {/* Thumbnail Row inside the image showcase */}
            {product.images && product.images.length > 1 && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4 z-20">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-14 h-14 rounded-lg overflow-hidden border-2 shadow-sm transition-all cursor-pointer bg-white ${
                      currentImageIndex === idx ? "border-neutral-900 scale-105" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-contain p-1" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Column 2: Specifics Inputs */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="space-y-2">
              <span className="text-xs uppercase font-mono tracking-widest text-[#71715e]">
                RRP ATELIER ARCHIVE
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-neutral-900">
                {product.name}
              </h2>
              <div className="text-xl font-mono font-semibold text-neutral-900 pt-1">
                Rp{product.price.toLocaleString("id-ID")}
              </div>
            </div>

            <p className="mt-4 text-sm text-neutral-600 font-sans leading-relaxed">
              {product.description}
            </p>

            {/* Material Information */}
            <div className="mt-5 p-4 bg-[#fbfbf9] rounded-xl border border-stone-200/80 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-700">
                <Scissors className="h-4 w-4 text-[#8c8c78] shrink-0" />
                <span><strong>Material:</strong> {product.material}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-700">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Garansi bahan organik, lembut, aman di kulit sensitif.</span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6 space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-mono uppercase tracking-wider text-neutral-500">
                  Ukuran Tersedia:
                </label>
                <span className="text-[10px] uppercase font-mono text-neutral-400">Pola Rileks</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setErrorText("");
                    }}
                    className={`px-4 py-2 text-xs font-mono font-medium rounded-lg border transition-all cursor-pointer ${
                      selectedSize === size
                        ? "bg-neutral-900 border-neutral-900 text-white shadow-md font-bold"
                        : "bg-white border-stone-300 text-neutral-700 hover:border-neutral-500"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="mt-5 space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 block">
                Pilih Warna:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setSelectedColor(color);
                      setErrorText("");
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-sans tracking-wide border transition-all flex items-center gap-2 cursor-pointer ${
                      selectedColor === color
                        ? "bg-neutral-100 border-neutral-900 text-neutral-900 font-semibold shadow-xs"
                        : "bg-white border-stone-200 text-neutral-600 hover:border-neutral-400"
                    }`}
                  >
                    {/* Tiny circle indicator */}
                    <span 
                      className="w-2.5 h-2.5 rounded-full border border-stone-400/40"
                      style={{
                        backgroundColor: 
                          color.toLowerCase().includes("sage") ? "#8c8c78" :
                          color.toLowerCase().includes("beige") ? "#d2b48c" :
                          color.toLowerCase().includes("charcoal") ? "#36454f" :
                          color.toLowerCase().includes("ivory") ? "#fffff0" :
                          color.toLowerCase().includes("terracotta") ? "#c25e40" :
                          color.toLowerCase().includes("white") ? "#ffffff" :
                          color.toLowerCase().includes("oatmeal") ? "#eaebd8" :
                          color.toLowerCase().includes("navy") ? "#000080" :
                          color.toLowerCase().includes("khaki") ? "#c3a678" :
                          color.toLowerCase().includes("olive") ? "#808000" :
                          color.toLowerCase().includes("amber") ? "#ffbf00" : "#a1a1a7"
                      }}
                    />
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mt-5 space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-neutral-500 block">
                Jumlah Pesanan:
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-stone-300 text-neutral-600 hover:bg-neutral-100 cursor-pointer text-lg"
                >
                  -
                </button>
                <span className="w-12 text-center font-mono font-medium text-neutral-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-stone-300 text-neutral-600 hover:bg-neutral-100 cursor-pointer text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {errorText && (
              <p className="mt-3 text-xs text-red-600 font-mono italic">
                {errorText}
              </p>
            )}
          </div>

          {/* Action Trigger Buttons */}
          <div className="pt-6 mt-6 border-t border-stone-200 shrink-0">
            <button
              onClick={handleCheckoutWhatsApp}
              className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white transition-colors uppercase font-mono tracking-widest text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              Pesan via WhatsApp — Rp{(product.price * quantity).toLocaleString("id-ID")}
            </button>
            <div className="flex items-center justify-center gap-1.5 mt-2.5 text-[10px] text-neutral-500 font-mono">
              <RefreshCw className="h-3 w-3" />
              <span>Bisa ditukar ukuran dalam 7 hari setelah berbelanja</span>
            </div>
          </div>

        </div>
        </div>

      </motion.div>
    </div>
  );
}
