"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

// ── Data ─────────────────────────────────────────────────────────────────────
export const TOPICS = [
  {
    slug: "quantum-mechanics",
    title: "Quantum Mechanics",
    category: "Quantum",
    difficulty: "Intermediate",
    rating: 4.9,
    duration: "6 hrs",
    icon: "⚛️",
    color: "from-indigo-500 to-violet-600",
    bg: "from-indigo-50 to-violet-50",
    border: "border-indigo-200",
    desc: "Wave-particle duality, the uncertainty principle, and why reality is fundamentally probabilistic at small scales.",
    tags: ["Wave functions", "Superposition", "Entanglement"],
  },
  {
    slug: "special-relativity",
    title: "Special Relativity",
    category: "Relativity",
    difficulty: "Advanced",
    rating: 4.8,
    duration: "5 hrs",
    icon: "🚀",
    color: "from-violet-500 to-purple-600",
    bg: "from-violet-50 to-purple-50",
    border: "border-violet-200",
    desc: "Time dilation, length contraction, and why nothing can travel faster than light — explained without the math panic.",
    tags: ["Time dilation", "Spacetime", "E=mc²"],
  },
  {
    slug: "general-relativity",
    title: "General Relativity",
    category: "Relativity",
    difficulty: "Advanced",
    rating: 4.7,
    duration: "7 hrs",
    icon: "🌌",
    color: "from-purple-500 to-pink-600",
    bg: "from-purple-50 to-pink-50",
    border: "border-purple-200",
    desc: "Gravity isn't a force — it's curved spacetime. Understand black holes, gravitational waves, and the fabric of the cosmos.",
    tags: ["Curved spacetime", "Black holes", "Gravitational waves"],
  },
  {
    slug: "thermodynamics",
    title: "Thermodynamics",
    category: "Classical",
    difficulty: "Beginner",
    rating: 4.6,
    duration: "4 hrs",
    icon: "🔥",
    color: "from-orange-500 to-red-500",
    bg: "from-orange-50 to-red-50",
    border: "border-orange-200",
    desc: "The laws that rule energy, heat, and why entropy always wins. Why perpetual motion is impossible and heat flows one way.",
    tags: ["Entropy", "Heat engines", "Laws of thermo"],
  },
  {
    slug: "electromagnetism",
    title: "Electromagnetism",
    category: "Classical",
    difficulty: "Intermediate",
    rating: 4.8,
    duration: "5 hrs",
    icon: "⚡",
    color: "from-sky-500 to-blue-600",
    bg: "from-sky-50 to-blue-50",
    border: "border-sky-200",
    desc: "Electric fields, magnetic forces, and the revelation that light itself is just an electromagnetic wave propagating through space.",
    tags: ["Maxwell's equations", "EM waves", "Fields"],
  },
  {
    slug: "quantum-field-theory",
    title: "Quantum Field Theory",
    category: "Quantum",
    difficulty: "Expert",
    rating: 4.9,
    duration: "10 hrs",
    icon: "🌀",
    color: "from-teal-500 to-emerald-600",
    bg: "from-teal-50 to-emerald-50",
    border: "border-teal-200",
    desc: "The deepest framework we have — particles are excitations in quantum fields that fill all of space. The Standard Model lives here.",
    tags: ["Fields", "Feynman diagrams", "Standard Model"],
  },
  {
    slug: "statistical-mechanics",
    title: "Statistical Mechanics",
    category: "Classical",
    difficulty: "Advanced",
    rating: 4.5,
    duration: "6 hrs",
    icon: "📊",
    color: "from-amber-500 to-orange-500",
    bg: "from-amber-50 to-orange-50",
    border: "border-amber-200",
    desc: "How the behavior of trillions of atoms gives rise to everyday phenomena like temperature, pressure, and phase transitions.",
    tags: ["Boltzmann", "Phase transitions", "Entropy"],
  },
  {
    slug: "nuclear-physics",
    title: "Nuclear Physics",
    category: "Particle",
    difficulty: "Advanced",
    rating: 4.6,
    duration: "5 hrs",
    icon: "☢️",
    color: "from-lime-500 to-green-600",
    bg: "from-lime-50 to-green-50",
    border: "border-lime-200",
    desc: "What holds the nucleus together, radioactive decay, fission, fusion, and the forces operating at the smallest scales of matter.",
    tags: ["Strong force", "Decay", "Fusion"],
  },
  {
    slug: "string-theory",
    title: "String Theory",
    category: "Quantum",
    difficulty: "Expert",
    rating: 4.4,
    duration: "8 hrs",
    icon: "〰️",
    color: "from-rose-500 to-pink-600",
    bg: "from-rose-50 to-pink-50",
    border: "border-rose-200",
    desc: "The bold idea that particles are not points but tiny vibrating strings — and that extra dimensions might be hiding all around us.",
    tags: ["Extra dimensions", "Branes", "M-theory"],
  },
];

const CATEGORIES = ["All", "Quantum", "Relativity", "Classical", "Particle"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced", "Expert"];

const difficultyRank: Record<string, number> = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 };

const difficultyStyle: Record<string, string> = {
  Beginner: "text-emerald-700 bg-emerald-50 border-emerald-200",
  Intermediate: "text-indigo-700 bg-indigo-50 border-indigo-200",
  Advanced: "text-amber-700 bg-amber-50 border-amber-200",
  Expert: "text-rose-700 bg-rose-50 border-rose-200",
};

// ── Card ──────────────────────────────────────────────────────────────────────
function TopicCard({ topic }: { topic: typeof TOPICS[0] }) {
  return (
    <div className={`group relative flex flex-col bg-gradient-to-br ${topic.bg} border ${topic.border} rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-indigo-100/70 hover:-translate-y-2 transition-all duration-400 cursor-pointer`}>
      {/* Top gradient bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${topic.color}`} />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            {topic.icon}
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${difficultyStyle[topic.difficulty]}`}>
              {topic.difficulty}
            </span>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
              ★ {topic.rating}
            </div>
          </div>
        </div>

        {/* Category */}
        <span className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-1">{topic.category}</span>

        {/* Title */}
        <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight tracking-tight">{topic.title}</h3>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2 flex-1">{topic.desc}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {topic.tags.map((tag) => (
            <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-white/70 border border-slate-200 text-slate-500 font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <span>🕐</span> {topic.duration}
          </span>
          <Link
            href={`/topics/${topic.slug}`}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r ${topic.color} text-white text-sm font-bold shadow-md group-hover:shadow-lg group-hover:gap-2.5 transition-all duration-200`}
          >
            View Details <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function TopicsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [sortBy, setSortBy] = useState<"rating" | "difficulty" | "duration">("rating");

  const filtered = useMemo(() => {
    return TOPICS
      .filter((t) => {
        const matchSearch =
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.desc.toLowerCase().includes(search.toLowerCase()) ||
          t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
        const matchCat = category === "All" || t.category === category;
        const matchDiff = difficulty === "All" || t.difficulty === difficulty;
        return matchSearch && matchCat && matchDiff;
      })
      .sort((a, b) => {
        if (sortBy === "rating") return b.rating - a.rating;
        if (sortBy === "difficulty") return difficultyRank[a.difficulty] - difficultyRank[b.difficulty];
        if (sortBy === "duration") return parseFloat(a.duration) - parseFloat(b.duration);
        return 0;
      });
  }, [search, category, difficulty, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-100/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-white border border-indigo-200 rounded-full px-4 py-1.5 mb-6 shadow-sm">
            <span className="text-indigo-500 text-sm">⚛️</span>
            <span className="text-sm font-medium text-indigo-700">{TOPICS.length} advanced topics</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-indigo-950 tracking-tight mb-4">
            Explore the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-600">
              cosmos
            </span>
          </h1>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Every advanced topic in physics, explained so clearly it&apos;ll feel obvious in hindsight.
          </p>
        </div>

        {/* Search + Filters */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-indigo-100 shadow-lg shadow-indigo-50/80 p-5 mb-10">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics, tags, concepts..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-800 text-sm placeholder-slate-300 focus:outline-none focus:border-indigo-300 focus:bg-white transition-all"
              />
            </div>

            {/* Category filter */}
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="appearance-none pl-4 pr-10 py-3 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-700 text-sm font-medium focus:outline-none focus:border-indigo-300 focus:bg-white transition-all cursor-pointer min-w-[150px]"
              >
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>

            {/* Difficulty filter */}
            <div className="relative">
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="appearance-none pl-4 pr-10 py-3 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-700 text-sm font-medium focus:outline-none focus:border-indigo-300 focus:bg-white transition-all cursor-pointer min-w-[150px]"
              >
                {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none pl-4 pr-10 py-3 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-700 text-sm font-medium focus:outline-none focus:border-indigo-300 focus:bg-white transition-all cursor-pointer min-w-[140px]"
              >
                <option value="rating">Top Rated</option>
                <option value="difficulty">Easiest First</option>
                <option value="duration">Shortest First</option>
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-500">
            Showing <span className="font-bold text-indigo-700">{filtered.length}</span> topic{filtered.length !== 1 ? "s" : ""}
            {search && <> for <span className="font-semibold text-slate-700">&quot;{search}&quot;</span></>}
          </p>
          {(search || category !== "All" || difficulty !== "All") && (
            <button
              onClick={() => { setSearch(""); setCategory("All"); setDifficulty("All"); }}
              className="text-xs font-semibold text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-full transition-colors"
            >
              Clear filters ✕
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🔭</p>
            <h3 className="text-xl font-bold text-slate-700 mb-2">No topics found</h3>
            <p className="text-slate-400 text-sm">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}