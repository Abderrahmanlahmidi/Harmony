import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button, cn } from "harmony-react-ui";
import { useDarkMode } from "../hooks/useDarkMode";
import { github } from "../constants/socialConstants";
import {
  CONTAINER_VARIANTS,
  FEATURE_CARDS,
  FAVICON_PATH,
  ITEM_VARIANTS,
  TECH_STACK,
} from "../constants/home.data";

export default function Home() {
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useDarkMode();
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText("npm i harmony-react-ui");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickStats = [
    { label: "Components", value: "40+" },
    { label: "Design Tokens", value: "120+" },
    { label: "Motion Ready", value: "Framer" },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 selection:bg-primary selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-1/3 -left-32 h-[360px] w-[360px] rounded-full bg-secondary/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.2]" />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-[100]">
        <div className="max-w-7xl mx-auto px-6 pt-6">
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50/80 backdrop-blur-xl px-4 py-3 transition-all",
              scrolled ? "shadow-lg shadow-neutral-900/10" : "shadow-none"
            )}
          >
            <button
              className="flex items-center gap-3"
              onClick={() => navigate("/")}
            >
              <img src={FAVICON_PATH} alt="Harmony" className="w-9 h-9" />
              <div className="text-left">
                <div className="text-sm font-semibold text-neutral-500 uppercase tracking-[0.3em]">
                  Harmony
                </div>
                <div className="text-lg font-black tracking-tight">
                  UI Library
                </div>
              </div>
            </button>

            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-600">
              <button
                onClick={() => navigate("/system")}
                className="hover:text-neutral-900 transition-colors"
              >
                Documentation
              </button>
              <button
                onClick={() => navigate("/system")}
                className="hover:text-neutral-900 transition-colors"
              >
                Components
              </button>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-neutral-900 transition-colors"
              >
                GitHub
              </a>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="h-10 w-10 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 hover:text-neutral-900 transition-colors flex items-center justify-center"
                aria-label="Toggle theme"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <Button
                variant="primary"
                size="sm"
                className="rounded-xl px-5"
                onClick={() => navigate("/system")}
              >
                Get Started
              </Button>
            </div>

            <button
              className="md:hidden h-10 w-10 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-900 flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-24 left-0 right-0 z-[90] px-6 md:hidden"
          >
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 space-y-3 shadow-xl">
              <button
                onClick={() => {
                  navigate("/system");
                  setIsMenuOpen(false);
                }}
                className="w-full px-4 py-3 rounded-xl bg-neutral-100 text-left font-semibold"
              >
                Documentation
              </button>
              <button
                onClick={() => {
                  navigate("/system");
                  setIsMenuOpen(false);
                }}
                className="w-full px-4 py-3 rounded-xl bg-neutral-100 text-left font-semibold"
              >
                Components
              </button>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-3 rounded-xl bg-neutral-100 font-semibold"
              >
                GitHub
              </a>
              <button
                onClick={toggleTheme}
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 font-semibold flex items-center justify-center gap-2"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                {isDarkMode ? "Light Mode" : "Dark Mode"}
              </button>
              <Button
                variant="primary"
                size="lg"
                className="w-full rounded-xl"
                onClick={() => {
                  navigate("/system");
                  setIsMenuOpen(false);
                }}
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section className="pt-40 pb-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
            <motion.div
              className="space-y-10"
              variants={CONTAINER_VARIANTS}
              initial="hidden"
              animate="visible"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-neutral-200 bg-neutral-100 text-xs font-semibold uppercase tracking-[0.2em]">
                <Sparkles className="w-4 h-4 text-primary" />
                Harmony UI System
              </div>

              <motion.h1
                variants={ITEM_VARIANTS}
                className="text-5xl md:text-7xl font-black tracking-tight leading-[1.02]"
              >
                Build calm, scalable interfaces with a{" "}
                <span className="text-primary italic">single source</span> of
                truth.
              </motion.h1>

              <motion.p
                variants={ITEM_VARIANTS}
                className="text-lg md:text-xl text-neutral-600 max-w-2xl leading-relaxed"
              >
                Harmony is a modern design system built for teams who care about
                consistency, speed, and craft. Every component ships with
                accessible defaults, motion-ready interactions, and clean
                documentation.
              </motion.p>

              <motion.div
                variants={ITEM_VARIANTS}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="h-14 px-8 rounded-2xl"
                  rightIcon={<ArrowRight size={20} />}
                  onClick={() => navigate("/system")}
                >
                  Explore Docs
                </Button>
                <button
                  className={cn(
                    "h-14 px-8 rounded-2xl border border-neutral-200 font-semibold flex items-center gap-3 justify-center transition-colors",
                    copied
                      ? "bg-success/10 text-success border-success/30"
                      : "bg-neutral-100 hover:bg-neutral-200"
                  )}
                  onClick={copyToClipboard}
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? "Copied!" : "npm i harmony-react-ui"}
                </button>
              </motion.div>

              <motion.div
                variants={ITEM_VARIANTS}
                className="grid grid-cols-3 gap-4 pt-4"
              >
                {quickStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-neutral-200 bg-neutral-100 px-4 py-3"
                  >
                    <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                      {stat.label}
                    </div>
                    <div className="text-xl font-bold text-neutral-900">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                variants={ITEM_VARIANTS}
                className="flex flex-wrap gap-4 pt-2"
              >
                {TECH_STACK.map((tech, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600"
                  >
                    {tech.icon}
                    {tech.name}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="absolute -top-10 -right-6 h-32 w-32 rounded-3xl border border-neutral-200 bg-neutral-100/80 backdrop-blur-sm rotate-6" />
              <div className="rounded-[32px] border border-neutral-200 bg-neutral-50/90 p-6 shadow-2xl">
                <div className="flex items-center justify-between text-xs text-neutral-500 uppercase tracking-[0.2em]">
                  <span>System Overview</span>
                  <span className="text-primary font-semibold">v1.0</span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-neutral-100 p-4">
                    <div className="text-xs text-neutral-500">Active Users</div>
                    <div className="text-2xl font-bold text-neutral-900">
                      12.4k
                    </div>
                    <div className="text-xs text-success">+8.2%</div>
                  </div>
                  <div className="rounded-2xl bg-neutral-100 p-4">
                    <div className="text-xs text-neutral-500">Completion</div>
                    <div className="text-2xl font-bold text-neutral-900">
                      92%
                    </div>
                    <div className="text-xs text-primary">Stable</div>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl bg-neutral-100 p-4">
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>Weekly Activity</span>
                    <span>Mon - Sun</span>
                  </div>
                  <div className="mt-4 grid grid-cols-7 gap-2">
                    {[6, 8, 5, 9, 7, 10, 8].map((value, index) => (
                      <div
                        key={index}
                        className="flex items-end h-16"
                      >
                        <div
                          className="w-full rounded-full bg-primary/60"
                          style={{ height: `${value * 6}px` }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-10 left-10 rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-5 shadow-xl">
                <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  Release
                </div>
                <div className="text-xl font-bold text-neutral-900">
                  Harmony UI 1.0
                </div>
                <div className="text-xs text-neutral-500 mt-1">
                  Component library ready.
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURE_CARDS.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="group rounded-3xl border border-neutral-200 bg-neutral-50 p-6 hover:bg-neutral-100 transition-colors"
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:-translate-y-1",
                      feature.bg,
                      feature.color
                    )}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full border border-neutral-200 bg-neutral-100 text-xs font-semibold uppercase tracking-[0.25em]">
                Design System
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                Crafted for teams shipping at scale.
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed">
                Harmony gives you a single visual language across products.
                Build faster with reusable patterns, precise tokens, and clear
                component documentation.
              </p>
              <ul className="space-y-3 text-sm text-neutral-600">
                {[
                  "Semantic color tokens with accessible contrast.",
                  "Motion-first components powered by Framer Motion.",
                  "Composable layout primitives for dashboards and apps.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                variant="secondary"
                size="lg"
                className="rounded-2xl"
                rightIcon={<ArrowRight size={18} />}
                onClick={() => navigate("/system")}
              >
                Browse Components
              </Button>
            </div>

            <div className="relative">
              <div className="rounded-[32px] border border-neutral-200 bg-neutral-50 p-6 shadow-xl">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-neutral-500">
                  <span>Component Preview</span>
                  <span className="text-primary font-semibold">Live</span>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-neutral-100 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">
                          Growth Metrics
                        </div>
                        <div className="text-xs text-neutral-500">
                          Weekly active users
                        </div>
                      </div>
                      <div className="text-lg font-bold text-neutral-900">
                        +14%
                      </div>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-neutral-200">
                      <div className="h-2 w-3/4 rounded-full bg-primary" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-neutral-100 p-4">
                      <div className="text-xs text-neutral-500">Tokens</div>
                      <div className="text-xl font-bold">120+</div>
                    </div>
                    <div className="rounded-2xl bg-neutral-100 p-4">
                      <div className="text-xs text-neutral-500">Themes</div>
                      <div className="text-xl font-bold">Light + Dark</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-6 rounded-3xl border border-neutral-200 bg-neutral-50 px-5 py-4 shadow-lg">
                <div className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  Docs
                </div>
                <div className="text-lg font-bold">Guides & API</div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-5xl mx-auto px-6 text-center space-y-8">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              Ready to harmonize your product?
            </h2>
            <p className="text-lg text-neutral-600">
              Build faster with a system that stays consistent across teams,
              screens, and experiences.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                className="rounded-2xl px-10"
                onClick={() => navigate("/system")}
              >
                Get Started
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-2xl px-10"
                onClick={() => window.open(github, "_blank")}
              >
                View on GitHub
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={FAVICON_PATH} alt="" className="w-8 h-8" />
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Harmony UI
              </div>
              <div className="text-base font-bold text-neutral-900">
                Design System
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-500 font-semibold">
            <button onClick={() => navigate("/system")}>Documentation</button>
            <button onClick={() => navigate("/system")}>Components</button>
            <a href={github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-neutral-400">
            (c) 2026 Harmony UI
          </div>
        </div>
      </footer>
    </div>
  );
}
