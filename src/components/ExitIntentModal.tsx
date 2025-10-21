import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { X, Gift, Sparkles } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("🎁 Bonus unlocked! Check your email for exclusive content.");
    setIsOpen(false);
    setEmail('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-xl border-0 p-0 overflow-hidden" aria-describedby="exit-intent-description">
        <DialogTitle className="sr-only">Special Offer</DialogTitle>
        <DialogDescription id="exit-intent-description" className="sr-only">
          Subscribe now to get a free bonus report with 10 validated ideas
        </DialogDescription>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative"
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] opacity-10" />
          
          <div className="relative p-8">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#2563EB] to-[#10B981] mb-4"
              >
                <Gift className="w-10 h-10 text-white" />
              </motion.div>

              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-3xl text-gray-900 dark:text-white mb-2"
              >
                Wait! Don't Miss This
              </motion.h2>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 dark:text-gray-400"
              >
                Get a <span className="text-[#10B981] font-bold">FREE bonus report</span> when you subscribe
              </motion.p>
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg p-6 mb-6"
            >
              <div className="flex items-start gap-3 mb-3">
                <Sparkles className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-gray-900 dark:text-white mb-1">
                    Exclusive Bonus: "10 Validated Ideas Ready to Launch"
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Complete market analysis, tech stack recommendations, and revenue projections
                  </p>
                </div>
              </div>
              
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  Full validation reports for each idea
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  Go-to-market strategies included
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  Exclusive access to our founder community
                </li>
              </ul>
            </motion.div>

            <motion.form
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12"
              />
              
              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-[#2563EB] to-[#10B981] hover:from-[#1d4ed8] hover:to-[#059669] text-white"
              >
                <Gift className="w-5 h-5 mr-2" />
                Claim My Free Bonus
              </Button>

              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                Join 5,000+ subscribers · No spam, unsubscribe anytime
              </p>
            </motion.form>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              onClick={() => setIsOpen(false)}
              className="w-full mt-4 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              No thanks, I don't want free bonuses
            </motion.button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
