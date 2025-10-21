import { useEffect } from "react";
import { motion } from "motion/react";
import {
  Terminal,
  Github,
  Twitter,
  Linkedin,
  ArrowRight,
  Zap,
  Code2,
  Cpu,
  Network,
  Binary,
  Sparkles,
  Server,
  Database,
  Cloud,
} from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import { TerminalHero } from "./components/TerminalHero";
import { MetricsWall } from "./components/MetricsWall";
import { ValidationDashboard } from "./components/ValidationDashboard";
import { TechStackForm } from "./components/TechStackForm";
import { TechSocialProof } from "./components/TechSocialProof";

// Import the CSS file (make sure to import it in your main CSS file or here)
import "./styles/cyberpunk.css";

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] overflow-hidden mx-auto">
      <Toaster />

      {/* Cyberpunk Background Elements */}
      <div className="fixed inset-0 cyberpunk-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 circuit-lines pointer-events-none" />
      <div className="fixed inset-0 floating-particles pointer-events-none" />
      <div className="fixed inset-0 scanlines pointer-events-none" />

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 border-b border-[#00F0FF]/20 backdrop-blur-xl bg-[#0A0A0A]/90"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center justify-between h-16">
            {/* Holographic Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#00F0FF] to-[#FF00FF] flex items-center justify-center relative holographic-effect">
                <Cpu className="w-4 h-4 text-black relative z-10" />
              </div>
              <div>
                <div className="text-white font-medium bg-gradient-to-r from-[#00F0FF] to-[#FF00FF] bg-clip-text text-transparent">
                  MicroSaaS Weekly
                </div>
                <div className="text-xs text-[#888888] font-mono">
                  v2.0.0
                </div>
              </div>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {['/home', '/archive', '/api-docs', '/lab'].map((item, index) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  href="#"
                  className="text-gray-400 hover:text-[#00F0FF] transition-all duration-300 font-mono text-sm group"
                >
                  <span className="text-[#FF00FF]">~</span>
                  {item}
                  <div className="h-0.5 bg-gradient-to-r from-[#00F0FF] to-[#FF00FF] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-[#00F0FF] to-[#FF00FF] rounded-md text-black font-semibold text-sm font-mono border border-[#00F0FF] glow-effect"
              >
                <Zap className="w-4 h-4 inline mr-2" />
                INIT_SUBSCRIBE
              </motion.button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 mx-auto lg:max-w-6xl">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00F0FF]/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF00FF]/10 rounded-full blur-[100px]" />

        {/* Floating Tech Elements */}
        <div className="absolute top-20 right-20 w-64 h-64">
          <div className="floating-tech-element type-a" />
        </div>
        <div className="absolute bottom-20 left-20 w-80 h-80">
          <div className="floating-tech-element type-b" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
          <div className="w-full">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/5 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse glow-blue" />
                <span className="text-xs text-[#00F0FF] font-mono tracking-wider">
                  SYSTEM_ACTIVE // READY_FOR_DEPLOYMENT
                </span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-8 font-bold leading-tight">
                <span className="bg-gradient-to-r from-[#00F0FF] via-[#FF00FF] to-[#00F0FF] bg-clip-text text-transparent animate-gradient">
                  Build What Matters,
                </span>
                <br />
                <span className="text-white">
                  Ship What Sells
                </span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                AI-validated micro SaaS concepts with real-time market data. 
                <span className="text-[#00F0FF] font-mono ml-2">
                  {">"} npm run validate
                </span>
              </p>
            </motion.div>

            {/* Terminal Hero */}
            <TerminalHero />

            {/* Cyber Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                { label: "PROJECTS_VALIDATED", value: "500+", icon: Binary },
                { label: "SUCCESS_RATE", value: "92.3%", icon: Sparkles },
                { label: "ACTIVE_DEVELOPERS", value: "5.2K", icon: Network },
                { label: "AVG_SCORE", value: "84.7", icon: Cpu },
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="p-6 rounded-xl border border-[#00F0FF]/20 bg-[#00F0FF]/5 backdrop-blur-sm hover:border-[#FF00FF]/40 transition-all duration-300 group"
                  >
                    <Icon className="w-8 h-8 text-[#00F0FF] mb-3 group-hover:text-[#FF00FF] transition-colors" />
                    <div className="text-2xl font-bold text-white mb-1 font-mono">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[#888888] font-mono">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Metrics Wall Section */}
      <section className="relative py-20 sm:py-32 mx-auto lg:max-w-6xl">
        <div className="cyberpunk-section-border mx-4">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <MetricsWall />
          </div>
        </div>
      </section>

      {/* Validation Dashboard */}
      <section className="py-20 bg-gradient-to-b from-[#0A0A0A] via-[#1A1A1A] to-[#0A0A0A] mx-auto lg:max-w-6xl">
        <div className="container mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <ValidationDashboard />
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 relative">
        <div className="cyberpunk-section-border mx-4">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="mb-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF00FF]/30 bg-[#FF00FF]/5 mb-6"
              >
                <Binary className="w-4 h-4 text-[#FF00FF]" />
                <span className="text-sm text-[#FF00FF] font-mono">
                  DEPLOY_NOW
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold mb-6"
              >
                <span className="bg-gradient-to-r from-[#00F0FF] to-[#FF00FF] bg-clip-text text-transparent">
                  Ready to Deploy?
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-gray-300 text-lg max-w-2xl mx-auto"
              >
                Join 5,247+ developers in the future of micro SaaS development
              </motion.p>
            </div>

            <TechStackForm />
          </div>
        </div>

        {/* API Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 max-w-6xl mx-auto px-4"
        >
          <div className="code-block rounded-xl border border-[#00F0FF]/20 bg-[#00F0FF]/5 backdrop-blur-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-[#888888]">
                <Code2 className="w-4 h-4 text-[#00F0FF]" />
                <span className="text-sm font-mono">
                  API_ACCESS_READY
                </span>
              </div>
              <button className="text-xs text-[#00F0FF] hover:text-[#FF00FF] transition-colors py-1 px-3 border border-[#00F0FF] rounded-md font-mono">
                EXECUTE_COPY
              </button>
            </div>
            <pre className="text-sm text-[#F5F5F5] overflow-x-auto bg-black/30 rounded-lg p-4 border border-[#00F0FF]/10 font-mono">
              <code>{`curl -X GET "https://api.microsaas.dev/v1/ideas/validated" \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json"

// Response
{
  "status": "SUCCESS",
  "data": {
    "title": "AI Contract Review SaaS",
    "marketScore": 94,
    "metrics": {
      "marketSize": "$4.2B",
      "competition": "LOW"
    }
  }
}`}</code>
            </pre>
          </div>
        </motion.div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-gradient-to-b from-[#0A0A0A] to-[#1A1A1A] relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <TechSocialProof />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#00F0FF]/20 bg-[#0A0A0A]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="w-full">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-8">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#00F0FF] to-[#FF00FF] flex items-center justify-center holographic-effect">
                  <Cpu className="w-4 h-4 text-black" />
                </div>
                <div>
                  <div className="text-white font-medium bg-gradient-to-r from-[#00F0FF] to-[#FF00FF] bg-clip-text text-transparent">
                    MicroSaaS Weekly
                  </div>
                  <div className="text-xs text-[#888888] font-mono">
                    {">"} building future since 2023
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center gap-6">
                {['Privacy', 'Terms', 'Docs', 'API'].map((link) => (
                  <motion.a
                    key={link}
                    whileHover={{ scale: 1.05, color: '#00F0FF' }}
                    href="#"
                    className="text-[#888888] hover:text-[#00F0FF] transition-colors text-sm font-mono"
                  >
                    {">"} {link}
                  </motion.a>
                ))}
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                {[
                  { icon: Twitter, label: "Twitter" },
                  { icon: Github, label: "GitHub" },
                  { icon: Linkedin, label: "LinkedIn" },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href="#"
                      className="w-10 h-10 rounded-lg border border-[#00F0FF]/20 bg-[#00F0FF]/5 hover:bg-[#00F0FF]/10 flex items-center justify-center text-[#888888] hover:text-[#00F0FF] transition-all duration-300"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="pt-8 border-t border-[#00F0FF]/20 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-sm text-[#888888] font-mono">
                {">"} 2025 MicroSaaS Weekly // Built with React + TypeScript
              </div>
              <div className="flex items-center gap-2 text-sm text-[#888888] font-mono">
                <div className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse glow-blue" />
                <span>SYSTEM_OPERATIONAL</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}