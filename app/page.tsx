"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

// ── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const { user } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node))
        setDropOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    setDropOpen(false);
  };

  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#topics", label: "Topics" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#testimonials", label: "Testimonials" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-indigo-100/50 border-b border-indigo-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-200 group-hover:shadow-indigo-300 transition-shadow">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="2.5" fill="white" />
              <ellipse cx="8" cy="8" rx="7" ry="3" stroke="white" strokeWidth="1.2" fill="none" />
              <ellipse cx="8" cy="8" rx="7" ry="3" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(60 8 8)" />
              <ellipse cx="8" cy="8" rx="7" ry="3" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(120 8 8)" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-indigo-950">
            Quantu<span className="text-indigo-500">lab</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-indigo-500 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Auth */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative" ref={dropRef}>
              <button
                onClick={() => setDropOpen(!dropOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                  {user.displayName?.[0] ?? user.email?.[0]?.toUpperCase() ?? "U"}
                </div>
                <span className="text-sm font-medium text-indigo-900 max-w-[120px] truncate">
                  {user.displayName ?? user.email}
                </span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform ${dropOpen ? "rotate-180" : ""}`}>
                  <path d="M2 4l4 4 4-4" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {dropOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl shadow-indigo-100/80 border border-indigo-50 p-1.5 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 mb-1 border-b border-slate-100">
                    <p className="text-xs text-slate-400">Signed in as</p>
                    <p className="text-sm font-semibold text-slate-800 truncate">{user.email}</p>
                  </div>
                  <Link href="/add-product" onClick={() => setDropOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl transition-colors">
                    <span>➕</span> Add Product
                  </Link>
                  <Link href="/manage-products" onClick={() => setDropOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl transition-colors">
                    <span>📦</span> Manage Products
                  </Link>
                  <button onClick={handleSignOut}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors mt-1">
                    <span>🚪</span> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login"
                className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-4 py-2">
                Login
              </Link>
              <Link href="/register"
                className="text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-600 px-5 py-2 rounded-full shadow-md shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5 transition-all duration-200">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg hover:bg-indigo-50 transition-colors">
          <div className={`w-5 h-0.5 bg-slate-700 transition-all ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <div className={`w-5 h-0.5 bg-slate-700 my-1 transition-all ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-slate-700 transition-all ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-indigo-100 px-6 py-4 space-y-3">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-slate-700 hover:text-indigo-600 py-1.5">
              {l.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            {user ? (
              <>
                <p className="text-xs text-slate-400 pb-1">{user.email}</p>
                <Link href="/add-product" className="block text-sm text-slate-700 py-1.5">➕ Add Product</Link>
                <Link href="/manage-products" className="block text-sm text-slate-700 py-1.5">📦 Manage Products</Link>
                <button onClick={handleSignOut} className="text-sm text-red-500 py-1.5">🚪 Sign Out</button>
              </>
            ) : (
              <div className="flex gap-3">
                <Link href="/login" className="flex-1 text-center text-sm font-medium text-indigo-600 border border-indigo-200 py-2 rounded-xl">Login</Link>
                <Link href="/register" className="flex-1 text-center text-sm font-semibold text-white bg-indigo-500 py-2 rounded-xl">Register</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/60 to-white pt-16">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl animate-pulse [animation-delay:1.5s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-indigo-100/30 rounded-full blur-3xl" />
      </div>

      {/* Atom SVG decoration */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 hidden lg:block">
        <svg width="400" height="400" viewBox="0 0 400 400" fill="none">
          <circle cx="200" cy="200" r="20" fill="#6366f1"/>
          <ellipse cx="200" cy="200" rx="180" ry="70" stroke="#6366f1" strokeWidth="2" fill="none"/>
          <ellipse cx="200" cy="200" rx="180" ry="70" stroke="#6366f1" strokeWidth="2" fill="none" transform="rotate(60 200 200)"/>
          <ellipse cx="200" cy="200" rx="180" ry="70" stroke="#6366f1" strokeWidth="2" fill="none" transform="rotate(120 200 200)"/>
        </svg>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 bg-white border border-indigo-200 rounded-full px-4 py-1.5 mb-8 shadow-sm">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-ping inline-block" />
          <span className="text-sm font-medium text-indigo-700">Now in public beta — join 2,000+ learners</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-black tracking-tight text-indigo-950 leading-[1.05] mb-6">
          Physics, finally{" "}
          <span className="relative inline-block">
            <span className="relative z-10 text-transparent bg-clip-text bg-linear-to-r from-indigo-500 via-violet-500 to-purple-600">
              clicks
            </span>
            <span className="absolute bottom-1 left-0 right-0 h-3 bg-indigo-100 rounded-full -z-0" />
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Quantulab transforms intimidating physics — quantum mechanics, relativity, thermodynamics — into
          vivid, interactive lessons you actually understand.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/register"
            className="px-8 py-4 rounded-2xl bg-linear-to-r from-indigo-500 to-violet-600 text-white font-bold text-base shadow-xl shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-1 transition-all duration-300">
            Start Learning Free →
          </Link>
          <a href="#how-it-works"
            className="px-8 py-4 rounded-2xl bg-white border-2 border-indigo-100 text-indigo-700 font-bold text-base hover:border-indigo-300 hover:-translate-y-1 transition-all duration-300 shadow-sm">
            See How It Works
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[["2K+", "Learners"], ["120+", "Lessons"], ["98%", "Say it clicks"]].map(([num, label]) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-black text-indigo-700">{num}</p>
              <p className="text-xs text-slate-400 mt-0.5 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Features ─────────────────────────────────────────────────────────────────
function Features() {
  const features = [
    { icon: "⚛️", title: "Visual Simulations", desc: "Watch physics happen in real-time with interactive particle, wave, and field simulations you can manipulate." },
    { icon: "🧠", title: "Intuition First", desc: "We build your gut-feeling before throwing equations at you. Understand why, then how." },
    { icon: "📐", title: "Layered Depth", desc: "Go from beginner to graduate level at your own pace. Every concept has multiple layers to explore." },
    { icon: "🎯", title: "Adaptive Quizzes", desc: "Smart quizzes that pinpoint exactly what you don't know and build targeted exercises around it." },
    { icon: "🔗", title: "Concept Linking", desc: "See how quantum mechanics, relativity, and thermodynamics are all secretly talking to each other." },
    { icon: "📱", title: "Learn Anywhere", desc: "Fully responsive. Whether you're at your desk or on the train, your lessons are always with you." },
  ];

  return (
    <section id="features" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Why Quantulab</span>
          <h2 className="text-4xl md:text-5xl font-black text-indigo-950 mt-3 tracking-tight">
            Built for real understanding
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">Not just memorization. Not just formulas. Actual, lasting comprehension.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title}
              className="group p-7 rounded-3xl border border-slate-100 bg-linear-to-b from-white to-indigo-50/30 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60 hover:-translate-y-1.5 transition-all duration-300 cursor-default">
              <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-indigo-950 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Topics ────────────────────────────────────────────────────────────────────
function Topics() {
  const topics = [
    { tag: "Quantum", title: "Quantum Mechanics", desc: "Wave-particle duality, superposition, entanglement — demystified.", level: "Intermediate", color: "from-indigo-500 to-violet-600" },
    { tag: "Relativity", title: "Special & General Relativity", desc: "Time dilation, spacetime curvature, and why E=mc² actually makes sense.", level: "Advanced", color: "from-violet-500 to-purple-600" },
    { tag: "Thermo", title: "Thermodynamics", desc: "Entropy, heat engines, and the laws that govern the universe's direction.", level: "Beginner", color: "from-blue-500 to-indigo-600" },
    { tag: "Electro", title: "Electromagnetism", desc: "Fields, waves, circuits, and how light is actually just wiggly electricity.", level: "Intermediate", color: "from-purple-500 to-pink-500" },
  ];

  const levelColor: Record<string, string> = {
    Beginner: "text-emerald-600 bg-emerald-50 border-emerald-200",
    Intermediate: "text-amber-600 bg-amber-50 border-amber-200",
    Advanced: "text-rose-600 bg-rose-50 border-rose-200",
  };

  return (
    <section id="topics" className="py-28 bg-linear-to-b from-white to-indigo-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Explore</span>
          <h2 className="text-4xl md:text-5xl font-black text-indigo-950 mt-3 tracking-tight">
            Topics that matter
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">The pillars of modern physics, taught with clarity and depth.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((t) => (
            <div key={t.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 hover:shadow-2xl hover:shadow-indigo-100/60 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${t.color}`} />
              <div className="flex items-start justify-between mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${levelColor[t.level]}`}>{t.level}</span>
                <span className="text-xs font-mono text-slate-300">{t.tag}</span>
              </div>
              <h3 className="text-2xl font-black text-indigo-950 mb-3">{t.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-6">{t.desc}</p>
              <div className="flex items-center gap-2 text-indigo-500 text-sm font-semibold group-hover:gap-3 transition-all">
                Start learning <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { num: "01", title: "Pick your topic", desc: "Choose from our curated physics tracks or start with our recommended beginner path." },
    { num: "02", title: "Build intuition", desc: "Interactive simulations and visual explanations first — equations come after you get the feel." },
    { num: "03", title: "Test yourself", desc: "Adaptive quizzes reveal gaps and reinforce your strongest ideas simultaneously." },
    { num: "04", title: "Go deeper", desc: "Unlock the mathematical framework once your intuition is solid. Real physics, real depth." },
  ];

  return (
    <section id="how-it-works" className="py-28 bg-indigo-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase">The Method</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mt-3 tracking-tight">
            How Quantulab works
          </h2>
          <p className="text-indigo-300 mt-4 max-w-xl mx-auto">A proven flow from confusion to clarity.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.num} className="relative group">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-indigo-800 z-0" />
              )}
              <div className="relative z-10 p-6 rounded-3xl bg-indigo-900/50 border border-indigo-800 hover:border-indigo-600 hover:bg-indigo-900 transition-all duration-300">
                <div className="text-4xl font-black text-indigo-700 mb-4 group-hover:text-indigo-500 transition-colors">{s.num}</div>
                <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-indigo-300 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    { name: "Aria Patel", role: "CS Undergraduate", quote: "I spent 2 years not understanding quantum mechanics. Quantulab clicked it in 3 weeks. The simulations are unlike anything else.", avatar: "AP" },
    { name: "James Okonkwo", role: "High School Teacher", quote: "I use Quantulab to prep my own lessons. The way it layers complexity is something textbooks have never managed to do.", avatar: "JO" },
    { name: "Sofia Reyes", role: "Self-taught Physicist", quote: "Relativity always felt like magic I wasn't allowed to understand. This platform made it feel inevitable.", avatar: "SR" },
  ];

  return (
    <section id="testimonials" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-500 uppercase">Community</span>
          <h2 className="text-4xl md:text-5xl font-black text-indigo-950 mt-3 tracking-tight">
            Learners who get it now
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name}
              className="group p-8 rounded-3xl border border-slate-100 bg-linear-to-br from-white to-indigo-50/40 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60 hover:-translate-y-1.5 transition-all duration-300">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-6 italic">&quot;{t.quote}&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-indigo-950">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA Banner ────────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="py-24 bg-linear-to-b from-indigo-50/50 to-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="bg-linear-to-br from-indigo-500 to-violet-600 rounded-[2.5rem] p-12 md:p-16 shadow-2xl shadow-indigo-200 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-8 text-[10rem] font-black text-white leading-none">⚛</div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
              The universe is waiting.
            </h2>
            <p className="text-indigo-100 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of curious minds making sense of the physical world. Free to start, no credit card needed.
            </p>
            <Link href="/register"
              className="inline-block px-10 py-4 rounded-2xl bg-white text-indigo-700 font-bold text-base hover:bg-indigo-50 hover:-translate-y-1 transition-all duration-300 shadow-lg">
              Create Free Account →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const links = {
    Learn: ["Quantum Mechanics", "Relativity", "Thermodynamics", "Electromagnetism"],
    Company: ["About", "Blog", "Careers", "Press"],
    Support: ["Help Center", "Community", "Contact", "Privacy Policy"],
  };

  return (
    <footer className="bg-indigo-950 text-indigo-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-indigo-400 to-violet-500 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="2.5" fill="white" />
                  <ellipse cx="8" cy="8" rx="7" ry="3" stroke="white" strokeWidth="1.2" fill="none" />
                  <ellipse cx="8" cy="8" rx="7" ry="3" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(60 8 8)" />
                  <ellipse cx="8" cy="8" rx="7" ry="3" stroke="white" strokeWidth="1.2" fill="none" transform="rotate(120 8 8)" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">Quantu<span className="text-indigo-400">lab</span></span>
            </div>
            <p className="text-sm leading-relaxed text-indigo-400">
              Making advanced physics accessible to every curious mind on the planet.
            </p>
            <div className="flex gap-3 mt-5">
              {["𝕏", "in", "yt"].map((icon) => (
                <a key={icon} href="#" className="w-8 h-8 rounded-lg bg-indigo-900 flex items-center justify-center text-xs text-indigo-400 hover:bg-indigo-800 hover:text-white transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <p className="text-xs font-bold tracking-widest text-indigo-500 uppercase mb-4">{cat}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-indigo-400 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-indigo-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-indigo-600">© {new Date().getFullYear()} Quantulab. All rights reserved.</p>
          <p className="text-xs text-indigo-600">Built with curiosity. Powered by physics.</p>
        </div>
      </div>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Topics />
      <HowItWorks />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  );
}