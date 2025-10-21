import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { ChevronLeft, ChevronRight, TrendingUp, Users, DollarSign, Target } from 'lucide-react';

const pastIdeas = [
  {
    id: 1,
    title: 'AI-Powered Contract Review Assistant',
    category: 'Legal Tech',
    status: 'Most Popular',
    problem: 'Small law firms and freelance lawyers spend 10-15 hours per week reviewing standard contracts manually.',
    solution: 'AI tool that analyzes contracts, flags risky clauses, suggests improvements, and maintains a knowledge base of past reviews.',
    marketSize: '$4.2B',
    competition: 'Low',
    revenue: '$75K MRR',
    marketScore: 88,
    timeframe: '3-4 months',
    investment: '$15K',
  },
  {
    id: 2,
    title: 'Automated Proposal Generator for Agencies',
    category: 'Marketing Tech',
    status: 'Last Week',
    problem: 'Marketing agencies waste 20+ hours monthly creating custom proposals from scratch for each client pitch.',
    solution: 'Template-based proposal builder with AI customization, pricing calculator, and e-signature integration.',
    marketSize: '$2.8B',
    competition: 'Medium',
    revenue: '$50K MRR',
    marketScore: 82,
    timeframe: '2-3 months',
    investment: '$10K',
  },
  {
    id: 3,
    title: 'Client Risk Assessment Platform',
    category: 'Finance Tech',
    status: 'Investor Favorite',
    problem: 'B2B service providers lack tools to assess client payment risk before signing contracts, leading to bad debt.',
    solution: 'Dashboard that aggregates public data, payment history APIs, and company signals to score client reliability.',
    marketSize: '$3.5B',
    competition: 'Low',
    revenue: '$60K MRR',
    marketScore: 90,
    timeframe: '4-5 months',
    investment: '$20K',
  },
];

export function IdeaCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<typeof pastIdeas[0] | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % pastIdeas.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + pastIdeas.length) % pastIdeas.length);
  };

  const currentIdea = pastIdeas[currentIndex];

  return (
    <>
      <div className="relative">
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.4 }}
            >
              <Card
                className="p-8 border-2 hover:border-[#2563EB] transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => setSelectedIdea(currentIdea)}
              >
                <div className="flex items-start gap-3 mb-6">
                  <Badge className="bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20">
                    {currentIdea.category}
                  </Badge>
                  <Badge className="bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20">
                    {currentIdea.status}
                  </Badge>
                </div>

                <h3 className="text-2xl text-gray-900 dark:text-white mb-4">
                  {currentIdea.title}
                </h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Problem
                    </p>
                    <p className="text-gray-900 dark:text-gray-100">
                      {currentIdea.problem}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Solution
                    </p>
                    <p className="text-gray-900 dark:text-gray-100">
                      {currentIdea.solution}
                    </p>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    height: isHovered ? 'auto' : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-[#2563EB]" />
                        <p className="text-sm text-gray-600 dark:text-gray-400">Market Score</p>
                      </div>
                      <p className="text-xl text-[#2563EB]">{currentIdea.marketScore}/100</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Users className="w-4 h-4 text-[#10B981]" />
                        <p className="text-sm text-gray-600 dark:text-gray-400">Competition</p>
                      </div>
                      <p className="text-xl text-[#10B981]">{currentIdea.competition}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <DollarSign className="w-4 h-4 text-[#2563EB]" />
                        <p className="text-sm text-gray-600 dark:text-gray-400">Investment</p>
                      </div>
                      <p className="text-xl text-gray-900 dark:text-white">{currentIdea.investment}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Target className="w-4 h-4 text-[#10B981]" />
                        <p className="text-sm text-gray-600 dark:text-gray-400">Timeframe</p>
                      </div>
                      <p className="text-xl text-gray-900 dark:text-white">{currentIdea.timeframe}</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ opacity: isHovered ? 1 : 0.7 }}
                  className="mt-6 text-center text-sm text-[#2563EB]"
                >
                  Click to view full analysis →
                </motion.div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <Button
            onClick={prevSlide}
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <div className="flex gap-2">
            {pastIdeas.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[#2563EB] w-8'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextSlide}
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Detailed View Modal */}
      <Dialog open={!!selectedIdea} onOpenChange={() => setSelectedIdea(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-3xl">{selectedIdea?.title}</DialogTitle>
            <DialogDescription>
              Full validation report including problem statement, solution overview, and market metrics
            </DialogDescription>
          </DialogHeader>
          
          {selectedIdea && (
            <div className="space-y-6">
              <div className="flex gap-3">
                <Badge className="bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20">
                  {selectedIdea.category}
                </Badge>
                <Badge className="bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20">
                  {selectedIdea.status}
                </Badge>
              </div>

              <div>
                <h4 className="text-gray-900 dark:text-white mb-2">The Problem</h4>
                <p className="text-gray-600 dark:text-gray-400">{selectedIdea.problem}</p>
              </div>

              <div>
                <h4 className="text-gray-900 dark:text-white mb-2">The Solution</h4>
                <p className="text-gray-600 dark:text-gray-400">{selectedIdea.solution}</p>
              </div>

              <div className="grid grid-cols-2 gap-6 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Market Size</p>
                  <p className="text-2xl text-[#2563EB]">{selectedIdea.marketSize}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Revenue Potential</p>
                  <p className="text-2xl text-[#10B981]">{selectedIdea.revenue}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Competition Level</p>
                  <p className="text-2xl text-gray-900 dark:text-white">{selectedIdea.competition}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Market Score</p>
                  <p className="text-2xl text-[#2563EB]">{selectedIdea.marketScore}/100</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-center text-gray-600 dark:text-gray-400 mb-4">
                  Subscribe to get full validation reports like this every week
                </p>
                <Button className="w-full h-12 bg-[#2563EB] hover:bg-[#1d4ed8] text-white">
                  Get Weekly Ideas
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
