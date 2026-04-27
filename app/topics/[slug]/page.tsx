"use client";

import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { TOPICS } from "../page";

// ── Rich static content per topic ────────────────────────────────────────────
const TOPIC_CONTENT: Record<string, {
  tagline: string;
  analogy: string;
  keyIdeas: { title: string; body: string }[];
  realWorldExample: string;
  mindBender: string;
}> = {
  "quantum-mechanics": {
    tagline: "Reality is fundamentally fuzzy — and that's not a bug, it's the feature.",
    analogy: "Imagine you have a coin spinning in the air. While it's spinning, it's not heads or tails — it's genuinely both at once. The moment you catch it (observe it), it 'decides' to be one or the other. Quantum particles work exactly like this. An electron doesn't have a definite position until you look for it. Before measurement, it exists in a superposition — a blur of all possibilities simultaneously.",
    keyIdeas: [
      { title: "Wave-Particle Duality", body: "Electrons and photons act like waves when you're not watching — spreading out and interfering with themselves — but the moment you try to catch them, they act like solid little bullets. The double-slit experiment proves this: shoot electrons one at a time through two slits, and over time they build up an interference pattern, as if each one went through both slits simultaneously." },
      { title: "The Uncertainty Principle", body: "Heisenberg discovered something jaw-dropping: it's physically impossible — not just practically hard — to know both exactly where a particle is and exactly how fast it's moving. The more precisely you pin down the position, the more blurry the momentum becomes, and vice versa. This isn't about bad measurement tools; uncertainty is baked into reality itself." },
      { title: "Quantum Entanglement", body: "Two particles can become 'entangled' so that measuring one instantly determines the state of the other — even if they're light-years apart. Einstein called this 'spooky action at a distance' and hated it. But experiment after experiment has confirmed it's real. They don't send a signal; the correlation just exists, encoded in the structure of reality." },
      { title: "The Wave Function", body: "The wave function is a mathematical description of a particle's quantum state — a recipe for calculating the probability of finding it in any given place with any given momentum. When you measure the particle, the wave function 'collapses' to a single value. What happens to all the other possibilities? That's still one of physics' deepest open questions." },
    ],
    realWorldExample: "Your smartphone exists because of quantum mechanics. The transistors in its processor rely on quantum tunneling — electrons literally teleporting through barriers that classical physics says they can't cross. MRI machines use quantum spin. Lasers use stimulated emission, a quantum phenomenon. Every LED light you see is quantum mechanics at work.",
    mindBender: "If quantum mechanics says particles exist in superposition until observed, what counts as an 'observer'? Does it have to be a conscious being? A camera? A single atom? This is the measurement problem, and physicists have been arguing about it for 100 years. Some think every measurement causes the universe to split into parallel branches — one for each outcome.",
  },
  "special-relativity": {
    tagline: "Time isn't a river flowing at the same rate everywhere — it's a landscape you can move through.",
    analogy: "Imagine two friends, Alice and Bob, each holding a stopwatch. Alice gets on a rocket traveling near the speed of light. When she returns, her watch shows less time has passed than Bob's. She hasn't cheated time — she literally experienced fewer seconds. This isn't a metaphor or an illusion. Less of Alice's life happened. This is time dilation, and GPS satellites have to account for it every single day.",
    keyIdeas: [
      { title: "The Speed of Light is the Universe's Speed Limit", body: "No matter how fast you're moving, light always passes you at exactly 300,000 km/s. This seems impossible — if you're in a rocket going half the speed of light and you shine a flashlight forward, shouldn't the light travel at 1.5× light speed relative to the ground? No. The universe compensates by warping your time and space so the speed of light stays constant for everyone." },
      { title: "Time Dilation", body: "Moving clocks run slow. The faster you move relative to someone else, the slower your time ticks from their perspective. At everyday speeds this effect is tiny (GPS satellites need corrections of 38 microseconds per day). But approach the speed of light and time nearly stops. A traveler could, in principle, fly to a star 1,000 light-years away in what feels like months to them — while thousands of years pass on Earth." },
      { title: "Length Contraction", body: "Objects moving at high speed don't just experience slow time — they also get shorter in the direction of travel, from the perspective of a stationary observer. A rocket traveling at 87% the speed of light appears half as long as when it was stationary. The passengers inside don't notice anything — to them, it's the universe outside that looks squashed." },
      { title: "E = mc²", body: "Mass and energy are two forms of the same thing, related by the speed of light squared — an enormous number. A tiny bit of mass contains a colossal amount of energy. This is why nuclear bombs are so powerful: converting even a small fraction of mass to energy releases city-destroying force. It's also why the sun shines — fusion converts a tiny bit of mass into the energy that lights our world." },
    ],
    realWorldExample: "Your GPS wouldn't work without special relativity. The satellites move fast relative to you, so their clocks tick slightly slower (special relativity effect: −7 microseconds/day). Without corrections, GPS would drift by about 10 km per day. Your maps app corrects for Einstein's equations every time you ask for directions.",
    mindBender: "In special relativity, there's no universal 'now.' Two events that are simultaneous in your reference frame are not simultaneous for someone moving relative to you. This means asking 'what is happening on Mars right now?' has no single correct answer — it depends on your state of motion. Simultaneity is relative.",
  },
  "general-relativity": {
    tagline: "Gravity isn't a force pulling things together — it's the shape of space itself.",
    analogy: "Place a bowling ball on a stretched rubber sheet. It creates a dip, a curve in the sheet. Now roll a marble nearby — it curves toward the bowling ball, spiraling inward. This is Einstein's picture of gravity: massive objects curve the fabric of spacetime, and other objects just follow the straightest possible path through that curved space. What we feel as 'gravitational pull' is just us following curved spacetime.",
    keyIdeas: [
      { title: "Spacetime is a Fabric", body: "Space and time aren't separate things — they're woven together into a four-dimensional fabric called spacetime. Matter and energy tell spacetime how to curve; curved spacetime tells matter how to move. This is general relativity in one sentence. The Earth doesn't pull you down with a force — it curves the spacetime around it, and you follow that curve." },
      { title: "Black Holes", body: "When enough mass is compressed into a small enough region, spacetime curves so extremely that not even light can escape. The boundary of no return is called the event horizon. Cross it, and you're going in — period. Time near a black hole runs dramatically slower. An observer watching you fall in would see you slow to a crawl and freeze at the horizon, while from your perspective you'd pass through in moments." },
      { title: "Gravitational Waves", body: "When massive objects accelerate — like two black holes orbiting each other — they ripple spacetime like a stone dropped in a pond. These gravitational waves travel at the speed of light and stretch and squeeze space as they pass. In 2015, LIGO detected them for the first time from two merging black holes 1.3 billion light-years away. The stretching was smaller than one-thousandth the diameter of a proton." },
      { title: "The Expanding Universe", body: "General relativity predicts — and observation confirms — that the universe isn't static. Space itself is expanding. Distant galaxies aren't flying through space away from us; the space between us and them is growing. Run the expansion backward and you get the Big Bang: all of space compressed to a point, about 13.8 billion years ago." },
    ],
    realWorldExample: "The GPS satellites orbiting Earth experience weaker gravity than we do on the surface, so their clocks tick faster — gaining about 45 microseconds per day (the general relativity effect). Combined with the special relativity time dilation of −7 microseconds/day, the net correction is +38 microseconds/day. Without this, GPS would be wrong by kilometers within minutes.",
    mindBender: "Inside a black hole, the roles of space and time swap. Outside, you can move freely in space and are forced to move forward in time. Inside the event horizon, moving toward the singularity becomes like time — inevitable, inescapable. You cannot stop moving toward it any more than you can stop time.",
  },
  "thermodynamics": {
    tagline: "The universe is always running downhill — and thermodynamics is the map of that slope.",
    analogy: "Think of a neat, organized desk. Leave it alone for a month and it becomes messy without any effort. But a messy desk never spontaneously organizes itself. This is entropy — the universe's tendency toward disorder. Thermodynamics is the science of energy, heat, and why disorder always wins in the long run.",
    keyIdeas: [
      { title: "The Four Laws", body: "Zeroth: if A is in thermal equilibrium with B, and B with C, then A and C are also in equilibrium (this defines temperature). First: energy is conserved — it can't be created or destroyed, only transformed. Second: entropy always increases in an isolated system (disorder wins). Third: you can never reach absolute zero temperature." },
      { title: "Entropy", body: "Entropy is a measure of disorder — more precisely, the number of microscopic arrangements that look the same macroscopically. A gas can spread through a room in trillions of ways; it's overwhelmingly unlikely to all cluster in one corner. Entropy increases because disordered states vastly outnumber ordered ones. This is the arrow of time — why the past and future feel different." },
      { title: "Heat Engines and Efficiency", body: "No engine can be 100% efficient. Some heat always gets wasted. The Carnot efficiency — the theoretical maximum — depends only on the temperatures of the hot and cold reservoirs. This isn't an engineering limitation; it's a law of nature. Power plants, car engines, and refrigerators all bow to Carnot." },
    ],
    realWorldExample: "Your refrigerator is a heat pump — it moves heat from inside (cold) to outside (warm), which requires work to happen. This seems to violate intuition (doesn't heat flow from hot to cold naturally?) but you're using electricity to push heat uphill, against its natural direction. Thermodynamics tells you exactly how much electricity you need to do it.",
    mindBender: "The second law says entropy always increases — but your body constantly creates order (complex molecules, organized structures). Does this violate the law? No — you export entropy to your environment as body heat and waste. You're a local pocket of order, powered by increasing disorder elsewhere. Life itself is entropy management.",
  },
  "electromagnetism": {
    tagline: "Light is just electricity and magnetism dancing together — and Maxwell worked that out in 1865.",
    analogy: "Wiggle a magnet and you create an electric field. That electric field, changing in time, creates a magnetic field. That magnetic field creates another electric field. They leapfrog each other through space — forever. That self-sustaining leapfrog of electric and magnetic fields is light. Every photon of light you've ever seen is electricity and magnetism playing catch across space.",
    keyIdeas: [
      { title: "Electric and Magnetic Fields", body: "Charges create electric fields — regions of space where other charges feel a force. Moving charges (currents) create magnetic fields. A changing magnetic field creates an electric field, and a changing electric field creates a magnetic field. This mutual creation is the key insight that unifies electricity and magnetism into electromagnetism." },
      { title: "Maxwell's Equations", body: "James Clerk Maxwell wrote four elegant equations that describe all of classical electromagnetism. From these four equations, you can derive everything: radio waves, light, how antennas work, why magnets attract and repel, how generators and motors work. They are arguably the greatest achievement in 19th century physics." },
      { title: "Electromagnetic Waves", body: "Light is an electromagnetic wave — an oscillating electric and magnetic field propagating through space at 300,000 km/s. Radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays are all the same thing, just with different frequencies. The entire electromagnetic spectrum is one phenomenon." },
    ],
    realWorldExample: "Every wireless communication — WiFi, Bluetooth, 5G, radio, TV — is electromagnetism. When you stream a video, electromagnetic waves carry encoded information through the air to your device. The physics is exactly what Maxwell described in 1865, just applied with modern engineering precision.",
    mindBender: "Maxwell's equations, when he solved them, gave a speed for electromagnetic waves: exactly the speed of light. This was not a coincidence — it led him to realize light itself is an electromagnetic wave. Years later, Einstein noticed Maxwell's equations don't change when you switch reference frames — which directly implies special relativity. Electromagnetism gave birth to relativity.",
  },
  "quantum-field-theory": {
    tagline: "Particles aren't tiny balls — they're ripples in fields that fill all of space.",
    analogy: "Think of the ocean. The ocean (the field) fills all of space. Waves on the ocean (particles) are disturbances in that field. An electron isn't a tiny marble bouncing around — it's a ripple in the electron field that permeates all of space. When electron meets anti-electron (positron), the ripples cancel — they annihilate, converting to energy. When energy is added, new ripples can appear — particle creation.",
    keyIdeas: [
      { title: "Fields Fill All of Space", body: "There is an electron field everywhere in the universe. A photon field. A quark field. What we call particles are localized excitations — quantum bumps — in these fields. Empty space isn't empty; it's full of these fields in their ground state, occasionally flickering with virtual particles." },
      { title: "Feynman Diagrams", body: "Richard Feynman invented a pictorial way to calculate quantum field interactions. Draw lines for particles, vertices where they interact, and wiggly lines for force-carrying particles. Each diagram represents a mathematical term in a vast sum. QED (quantum electrodynamics) calculated the electron's magnetic moment to 12 decimal places using this approach — the most precise prediction in all of science." },
      { title: "The Standard Model", body: "QFT gives us the Standard Model — our best description of all known particles and three of the four fundamental forces. It has 17 fundamental particles: 6 quarks, 6 leptons, 4 force carriers, and the Higgs boson. Discovered in 2012 at CERN, the Higgs was the final piece. The Standard Model is staggeringly accurate, yet we know it's incomplete — gravity isn't in it." },
    ],
    realWorldExample: "The Higgs field is a QFT field that fills all of space. Particles that interact with it strongly gain mass; those that don't (like photons) remain massless. The Higgs boson is a ripple in the Higgs field, discovered by ATLAS and CMS detectors at CERN's Large Hadron Collider in 2012 after a 50-year hunt.",
    mindBender: "Virtual particles pop in and out of existence in the vacuum of space, living only long enough to not be directly detected (courtesy of the uncertainty principle). The Casimir effect — a measurable force between two uncharged metal plates in vacuum — is caused by virtual particles. Empty space literally pushes the plates together. The vacuum is not nothing.",
  },
  "statistical-mechanics": {
    tagline: "Everything you feel as temperature and pressure is just the average behavior of 10²³ atoms doing their thing.",
    analogy: "You can't track every person in a city, but you can predict rush hour traffic statistically. Statistical mechanics does the same for atoms. You can't track 10²³ molecules in a gas — but you can calculate the average behavior with stunning precision. Temperature is just the average kinetic energy of those molecules. Pressure is just billions of molecular collisions per second on a surface.",
    keyIdeas: [
      { title: "Temperature is Motion", body: "Heat isn't a substance — it's the kinetic energy of atoms jiggling. The hotter something is, the faster its atoms move. At absolute zero, motion stops entirely (or almost — quantum mechanics says you can never fully stop). When you touch something hot, fast-moving atoms collide with your atoms and transfer energy — you feel that as heat flowing in." },
      { title: "Boltzmann's Entropy", body: "Ludwig Boltzmann gave entropy a microscopic meaning: S = k log W, where W is the number of microscopic arrangements that produce the same macroscopic state. More arrangements = more entropy. A gas that fills a room has more arrangements than one confined to a corner — so it naturally expands. Boltzmann's tombstone bears this equation." },
      { title: "Phase Transitions", body: "When water boils, something dramatic happens right at 100°C — the system's behavior changes qualitatively. Statistical mechanics explains phase transitions as the point where collective behavior of billions of molecules suddenly reorganizes. Near the critical point, systems show fractal structure and scale-invariant behavior — the same physics from atomic to macroscopic scales." },
    ],
    realWorldExample: "The colors of stars tell us their temperature through blackbody radiation — a statistical mechanics result. Hotter stars emit more blue light, cooler ones more red. The sun's surface (~5,500°C) glows yellow-white. This is why astronomers can measure a star's temperature from 100 light-years away just by splitting its light with a prism.",
    mindBender: "Maxwell's demon: imagine a tiny demon operating a door between two chambers of gas. It lets fast molecules go one way and slow ones the other, creating a temperature difference — seemingly violating the second law. The resolution: the demon must store information, and erasing that information (required to reset) creates entropy. Information and thermodynamics are deeply connected.",
  },
  "nuclear-physics": {
    tagline: "The nucleus is a tiny, dense battlefield held together by the strongest force in nature.",
    analogy: "Imagine cramming 100 powerful magnets into a space smaller than a pin head. They'd fly apart — their repulsion is enormous. Something must hold them together. That something is the strong nuclear force — 100 times stronger than electromagnetism at short range. It's why nuclei hold together at all, and why releasing it (fission or fusion) releases city-destroying amounts of energy.",
    keyIdeas: [
      { title: "The Strong Nuclear Force", body: "Protons repel each other (same charge) with enormous electromagnetic force at nuclear distances. The strong force — mediated by gluons — overcomes this, but only at extremely short range (< 1 femtometer, 10⁻¹⁵ m). This is why nuclei have a maximum stable size: too many protons, and the electromagnetic repulsion across the large nucleus overwhelms the short-range strong force." },
      { title: "Radioactive Decay", body: "Unstable nuclei spontaneously emit particles to reach a more stable configuration. Alpha decay ejects a helium nucleus; beta decay converts a neutron to a proton (emitting an electron and antineutrino); gamma decay releases high-energy photons. Each isotope has a half-life — the time for half of a sample to decay. Half-lives range from fractions of a second to billions of years." },
      { title: "Fission and Fusion", body: "Fission (splitting heavy nuclei like uranium) and fusion (merging light nuclei like hydrogen) both release energy because the products are more tightly bound — they have less mass, and that mass becomes energy (E=mc²). Fusion powers the sun. Fission powers nuclear plants. Fusion releases more energy per kg but has been harder to harness — though fusion reactors are finally becoming viable." },
    ],
    realWorldExample: "Carbon-14 dating works because living organisms continuously absorb carbon from the atmosphere, maintaining a constant ratio of C-14 (radioactive) to C-12 (stable). When an organism dies, absorption stops and C-14 decays with a half-life of 5,730 years. By measuring the remaining ratio, archaeologists can date organic material up to ~50,000 years old with precision.",
    mindBender: "Inside a neutron star — the collapsed remnant of a supernova — matter is crushed so densely that electrons and protons merge into neutrons. A teaspoon of neutron star material would weigh about a billion tons. The entire star, often 20 km across, contains more mass than the sun. Nuclear physics is what keeps it from collapsing further into a black hole.",
  },
  "string-theory": {
    tagline: "What if the fundamental building blocks of reality are not points, but tiny vibrating loops of energy?",
    analogy: "Imagine the deepest note a cello string can make. The string vibrates, and different vibrational patterns produce different notes. String theory says the same is true at the deepest level of reality: what we call 'particles' — electrons, quarks, photons — are different vibrational modes of the same fundamental object: a string of energy so small that no conceivable instrument could ever directly detect it.",
    keyIdeas: [
      { title: "Strings, Not Points", body: "In standard quantum field theory, particles are point-like. String theory replaces points with one-dimensional strings, about 10⁻³⁵ meters long (the Planck length). Different vibrational patterns of the string produce different particles with different masses and charges. Crucially, one vibrational mode corresponds exactly to the graviton — the hypothetical carrier of gravity — giving string theory its power as a potential 'theory of everything.'" },
      { title: "Extra Dimensions", body: "For string theory's mathematics to be consistent, spacetime must have more than 4 dimensions — the original formulation requires 26, modern superstring theory requires 10 or 11. The extra dimensions are compactified — curled up so small we can't detect them. The shape of these extra dimensions determines which particles exist and what their properties are." },
      { title: "The Landscape Problem", body: "The extra dimensions can be compactified in an astronomically large number of ways — perhaps 10⁵⁰⁰ or more — each giving a different universe with different physical constants. This 'landscape' of possible universes is both string theory's greatest embarrassment (it seems to predict everything by predicting nothing specific) and potentially its greatest insight: maybe all those universes exist (multiverse)." },
    ],
    realWorldExample: "String theory hasn't yet made testable predictions at accessible energies — this is its greatest criticism. However, it has produced profound mathematical results used in other areas: holographic duality (AdS/CFT), which relates a gravitational theory in N dimensions to a quantum field theory in N-1 dimensions, has applications in condensed matter physics and understanding quark-gluon plasma.",
    mindBender: "The holographic principle — partly inspired by string theory — suggests that all the information in a 3D volume of space can be encoded on its 2D boundary, like a hologram. Our entire 3D universe might be a projection of information on a 2D surface. Reality as we experience it could be a hologram — not metaphorically, but as a literal statement about information encoding.",
  },
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function TopicDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const topic = TOPICS.find((t) => t.slug === slug);
  const content = TOPIC_CONTENT[slug];

  const [aiQuestion, setAiQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  if (!topic || !content) return notFound();

  const related = TOPICS.filter((t) => t.slug !== slug && (t.category === topic.category || t.difficulty === topic.difficulty)).slice(0, 3);

  const difficultyStyle: Record<string, string> = {
    Beginner: "text-emerald-700 bg-emerald-50 border-emerald-200",
    Intermediate: "text-indigo-700 bg-indigo-50 border-indigo-200",
    Advanced: "text-amber-700 bg-amber-50 border-amber-200",
    Expert: "text-rose-700 bg-rose-50 border-rose-200",
  };

  const askAI = async () => {
    if (!aiQuestion.trim() || aiLoading) return;
    setAiLoading(true);
    setAiAnswer("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a brilliant physics teacher on Quantulab, an app that makes advanced physics feel simple and intuitive. 
            
The user is learning about "${topic.title}". Answer this question in simple, clear, engaging language — use analogies, examples, and enthusiasm. Keep your response to 3-5 paragraphs max. Avoid heavy math notation unless absolutely necessary.

User's question: ${aiQuestion}`
          }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map((b: { type: string; text?: string }) => b.type === "text" ? b.text : "").join("") ?? "Sorry, couldn't get a response.";
      setAiAnswer(text);
    } catch {
      setAiAnswer("Something went wrong. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-white">
      {/* Hero banner */}
      <div className={`bg-linear-to-br ${topic.color} pt-28 pb-16 px-6 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-10 text-[20rem] font-black text-white flex items-center justify-end pr-12 leading-none select-none pointer-events-none">
          {topic.icon}
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <Link href="/topics" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-6 transition-colors">
            ← Back to Topics
          </Link>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-bold tracking-widest text-white/60 uppercase">{topic.category}</span>
            <span className="text-white/40">·</span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full border bg-white/20 border-white/30 text-white`}>{topic.difficulty}</span>
            <span className="text-white/40">·</span>
            <span className="text-xs text-white/60">🕐 {topic.duration}</span>
            <span className="text-white/40">·</span>
            <span className="text-xs text-white/60">★ {topic.rating}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight mb-4">{topic.title}</h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl leading-relaxed italic">&quot;{content.tagline}&quot;</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">

        {/* The Big Idea */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${topic.color} flex items-center justify-center text-white text-sm font-bold`}>💡</div>
            <h2 className="text-2xl font-black text-slate-900">The Big Idea</h2>
          </div>
          <div className="bg-linear-to-br from-indigo-50 to-violet-50 border border-indigo-100 rounded-3xl p-7">
            <p className="text-slate-700 leading-relaxed text-base">{content.analogy}</p>
          </div>
        </section>

        {/* Key Ideas */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${topic.color} flex items-center justify-center text-white text-sm font-bold`}>🔑</div>
            <h2 className="text-2xl font-black text-slate-900">Key Concepts</h2>
          </div>
          <div className="space-y-4">
            {content.keyIdeas.map((idea, i) => (
              <div key={idea.title} className="group rounded-3xl border border-slate-100 bg-white p-6 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${topic.color} flex items-center justify-center text-white text-xs font-black flex-shrink-0 mt-0.5`}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-2">{idea.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{idea.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Real World */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${topic.color} flex items-center justify-center text-white text-sm font-bold`}>🌍</div>
            <h2 className="text-2xl font-black text-slate-900">Real-World Impact</h2>
          </div>
          <div className="bg-linear-to-br from-slate-900 to-indigo-950 rounded-3xl p-7">
            <p className="text-slate-300 leading-relaxed text-base">{content.realWorldExample}</p>
          </div>
        </section>

        {/* Mind Bender */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${topic.color} flex items-center justify-center text-white text-sm font-bold`}>🤯</div>
            <h2 className="text-2xl font-black text-slate-900">Mind-Bender</h2>
          </div>
          <div className={`bg-linear-to-br ${topic.bg} border ${topic.border} rounded-3xl p-7`}>
            <p className="text-slate-700 leading-relaxed text-base">{content.mindBender}</p>
          </div>
        </section>

        {/* AI Ask */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div className={`w-8 h-8 rounded-xl bg-linear-to-br ${topic.color} flex items-center justify-center text-white text-sm font-bold`}>⚛️</div>
            <h2 className="text-2xl font-black text-slate-900">Still confused? Ask anything</h2>
          </div>
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <div className="flex gap-3">
              <input
                type="text"
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && askAI()}
                placeholder={`Ask something about ${topic.title}...`}
                className="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-800 text-sm placeholder-slate-300 focus:outline-none focus:border-indigo-300 focus:bg-white transition-all"
              />
              <button
                onClick={askAI}
                disabled={aiLoading || !aiQuestion.trim()}
                className={`px-6 py-3 rounded-2xl bg-linear-to-r ${topic.color} text-white font-bold text-sm shadow-md hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200`}
              >
                {aiLoading ? (
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                ) : "Ask →"}
              </button>
            </div>
            {aiAnswer && (
              <div className="mt-5 p-5 bg-linear-to-br from-indigo-50 to-violet-50 border border-indigo-100 rounded-2xl">
                <p className="text-xs font-bold text-indigo-500 mb-3 tracking-widest uppercase">Quantulab AI</p>
                <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">{aiAnswer}</p>
              </div>
            )}
          </div>
        </section>

        {/* Related Topics */}
        {related.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-2xl font-black text-slate-900">Related Topics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((t) => (
                <Link key={t.slug} href={`/topics/${t.slug}`}
                  className={`group flex flex-col bg-linear-to-br ${t.bg} border ${t.border} rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300`}>
                  <div className={`w-10 h-10 rounded-xl bg-linear-to-br ${t.color} flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform`}>
                    {t.icon}
                  </div>
                  <h3 className="font-black text-slate-900 text-sm mb-1">{t.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{t.desc}</p>
                  <span className="text-xs font-semibold text-indigo-500 mt-3">Explore →</span>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}