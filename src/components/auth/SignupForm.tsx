import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface SignupFormProps {
  onSignup: () => void;
  onSwitchToLogin: () => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({ onSignup, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Account created successfully!');
      onSignup();
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input 
          id="name" 
          placeholder="John Doe" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-12 border-[#e9edef] focus:ring-[#00a884] focus:border-[#00a884]"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number</Label>
        <Input 
          id="phone" 
          placeholder="+1 234 567 890" 
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="h-12 border-[#e9edef] focus:ring-[#00a884] focus:border-[#00a884]"
        />
      </div>
      <Button 
        type="submit" 
        className="w-full h-12 bg-[#00a884] hover:bg-[#06cf9c] text-white font-medium rounded-lg mt-4"
        disabled={isLoading}
      >
        {isLoading ? 'Creating account...' : 'Create Account'}
      </Button>
      <div className="text-center pt-2">
        <button 
          type="button" 
          onClick={onSwitchToLogin}
          className="text-[#00a884] text-sm font-medium hover:underline"
        >
          Already have an account? Sign in
        </button>
      </div>
    </form>
  );
};