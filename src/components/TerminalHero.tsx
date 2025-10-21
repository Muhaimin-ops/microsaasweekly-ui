import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Terminal, Sparkles, Zap, TrendingUp } from 'lucide-react';

const terminalLines = [
  { text: 'visitor@microsaas:~$ ./discover-next-big-idea', delay: 0 },
  { text: '█ Validating market trends... [85%] ✓', delay: 800, color: '#00C896' },
  { text: '█ Analyzing competition... [92%] ✓', delay: 1600, color: '#00C896' },
  { text: '█ Calculating ROI potential... [78%] ', delay: 2400, color: '#6C63FF', hasProgress: true },
  { text: '', delay: 3200 },
  { text: '🚀 READY: "AI-Powered Contract Analytics"', delay: 4000, color: '#FFFFFF', isBold: true },
  { text: '⚡ Market Score: 94/100 | Priority: HIGH', delay: 4800, color: '#00C896' },
];

export function TerminalHero() {
  const [displayedLines, setDisplayedLines] = useState<number>(0);
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (displayedLines < terminalLines.length) {
      const line = terminalLines[displayedLines];
      const timer = setTimeout(() => {
        let charIndex = 0;
        const typingInterval = setInterval(() => {
          if (charIndex <= line.text.length) {
            setCurrentText(line.text.slice(0, charIndex));
            charIndex++;
          } else {
            clearInterval(typingInterval);
            setDisplayedLines(displayedLines + 1);
            setCurrentText('');
          }
        }, 30);

        return () => clearInterval(typingInterval);
      }, line.delay);

      return () => clearTimeout(timer);
    } else {
      setIsTyping(false);
    }
  }, [displayedLines]);

  return (
    <div className="relative">
      {/* Terminal Window */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="terminal rounded-lg overflow-hidden shadow-2xl"
      >
        {/* Terminal Header */}
        <div className="terminal-header">
          <div className="terminal-dot bg-red-500"></div>
          <div className="terminal-dot bg-yellow-500"></div>
          <div className="terminal-dot bg-green-500"></div>
          <div className="flex items-center gap-2 ml-4 text-[#999999] text-sm">
            <Terminal className="w-4 h-4" />
            <span>microsaas-weekly — bash — 80×24</span>
          </div>
        </div>

        {/* Terminal Content */}
        <div className="p-6 min-h-[400px] text-sm">
          {terminalLines.slice(0, displayedLines).map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-2"
              style={{ color: line.color || '#00C896' }}
            >
              <span className={line.isBold ? '' : ''}>
                {line.text}
              </span>
              {line.hasProgress && (
                <span className="inline-block ml-2">
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    ████░░░░
                  </motion.span>
                </span>
              )}
            </motion.div>
          ))}
          
          {displayedLines < terminalLines.length && (
            <div style={{ color: terminalLines[displayedLines]?.color || '#00C896' }}>
              {currentText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-current ml-1"
              />
            </div>
          )}

          {!isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 pt-6 border-t border-[#2E2E2E]"
            >
              <div className="flex items-center gap-2 text-[#999999] mb-3">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs">SYSTEM OUTPUT</span>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="glass-dark rounded p-3">
                  <div className="text-xs text-[#999999] mb-1">Market Size</div>
                  <div className="text-lg text-[#6C63FF]">$4.2B</div>
                </div>
                <div className="glass-dark rounded p-3">
                  <div className="text-xs text-[#999999] mb-1">Competition</div>
                  <div className="text-lg text-[#00C896]">LOW</div>
                </div>
                <div className="glass-dark rounded p-3">
                  <div className="text-xs text-[#999999] mb-1">Time to Market</div>
                  <div className="text-lg text-white">3-4mo</div>
                </div>
              </div>

              <div className="mt-4">
                <button className="w-full bg-gradient-to-r from-[#6C63FF] to-[#00C896] hover:opacity-90 transition-opacity text-white py-3 rounded flex items-center justify-center gap-2 glow-purple">
                  <Zap className="w-4 h-4" />
                  Deploy Subscription
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Floating Tech Elements */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#6C63FF] opacity-10 blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, 10, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-[#00C896] opacity-10 blur-3xl"
      />
    </div>
  );
}
