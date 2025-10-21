import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Star, Code2, Rocket, TrendingUp } from 'lucide-react';

const testimonials = [
  {
    quote: "This newsletter has become my go-to source for validated startup ideas. The data quality is exceptional.",
    author: "Sarah Chen",
    role: "Full-Stack Developer",
    company: "Y Combinator S23",
    stack: "React · Node.js",
    rating: 5,
  },
  {
    quote: "Launched my SaaS in 3 months using an idea from this newsletter. Now at $15K MRR. The validation was spot-on.",
    author: "Marcus Rodriguez",
    role: "Solo Founder",
    company: "TaskFlow",
    stack: "Next.js · PostgreSQL",
    rating: 5,
  },
  {
    quote: "As a developer-turned-investor, I use these insights to spot trends early. Several portfolio companies started here.",
    author: "Emily Watson",
    role: "Venture Partner",
    company: "TechStars",
    stack: "Python · ML",
    rating: 5,
  },
];

const trustedBy = [
  { name: 'Y Combinator', icon: '▲' },
  { name: 'TechStars', icon: '⚡' },
  { name: 'Product Hunt', icon: '🦄' },
  { name: 'Indie Hackers', icon: '🚀' },
];

export function TechSocialProof() {
  return (
    <div className="relative">
      {/* Trusted By Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-dark rounded-lg p-8 mb-12 border border-[#0066FF]/30"
      >
        <div className="text-center mb-6">
          <div className="text-sm text-gray-500 font-mono mb-4">TRUSTED BY DEVELOPERS FROM</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustedBy.map((company, index) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-black/30 border border-[#2a2a2a] hover:border-[#0066FF]/50 transition-all cursor-pointer"
              >
                <div className="text-3xl">{company.icon}</div>
                <div className="text-sm text-gray-400 font-mono">{company.name}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-800">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#0066FF] font-mono mb-1">85%</div>
            <div className="text-sm text-gray-400">Technical Founders</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#00D4AA] font-mono mb-1">4.8/5</div>
            <div className="text-sm text-gray-400">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white font-mono mb-1">2K+</div>
            <div className="text-sm text-gray-400">Developer Reviews</div>
          </div>
        </div>
      </motion.div>

      {/* Testimonials */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#00D4AA]/30 mb-4"
        >
          <Code2 className="w-4 h-4 text-[#00D4AA]" />
          <span className="text-sm text-gray-300 font-mono">COMMUNITY FEEDBACK</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white mb-2"
        >
          Built by Developers, For Developers
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="cyber-card rounded-lg p-6 h-full flex flex-col"
          >
            {/* Rating */}
            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + i * 0.05 }}
                >
                  <Star className="w-4 h-4 fill-[#00D4AA] text-[#00D4AA]" />
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-gray-300 mb-6 flex-1">
              "{testimonial.quote}"
            </blockquote>

            {/* Author Info */}
            <div className="pt-4 border-t border-gray-800">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0066FF] to-[#00D4AA] flex items-center justify-center text-white font-bold">
                  {testimonial.author.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="text-white font-medium mb-1">{testimonial.author}</div>
                  <div className="text-sm text-gray-400 mb-2">{testimonial.role} @ {testimonial.company}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 font-mono">
                    <Code2 className="w-3 h-3" />
                    <span>{testimonial.stack}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* GitHub-style Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 glass-dark rounded-lg p-6 border border-[#0066FF]/30"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#00D4AA] animate-pulse" />
              <span className="text-sm text-gray-400 font-mono">
                <span className="text-[#00D4AA]">127 developers</span> active in the last hour
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-400 text-sm font-mono">
              <Star className="w-4 h-4 text-[#0066FF]" />
              <span>5.2K stars</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-sm font-mono">
              <Rocket className="w-4 h-4 text-[#00D4AA]" />
              <span>2.1K launches</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
