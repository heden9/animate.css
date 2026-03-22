import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-gray/30 pt-24 pb-12 px-6">
      <div className="w-full max-w-md bg-white p-8 md:p-12 shadow-sm border border-brand-gray-dark">
        <div className="mb-10 text-center">
          <h1 className="font-display font-bold text-3xl tracking-tighter uppercase mb-2">
            {isLogin ? 'Welcome Back' : 'Join the Club'}
          </h1>
          <p className="text-brand-dark/60 text-sm">
            {isLogin 
              ? 'Enter your details to access your account.' 
              : 'Create an account for exclusive drops.'}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.form
            key={isLogin ? 'login' : 'register'}
            initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/70">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full border-b-2 border-brand-gray-dark py-3 focus:outline-none focus:border-brand-dark transition-colors bg-transparent"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/70">Email</label>
              <div className="relative">
                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 text-brand-dark/40" size={20} />
                <input 
                  type="email" 
                  placeholder="you@example.com"
                  className="w-full border-b-2 border-brand-gray-dark py-3 pl-8 focus:outline-none focus:border-brand-dark transition-colors bg-transparent"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/70">Password</label>
              <div className="relative">
                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 text-brand-dark/40" size={20} />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full border-b-2 border-brand-gray-dark py-3 pl-8 focus:outline-none focus:border-brand-dark transition-colors bg-transparent"
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-xs font-bold uppercase tracking-wider text-brand-dark/60 hover:text-brand-purple transition-colors">
                  Forgot Password?
                </button>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-brand-yellow text-brand-dark py-4 font-bold text-sm tracking-wider uppercase hover:bg-brand-dark hover:text-white transition-colors flex items-center justify-center gap-2 group mt-8"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.form>
        </AnimatePresence>

        <div className="mt-8 text-center border-t border-brand-gray-dark pt-8">
          <p className="text-sm text-brand-dark/60">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold text-brand-dark hover:text-brand-purple transition-colors uppercase tracking-wider ml-2"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
