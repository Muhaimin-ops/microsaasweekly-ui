import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { toast } from 'sonner@2.0.3';
import { CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';

const industries = [
  { id: 'micro-saas', label: 'Micro SaaS', icon: '🚀' },
  { id: 'ai-tools', label: 'AI Tools', icon: '🤖' },
  { id: 'dev-products', label: 'Developer Products', icon: '💻' },
  { id: 'marketing-tech', label: 'Marketing Tech', icon: '📊' },
];

const useCases = [
  { id: 'founder', label: 'Founder', description: 'Building your next startup' },
  { id: 'investor', label: 'Investor', description: 'Finding deal flow' },
  { id: 'developer', label: 'Developer', description: 'Looking to build & ship' },
  { id: 'marketer', label: 'Marketer', description: 'Exploring new tools' },
];

export function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedUseCase, setSelectedUseCase] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError('Email is required');
      return false;
    }
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleEmailNext = () => {
    if (validateEmail(email)) {
      setStep(2);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success("🎉 Welcome aboard! Check your email for this week's top ideas.", {
        duration: 5000,
      });
      // Reset form
      setStep(1);
      setEmail('');
      setSelectedIndustry('');
      setSelectedUseCase('');
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Step {step} of {totalSteps}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {Math.round(progress)}% complete
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Email Capture */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-2">
                Get Started
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Enter your email to receive weekly validated ideas
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="text-gray-900 dark:text-white">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) validateEmail(e.target.value);
                  }}
                  onBlur={() => validateEmail(email)}
                  className={`h-12 mt-2 ${emailError ? 'border-red-500' : ''}`}
                />
                {emailError && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-500 text-sm mt-2"
                  >
                    {emailError}
                  </motion.p>
                )}
                {email && !emailError && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2 mt-2 text-green-600"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span className="text-sm">Valid email</span>
                  </motion.div>
                )}
              </div>

              <Button
                onClick={handleEmailNext}
                className="w-full h-12 bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
              >
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>

              <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                Join 5,000+ founders and investors · No spam, unsubscribe anytime
              </p>
            </div>
          </motion.div>
        )}

        {/* Step 2: Industry Selection */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-2">
                What interests you most?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                We'll personalize your newsletter content
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {industries.map((industry) => (
                <motion.button
                  key={industry.id}
                  onClick={() => setSelectedIndustry(industry.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    selectedIndustry === industry.id
                      ? 'border-[#2563EB] bg-blue-50 dark:bg-blue-950'
                      : 'border-gray-200 dark:border-gray-700 hover:border-[#2563EB]'
                  }`}
                >
                  <div className="text-3xl mb-2">{industry.icon}</div>
                  <div className="text-gray-900 dark:text-white">{industry.label}</div>
                </motion.button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1 h-12"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!selectedIndustry}
                className="flex-1 h-12 bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
              >
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Use Case Selection */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-2">
                What best describes you?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Help us tailor insights to your goals
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {useCases.map((useCase) => (
                <motion.button
                  key={useCase.id}
                  onClick={() => setSelectedUseCase(useCase.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    selectedUseCase === useCase.id
                      ? 'border-[#2563EB] bg-blue-50 dark:bg-blue-950'
                      : 'border-gray-200 dark:border-gray-700 hover:border-[#2563EB]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-gray-900 dark:text-white mb-1">
                        {useCase.label}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {useCase.description}
                      </div>
                    </div>
                    {selectedUseCase === useCase.id && (
                      <CheckCircle2 className="w-6 h-6 text-[#2563EB]" />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => setStep(2)}
                variant="outline"
                className="flex-1 h-12"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!selectedUseCase || isLoading}
                className="flex-1 h-12 bg-[#10B981] hover:bg-[#059669] text-white"
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Subscribing...
                  </>
                ) : (
                  <>
                    Complete Signup
                    <CheckCircle2 className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
