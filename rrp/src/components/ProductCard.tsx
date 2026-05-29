import React, { useState, useEffect } from "react";
import { Eye, Plus, ShoppingCart, Sparkles, Star } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({
  product,
  onSelect,
}: ProductCardProps) {
  const [rating, setRating] = useState({ count: 0, average: 5 });

  useEffect(() => {
    const saved = localStorage.getItem(`rrp_reviews_${product.id}`);
    if (saved) {
      try {
        const reviews = JSON.parse(saved);
        if (Array.isArray(reviews) && reviews.length > 0) {
          const avg = reviews.reduce((acc: number, val: any) => acc + val.rating, 0) / reviews.length;
          setRating({ count: reviews.length, average: avg });
        }
      } catch (e) {}
    }
  }, [product.id]);

  return (
    <div 
      id={`product_card_${product.id}`} 
      className="group relative bg-[#FDFDFD] rounded-3xl overflow-hidden border border-[#E3E1D5] hover:border-neutral-900 transition-all duration-500 flex flex-col h-full hover:shadow-2xl hover:shadow-[#8C8C78]/10"
    >
      {/* Product Image Stage */}
      <div className="relative aspect-[3/4] bg-[#F1F0EA] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="object-contain w-full h-full transform group-hover:scale-105 transition-transform duration-[1.2s] ease-out p-4 bg-white"
          referrerPolicy="no-referrer"
        />
        
        {/* Category Floating Tag - Minimalist layout */}
        <span className="absolute top-4 left-4 bg-[#1F1F1F] text-white font-mono text-[9px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full font-medium shadow-xs">
          {product.category}
        </span>

        {/* Exclusive Materials Subtle Icon Badge */}
        {product.material.toLowerCase().includes("sutra") && (
          <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-[#E3E1D5] text-[#8C8C78] p-1.5 rounded-full" title="Sutra Premium">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
        )}

        {/* Hover Action Overlay & Quick Buttons */}
        <div className="absolute inset-0 bg-neutral-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
          <div className="flex gap-2.5 px-4 w-full">
            <button
              onClick={() => onSelect(product)}
              className="flex-1 py-3 bg-white hover:bg-neutral-900 hover:text-white text-neutral-900 font-mono text-[10px] uppercase tracking-wider font-bold rounded-full shadow-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
            >
              <Eye className="h-3.5 w-3.5" />
              Lihat Detail
            </button>
          </div>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Material signature & Rating */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase text-[#8C8C78] font-mono tracking-[0.18em] font-semibold leading-none block">
              {product.material}
            </span>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-[10px] font-mono font-medium text-neutral-600">
                {rating.average.toFixed(1)} {rating.count > 0 && `(${rating.count})`}
              </span>
            </div>
          </div>

          <h3 className="font-serif text-lg font-light text-neutral-950 tracking-tight leading-snug group-hover:text-neutral-700 transition-colors">
            {product.name}
          </h3>
          
          <p className="text-xs text-neutral-500 font-sans line-clamp-2 leading-relaxed font-light">
            {product.description}
          </p>
        </div>

        <div className="space-y-3.5 pt-4 border-t border-[#E3E1D5]/60">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[9px] uppercase font-mono text-[#8C8C78] tracking-widest block font-medium">HARGA BUTIK</span>
              <span className="font-mono text-base font-bold text-neutral-900">
                Rp{product.price.toLocaleString("id-ID")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
