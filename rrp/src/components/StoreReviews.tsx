import React, { useState, useEffect } from "react";
import { Star, MessageSquare } from "lucide-react";

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export default function StoreReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("rrp_store_reviews");
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {}
    } else {
      setReviews([
        {
          id: "1",
          name: "Budi Santoso",
          rating: 5,
          comment: "Belanja di RRP memuaskan. Kualitas kaos sangat baik dan nyaman dipakai seharian.",
          date: "12 Mei 2026"
        },
        {
          id: "2",
          name: "Siska Saraswati",
          rating: 5,
          comment: "Potongan bajunya pas banget, bahan adem. Pengiriman juga super cepat!",
          date: "10 Mei 2026"
        }
      ]);
    }
  }, []);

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
    localStorage.setItem("rrp_store_reviews", JSON.stringify(updated));
    
    setNewReviewName("");
    setNewReviewComment("");
    setNewReviewRating(5);
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length).toFixed(1) 
    : "5.0";

  return (
    <div className="mt-16 bg-white border border-[#C8D6D2] rounded-3xl p-6 shadow-xs max-w-4xl mx-auto">
      <div className="text-center space-y-2 mb-8">
        <h3 className="font-serif text-2xl text-neutral-900 flex items-center justify-center gap-2">
          <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
          Ulasan & Rating Toko
        </h3>
        <p className="text-sm font-mono text-stone-500">
          Rating Rata-Rata: <strong className="text-neutral-900">{averageRating}</strong> dari {reviews.length} ulasan
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Reviews List */}
        <div className="lg:col-span-3 space-y-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-[#C8D6D2] scrollbar-track-transparent">
          {reviews.length === 0 ? (
            <p className="text-sm text-stone-500 italic font-mono text-center py-8">Belum ada ulasan toko. Jadilah yang pertama!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="bg-[#F1F6F4] p-4 rounded-xl border border-[#C8D6D2]/60 hover:border-[#C8D6D2] transition-colors shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-neutral-900 text-sm font-sans">{review.name}</span>
                  <span className="text-[10px] text-stone-400 font-mono tracking-wider">{review.date}</span>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-[#C8D6D2] text-[#C8D6D2]'}`} />
                  ))}
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed font-sans">{review.comment}</p>
              </div>
            ))
          )}
        </div>

        {/* Add Review Form */}
        <div className="lg:col-span-2 bg-[#F1F6F4] p-5 rounded-xl border border-[#C8D6D2]/60 self-start">
          <h4 className="font-mono text-xs uppercase tracking-widest font-bold text-neutral-900 mb-4 flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Tulis Pengalaman
          </h4>
          <form onSubmit={handleAddReview} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider mb-1.5">Beri Rating</label>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReviewRating(star)}
                    className="cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star className={`h-6 w-6 ${star <= newReviewRating ? 'fill-yellow-400 text-yellow-400' : 'fill-stone-200 text-stone-300'}`} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider mb-1.5">Nama Anda</label>
              <input
                type="text"
                required
                value={newReviewName}
                onChange={(e) => setNewReviewName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#C8D6D2] rounded-lg focus:outline-none focus:border-neutral-900 text-neutral-900 transition-colors"
                placeholder="Nama Pembeli"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider mb-1.5">Komentar & Ulasan</label>
              <textarea
                required
                rows={3}
                value={newReviewComment}
                onChange={(e) => setNewReviewComment(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#C8D6D2] rounded-lg focus:outline-none focus:border-neutral-900 text-neutral-900 resize-none transition-colors"
                placeholder="Bagaimana kualitas produk?"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-neutral-950 text-white rounded-lg text-[10px] font-mono uppercase tracking-widest font-bold hover:bg-neutral-800 transition-all shadow-md cursor-pointer"
            >
              Kirim Ulasan Toko
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
