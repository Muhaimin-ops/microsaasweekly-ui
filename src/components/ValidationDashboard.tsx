import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, Users, DollarSign, Clock, ArrowRight, Code2 } from 'lucide-react';

const validatedIdeas = [
  {
    id: 1,
    title: 'AI Contract Review SaaS',
    category: 'Legal Tech',
    marketScore: 94,
    priority: 'HIGH',
    metrics: {
      marketSize: '$4.2B',
      competition: 'LOW',
      timeToMarket: '3-4mo',
      investment: '$15K',
    },
    techStack: ['React', 'Python', 'OpenAI'],
    status: 'validated',
  },
  {
    id: 2,
    title: 'Automated Proposal Builder',
    category: 'Marketing Tech',
    marketScore: 87,
    priority: 'MEDIUM',
    metrics: {
      marketSize: '$2.8B',
      competition: 'MEDIUM',
      timeToMarket: '2-3mo',
      investment: '$10K',
    },
    techStack: ['Next.js', 'Node.js', 'Stripe'],
    status: 'validated',
  },
  {
    id: 3,
    title: 'Client Risk Assessment',
    category: 'Finance Tech',
    marketScore: 91,
    priority: 'HIGH',
    metrics: {
      marketSize: '$3.5B',
      competition: 'LOW',
      timeToMarket: '4-5mo',
      investment: '$20K',
    },
    techStack: ['Vue', 'Go', 'PostgreSQL'],
    status: 'validated',
  },
];

export function ValidationDashboard() {
  return (
    <div className="relative">
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#00D4AA]/30 mb-4"
        >
          <Code2 className="w-4 h-4 text-[#00D4AA]" />
          <span className="text-sm text-gray-300 font-mono">IDEA VALIDATION ENGINE</span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-white mb-2"
        >
          This Week's Validated Ideas
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg"
        >
          Battle-tested concepts ready for deployment
        </motion.p>
      </div>

      <div className="grid gap-6">
        {validatedIdeas.map((idea, index) => (
          <motion.div
            key={idea.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            className="cyber-card rounded-lg overflow-hidden group"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Badge className="bg-[#0066FF]/10 text-[#0066FF] border-[#0066FF]/30 font-mono text-xs">
                      {idea.category}
                    </Badge>
                    <Badge 
                      className={`font-mono text-xs ${
                        idea.priority === 'HIGH' 
                          ? 'bg-[#00D4AA]/10 text-[#00D4AA] border-[#00D4AA]/30' 
                          : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30'
                      }`}
                    >
                      PRIORITY: {idea.priority}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-[#00D4AA] animate-pulse" />
                      <span className="text-xs text-gray-500 font-mono">ACTIVE</span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#0066FF] transition-colors">
                    {idea.title}
                  </h3>
                  
                  {/* Tech Stack */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-gray-500 font-mono">STACK:</span>
                    {idea.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded bg-black/50 border border-[#2a2a2a] text-gray-400 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Market Score */}
                <div className="flex-shrink-0">
                  <div className="relative w-24 h-24">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="#2a2a2a"
                        strokeWidth="6"
                        fill="none"
                      />
                      <motion.circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="#0066FF"
                        strokeWidth="6"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: '0 251.2' }}
                        whileInView={{ 
                          strokeDasharray: `${(idea.marketScore / 100) * 251.2} 251.2` 
                        }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                        className="drop-shadow-[0_0_8px_rgba(0,102,255,0.5)]"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-2xl font-bold text-white font-mono">{idea.marketScore}</div>
                      <div className="text-xs text-gray-400 font-mono">/100</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="code-block rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-3 h-3 text-[#0066FF]" />
                    <span className="text-xs text-gray-500">Market Size</span>
                  </div>
                  <div className="text-lg font-bold text-[#0066FF] font-mono">
                    {idea.metrics.marketSize}
                  </div>
                </div>

                <div className="code-block rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-3 h-3 text-[#00D4AA]" />
                    <span className="text-xs text-gray-500">Competition</span>
                  </div>
                  <div className="text-lg font-bold text-[#00D4AA] font-mono">
                    {idea.metrics.competition}
                  </div>
                </div>

                <div className="code-block rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-3 h-3 text-white" />
                    <span className="text-xs text-gray-500">Time to Market</span>
                  </div>
                  <div className="text-lg font-bold text-white font-mono">
                    {idea.metrics.timeToMarket}
                  </div>
                </div>

                <div className="code-block rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-3 h-3 text-[#0066FF]" />
                    <span className="text-xs text-gray-500">Investment</span>
                  </div>
                  <div className="text-lg font-bold text-white font-mono">
                    {idea.metrics.investment}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-[#0066FF] hover:text-[#00D4AA] transition-colors font-mono text-sm group/btn"
              >
                <span>View Full Analysis</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            {/* Hover Glow Effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#0066FF]/0 via-[#0066FF]/5 to-[#00D4AA]/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            />
          </motion.div>
        ))}
      </div>

      {/* View All CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 text-center"
      >
        <button className="px-8 py-4 bg-gradient-to-r from-[#0066FF] to-[#00D4AA] text-white font-mono font-bold rounded-lg neon-blue hover:opacity-90 transition-opacity">
          Subscribe for Weekly Ideas →
        </button>
      </motion.div>
    </div>
  );
}
