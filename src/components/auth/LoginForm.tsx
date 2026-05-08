import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface LoginFormProps {
  onLogin: () => void;
  onSwitchToSignup: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin, onSwitchToSignup }) => {
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      toast.error('Please enter your phone number');
      return;
    }
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Successfully logged in!');
      onLogin();
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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
        className="w-full h-12 bg-[#00a884] hover:bg-[#06cf9c] text-white font-medium rounded-lg"
        disabled={isLoading}
      >
        {isLoading ? 'Signing in...' : 'Sign In'}
      </Button>
      <div className="text-center">
        <button 
          type="button" 
          onClick={onSwitchToSignup}
          className="text-[#00a884] text-sm font-medium hover:underline"
        >
          Don't have an account? Sign up
        </button>
      </div>
    </form>
  );
};