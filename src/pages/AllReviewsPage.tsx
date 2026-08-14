import { Star, Quote, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { useReviews } from "../hooks/useReviews";
import { IMAGES } from "../imageConfig";

export default function AllReviewsPage() {
  const { reviews, loading } = useReviews();

  return (
    <div className="relative min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <ScrollReveal direction="up" delay={0.05} duration={0.6}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to homepage
            </Link>
            <span className="text-xs font-bold tracking-widest text-indigo-600 font-mono uppercase bg-indigo-50 px-3 py-1 rounded-full">REAL REVIEWS</span>
            <h1 className="text-3xl sm:text-4xl font-black font-display text-slate-900 mt-4 tracking-tight">What Our Customers Say</h1>
            <p className="text-slate-500 mt-3 text-sm sm:text-base">
              {loading ? "Loading real reviews from our customers..." : `${reviews.length} verified reviews from Indian business owners.`}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <ScrollReveal key={idx} direction="up" delay={0.05 + (idx % 3) * 0.06} duration={0.55}>
              <div className="h-full bg-white/80 backdrop-blur-md border border-slate-200/60 rounded-3xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(r.rating)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-current" />))}
                  </div>
                  <Quote className="w-6 h-6 text-indigo-200 fill-current" />
                </div>
                <p className="text-sm text-slate-700 font-sans leading-relaxed mb-6 flex-1">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-slate-200/60">
                  <div className="w-11 h-11 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center shrink-0">
                    <img src={IMAGES.logo} alt="Vyaparix logo" className="w-6 h-6 object-contain" loading="lazy" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm font-display">{r.name}</h4>
                    <p className="text-slate-400 text-xs">{r.role}{r.role && r.businessName ? " — " : ""}<span className="font-semibold text-indigo-600">{r.businessName}</span></p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {!loading && reviews.length === 0 && (
          <div className="text-center py-16 text-slate-400 text-sm">Reviews abhi available nahi hain. Jaldi aa rahi hain!</div>
        )}

        <div className="mt-14 text-center">
          <Link to="/#testimonials"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold font-display text-sm transition-all cursor-pointer shadow-md shadow-indigo-100">
            <Star className="w-4 h-4 fill-current" /> Share Your Review
          </Link>
        </div>
      </div>
    </div>
  );
}