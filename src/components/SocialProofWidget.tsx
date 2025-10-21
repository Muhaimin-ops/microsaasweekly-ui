import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const activities = [
  { name: 'Sarah M.', company: 'TechStart Inc', action: 'just subscribed' },
  { name: 'Michael R.', company: 'DevTools Co', action: 'joined the community' },
  { name: 'Emily C.', company: 'InnovateAI', action: 'just subscribed' },
  { name: 'James L.', company: 'CloudScale', action: 'joined the community' },
  { name: 'Lisa K.', company: 'DataFlow Systems', action: 'just subscribed' },
  { name: 'David P.', company: 'MarketBoost', action: 'joined the community' },
  { name: 'Rachel T.', company: 'CodeCraft', action: 'just subscribed' },
  { name: 'Alex W.', company: 'StartupHub', action: 'joined the community' },
];

export function SocialProofWidget() {
  const [currentActivity, setCurrentActivity] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      
      setTimeout(() => {
        setCurrentActivity((prev) => (prev + 1) % activities.length);
        setIsVisible(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const activity = activities[currentActivity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 left-6 z-50 hidden lg:block"
    >
      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 max-w-xs"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                </motion.div>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 dark:text-white">
                  <span className="font-medium">{activity.name}</span> from{' '}
                  <span className="text-[#2563EB]">{activity.company}</span>
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {activity.action}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  Just now
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
