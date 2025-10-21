import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, DollarSign, Clock, Activity } from 'lucide-react';

interface Metric {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  icon: any;
  color: string;
  change?: string;
}

export function MetricsWall() {
  const [metrics, setMetrics] = useState<Metric[]>([
    { label: 'Ideas This Week', value: 47, suffix: '', icon: TrendingUp, color: '#6C63FF', change: '+12%' },
    { label: 'Success Rate', value: 92.3, suffix: '%', icon: Activity, color: '#00C896', change: '+5.2%' },
    { label: 'Active Founders', value: 2100, suffix: '', icon: Users, color: '#6C63FF', change: '+234' },
    { label: 'Avg. Score', value: 84.7, suffix: '/100', icon: TrendingUp, color: '#00C896', change: '+2.1' },
    { label: 'Funding Raised', value: 4.2, suffix: 'M', prefix: '$', icon: DollarSign, color: '#6C63FF', change: '+$1.2M' },
    { label: 'Time Saved', value: 12.4, suffix: 'K hrs', icon: Clock, color: '#00C896', change: '+3.1K' },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + (Math.random() - 0.5) * 0.1,
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      <div className="relative">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border border-[#6C63FF]/30 mb-4"
          >
            <Activity className="w-4 h-4 text-[#6C63FF]" />
            <span className="text-sm text-[#F5F5F5]">REAL-TIME VALIDATION ENGINE</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl text-white mb-2"
          >
            Live Intelligence Dashboard
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#999999] text-lg"
          >
            Data-driven insights updating every second
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="minimal-card rounded-lg p-6 relative overflow-hidden group"
              >
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:from-[#6C63FF]/10 group-hover:to-[#00C896]/10 transition-all duration-300" />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center`} style={{ backgroundColor: `${metric.color}20`, border: `1px solid ${metric.color}40` }}>
                      <Icon className="w-5 h-5" style={{ color: metric.color }} />
                    </div>
                    
                    {metric.change && (
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className="px-2 py-1 rounded text-xs"
                        style={{ backgroundColor: `${metric.color}20`, color: metric.color }}
                      >
                        {metric.change}
                      </motion.div>
                    )}
                  </div>

                  <div className="mb-2">
                    <motion.div
                      key={metric.value.toFixed(1)}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="text-3xl text-white"
                    >
                      {metric.prefix}{metric.value.toLocaleString('en-US', { maximumFractionDigits: 1 })}{metric.suffix}
                    </motion.div>
                  </div>

                  <div className="text-sm text-[#999999]">{metric.label}</div>

                  {/* Pulse indicator */}
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-3 right-3 w-2 h-2 rounded-full"
                    style={{ backgroundColor: metric.color }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-dark rounded-lg p-6 border border-[#6C63FF]/30"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#00C896] animate-pulse" />
              <span className="text-[#999999] text-sm">
                System Status: <span className="text-[#00C896]">All Services Operational</span>
              </span>
            </div>
            <div className="text-[#999999] text-sm">
              Last Updated: <span className="text-white">Just now</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
