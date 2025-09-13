import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { useAuth } from '../contexts/AuthContext';
import { XIcon, GithubIcon, GoogleIcon, UserIcon, EnvelopeIcon, LockIcon } from './Icons';
import Tooltip from './Tooltip';

interface AuthModalProps {
  initialView: 'login' | 'signup';
  onClose: () => void;
}

type View = 'login' | 'signup' | 'forgot-password';

const AuthModal: React.FC<AuthModalProps> = ({ initialView, onClose }) => {
  const [view, setView] = useState<View>(initialView);
  const { login, signup, sendPasswordResetEmail } = useAuth();
  
  const modalRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    const modal = modalRef.current;
    const backdrop = backdropRef.current;
    if (modal && backdrop) {
      gsap.to(modal, { y: 20, scale: 0.95, opacity: 0, duration: 0.2, ease: 'power2.in' });
      gsap.to(backdrop, { opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: onClose });
    } else {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    const modal = modalRef.current;
    const backdrop = backdropRef.current;
    if (modal && backdrop) {
      document.body.style.overflow = 'hidden';
      gsap.set(modal, { y: 20, scale: 0.95, opacity: 0 });
      gsap.set(backdrop, { opacity: 0 });

      gsap.to(backdrop, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.to(modal, { y: 0, scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' });
    }
    
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
        document.body.style.overflow = 'auto';
        window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    
    if (view === 'login') {
      const password = formData.get('password') as string;
      login(email, password);
    } else if (view === 'signup') {
      const name = formData.get('name') as string;
      const password = formData.get('password') as string;
      signup(name, email, password);
    } else if (view === 'forgot-password') {
      sendPasswordResetEmail(email);
    }
  };

  const handleGoogleSignIn = () => {
    // This is a mock OAuth flow.
    console.log('Initiating Google OAuth flow...');
    const mockEmail = 'user.from.google@example.com';
    const mockName = 'Google User';
    // On successful authentication, call the login function from context.
    login(mockEmail, undefined, mockName);
  };

  const socialButtons = (
    <>
      <Tooltip text="Sign in with your Google account">
        <button type="button" onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-gray-600 rounded-md hover:bg-gray-700 transition-colors">
          <GoogleIcon className="w-5 h-5" /> Sign in with Google
        </button>
      </Tooltip>
      <Tooltip text="Sign in with your GitHub account">
        <button type="button" className="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-gray-600 rounded-md hover:bg-gray-700 transition-colors">
          <GithubIcon className="w-5 h-5" /> Sign in with GitHub
        </button>
      </Tooltip>
    </>
  );

  const divider = (
    <div className="flex items-center gap-2">
        <hr className="w-full border-gray-600" />
        <span className="text-gray-400 text-sm">OR</span>
        <hr className="w-full border-gray-600" />
    </div>
  );
  
  const getTitle = () => {
    switch(view) {
      case 'login': return 'Welcome Back';
      case 'signup': return 'Create Account';
      case 'forgot-password': return 'Reset Password';
    }
  };

  const getDescription = () => {
     switch(view) {
      case 'login': return 'Sign in to continue to AIONUS';
      case 'signup': return 'Get started with your 14-day free trial.';
      case 'forgot-password': return "Enter your email and we'll send you a link to reset your password.";
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center" role="dialog" aria-modal="true">
      <div ref={backdropRef} onClick={handleClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div ref={modalRef} className="relative bg-gray-800 border border-gray-700 w-full max-w-md rounded-lg shadow-2xl p-8 m-4">
        <div className="absolute top-4 right-4">
          <Tooltip text="Close">
            <button onClick={handleClose} className="text-gray-400 hover:text-white" aria-label="Close">
                <XIcon className="w-6 h-6" />
            </button>
          </Tooltip>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-center text-white">{getTitle()}</h2>
          <p className="text-center text-gray-400 mt-2">{getDescription()}</p>
        </div>
        
        {view === 'login' && (
          <div className="mt-8 space-y-4">
            {socialButtons}
            {divider}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                  <EnvelopeIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="email" name="email" placeholder="Email Address" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
              <div className="relative">
                  <LockIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="password" name="password" placeholder="Password" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
              <div className="text-right -mt-2">
                <button type="button" onClick={() => setView('forgot-password')} className="text-sm font-medium text-indigo-400 hover:underline focus:outline-none">
                  Forgot password?
                </button>
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-md hover:bg-indigo-500 transition-colors !mt-5">
                  Log In
              </button>
            </form>
          </div>
        )}

        {view === 'signup' && (
           <div className="mt-8 space-y-4">
            {socialButtons}
            {divider}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <UserIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" name="name" placeholder="Full Name" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
                </div>
                <div className="relative">
                    <EnvelopeIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="email" name="email" placeholder="Email Address" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
                </div>
                <div className="relative">
                    <LockIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input type="password" name="password" placeholder="Password" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-md hover:bg-indigo-500 transition-colors">
                    Create Account
                </button>
            </form>
          </div>
        )}
        
        {view === 'forgot-password' && (
          <div className="mt-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                  <EnvelopeIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="email" name="email" placeholder="Email Address" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-md hover:bg-indigo-500 transition-colors">
                  Send Reset Link
              </button>
            </form>
          </div>
        )}

        <div className="mt-6 text-center text-sm">
            <p className="text-gray-400">
              {view === 'login' && "Don't have an account? "}
              {view === 'signup' && "Already have an account? "}
              
              {view === 'forgot-password' ? (
                <button onClick={() => setView('login')} className="font-medium text-indigo-400 hover:underline">
                    &larr; Back to Login
                </button>
              ) : (
                <button onClick={() => setView(view === 'login' ? 'signup' : 'login')} className="font-medium text-indigo-400 hover:underline">
                    {view === 'login' ? 'Sign Up' : 'Log In'}
                </button>
              )}
            </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;