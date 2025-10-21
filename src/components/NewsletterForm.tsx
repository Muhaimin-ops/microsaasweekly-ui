import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner@2.0.3';

interface NewsletterFormProps {
  variant?: 'default' | 'compact';
}

export function NewsletterForm({ variant = 'default' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success("You're subscribed! Check your email for this week's ideas.");
      setEmail('');
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className={`flex ${variant === 'compact' ? 'flex-row gap-2' : 'flex-col sm:flex-row gap-3'}`}>
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 h-12 px-4 border-2 border-gray-200 focus:border-[#2563EB]"
        />
        <Button
          type="submit"
          disabled={isLoading}
          className="h-12 px-8 bg-[#2563EB] hover:bg-[#1d4ed8] text-white whitespace-nowrap"
        >
          {isLoading ? 'Subscribing...' : "Get This Week's Ideas"}
        </Button>
      </div>
      <p className="text-sm text-[#64748B] mt-3 text-center">
        Join 5,000+ founders and investors · No spam, unsubscribe anytime
      </p>
    </form>
  );
}
