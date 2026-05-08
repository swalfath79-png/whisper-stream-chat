import { useState } from 'react';
import { AuthLayout } from './components/auth/AuthLayout';
import { LoginForm } from './components/auth/LoginForm';
import { SignupForm } from './components/auth/SignupForm';
import { ChatLayout } from './components/chat/ChatLayout';
import { Toaster } from './components/ui/sonner';

type AuthStep = 'login' | 'signup' | 'chat';

function App() {
  const [step, setStep] = useState<AuthStep>('login');

  if (step === 'chat') {
    return (
      <div className="min-h-screen bg-background">
        <ChatLayout />
        <Toaster position="top-center" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {step === 'login' && (
        <AuthLayout 
          title="Sign in" 
          subtitle="Use your phone number to sign in to your account."
        >
          <LoginForm 
            onLogin={() => setStep('chat')} 
            onSwitchToSignup={() => setStep('signup')} 
          />
        </AuthLayout>
      )}

      {step === 'signup' && (
        <AuthLayout 
          title="Create account" 
          subtitle="Enter your details to get started with WhatsApp Clone."
        >
          <SignupForm 
            onSignup={() => setStep('chat')} 
            onSwitchToLogin={() => setStep('login')} 
          />
        </AuthLayout>
      )}
      <Toaster position="top-center" />
    </div>
  );
}

export default App;