import { useState } from 'react';
import { motion } from 'motion/react';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Zap, Code2, Rocket, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const techStacks = [
  { id: 'react', label: 'React', icon: '⚛️' },
  { id: 'nodejs', label: 'Node.js', icon: '🟢' },
  { id: 'python', label: 'Python', icon: '🐍' },
  { id: 'nextjs', label: 'Next.js', icon: '▲' },
  { id: 'vue', label: 'Vue', icon: '💚' },
  { id: 'golang', label: 'Go', icon: '🔵' },
];

const roles = [
  { id: 'founder', label: 'Founder', icon: Rocket },
  { id: 'developer', label: 'Developer', icon: Code2 },
  { id: 'investor', label: 'Investor', icon: Zap },
];

export function TechStackForm() {
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedStacks, setSelectedStacks] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const toggleStack = (stackId: string) => {
    setSelectedStacks(prev =>
      prev.includes(stackId)
        ? prev.filter(id => id !== stackId)
        : [...prev, stackId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      toast.success('🚀 Deployment successful! Check your inbox.', {
        duration: 5000,
      });
      setEmail('');
      setSelectedRole('');
      setSelectedStacks([]);
    }, 1500);
  };

  return (
    <div className="relative">
      {/* Terminal-Style Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="terminal rounded-lg overflow-hidden shadow-2xl"
      >
        {/* Terminal Header */}
        <div className="terminal-header">
          <div className="terminal-dot bg-red-500"></div>
          <div className="terminal-dot bg-yellow-500"></div>
          <div className="terminal-dot bg-green-500"></div>
          <div className="flex items-center gap-2 ml-4 text-gray-400 text-sm">
            <Code2 className="w-4 h-4" />
            <span>subscribe.sh</span>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8">
          <div className="mb-6">
            <div className="text-[#00D4AA] font-mono text-sm mb-2">
              $ cat subscribe-to-intelligence.txt
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Deploy Your Subscription
            </h3>
            <p className="text-gray-400">
              Join the terminal. Get validated ideas delivered weekly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <div className="text-[#0066FF] font-mono text-sm mb-2">
                → Enter email address:
              </div>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
                className="h-12 bg-black/50 border-[#2a2a2a] text-white focus:border-[#0066FF] font-mono transition-all"
              />
            </div>

            {/* Role Selection */}
            <div>
              <div className="text-[#0066FF] font-mono text-sm mb-3">
                → Select your role:
              </div>
              <div className="grid grid-cols-3 gap-3">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <motion.button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-4 rounded border transition-all ${
                        selectedRole === role.id
                          ? 'border-[#0066FF] bg-[#0066FF]/10 neon-border-blue'
                          : 'border-[#2a2a2a] bg-black/30 hover:border-[#0066FF]/50'
                      }`}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${
                        selectedRole === role.id ? 'text-[#0066FF]' : 'text-gray-400'
                      }`} />
                      <div className={`text-sm font-mono ${
                        selectedRole === role.id ? 'text-white' : 'text-gray-400'
                      }`}>
                        {role.label}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Tech Stack Selection */}
            <div>
              <div className="text-[#0066FF] font-mono text-sm mb-3">
                → Select your tech stack (optional):
              </div>
              <div className="flex flex-wrap gap-2">
                {techStacks.map((stack) => (
                  <motion.button
                    key={stack.id}
                    type="button"
                    onClick={() => toggleStack(stack.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-full border transition-all flex items-center gap-2 ${
                      selectedStacks.includes(stack.id)
                        ? 'border-[#00D4AA] bg-[#00D4AA]/10 text-[#00D4AA]'
                        : 'border-[#2a2a2a] bg-black/30 text-gray-400 hover:border-[#00D4AA]/50'
                    }`}
                  >
                    <span>{stack.icon}</span>
                    <span className="text-sm font-mono">{stack.label}</span>
                    {selectedStacks.includes(stack.id) && (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading || !email || !selectedRole}
              whileHover={!isLoading && email && selectedRole ? { scale: 1.02 } : {}}
              whileTap={!isLoading && email && selectedRole ? { scale: 0.98 } : {}}
              className={`w-full h-14 rounded font-mono font-bold flex items-center justify-center gap-3 transition-all ${
                isLoading || !email || !selectedRole
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#0066FF] to-[#00D4AA] text-white neon-blue hover:opacity-90'
              }`}
            >
              {isLoading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                  <span>Deploying...</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  <span>$ ./deploy-subscription.sh</span>
                </>
              )}
            </motion.button>

            {/* Footer Note */}
            <div className="pt-4 border-t border-gray-800">
              <p className="text-xs text-gray-500 font-mono text-center">
                → 5,247+ developers subscribed | No spam | Unsubscribe anytime
              </p>
            </div>
          </form>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute -z-10 inset-0 bg-gradient-to-r from-[#0066FF]/10 to-[#00D4AA]/10 blur-3xl opacity-30" />
    </div>
  );
}
