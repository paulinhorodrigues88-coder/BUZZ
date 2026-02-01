
import React, { useState } from 'react';
import { User, Language } from '../types';
import Onboarding from './Onboarding';
import { Mascot } from '../constants';

interface AuthProps {
  onComplete: (user: User) => void;
  lang: Language;
  allUsers: User[];
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onComplete, lang, allUsers, onLogin }) => {
  const [mode, setMode] = useState<'landing' | 'login' | 'signup'>('landing');

  if (mode === 'signup') {
    return (
      <div className="animate-in slide-in-from-right duration-300">
        <button onClick={() => setMode('landing')} className="ml-8 mt-8 text-blue-500 font-bold">← Back</button>
        <Onboarding onComplete={onComplete} lang={lang} />
      </div>
    );
  }

  if (mode === 'login') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 max-w-md mx-auto animate-in slide-in-from-left duration-300">
        <div className="bg-white dark:bg-slate-800 shadow-2xl rounded-2xl p-8 w-full">
          <h2 className="text-2xl font-black mb-6 text-center">Select Profile</h2>
          <div className="space-y-3">
            {allUsers.map(user => (
              <button 
                key={user.id} 
                onClick={() => onLogin(user)}
                className="w-full flex items-center gap-4 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              >
                <img src={user.photo} className="w-10 h-10 rounded-full" alt={user.name} />
                <div className="text-left">
                  <p className="font-bold">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
              </button>
            ))}
            <button onClick={() => setMode('landing')} className="w-full py-3 text-slate-500 font-bold">Back</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 max-w-md mx-auto">
      <Mascot size="w-48 h-48" />
      <h1 className="text-5xl font-black mt-8 mb-2 tracking-tighter">BUZZ</h1>
      <p className="text-slate-500 mb-12 text-center">Join the most vibrant hive on the web.</p>
      
      <div className="w-full space-y-4">
        <button 
          onClick={() => setMode('signup')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl shadow-xl transition transform hover:scale-105"
        >
          Create Account
        </button>
        <button 
          onClick={() => setMode('login')}
          className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-black py-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700 transition transform hover:scale-105"
        >
          Enter Account
        </button>
      </div>
    </div>
  );
};

export default Auth;
