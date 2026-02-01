
import React, { useState } from 'react';
import { User, BadgeType, Language } from '../types';
import { COUNTRIES, Mascot } from '../constants';
import { translations } from '../translations';

interface OnboardingProps {
  onComplete: (user: User) => void;
  lang: Language;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete, lang }) => {
  const t = translations[lang];
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', 
    favoriteFood: '', favoriteMusic: '', interests: '', 
    gender: t.man, country: COUNTRIES[0],
    photo: 'https://picsum.photos/200'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      photo: formData.photo || `https://picsum.photos/seed/${formData.name}/200`,
      favoriteFood: formData.favoriteFood,
      favoriteMusic: formData.favoriteMusic,
      interests: formData.interests,
      gender: formData.gender,
      country: formData.country,
      friends: [],
      followers: 0,
      likes: 0,
      isVerified: false,
      createdAt: Date.now(),
      badges: []
    };
    onComplete(newUser);
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 max-w-md mx-auto">
      <div className="mb-6 flex justify-center">
        <Mascot size="w-32 h-32" />
      </div>
      
      <div className="w-full bg-white dark:bg-slate-800 shadow-2xl rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
        <h2 className="text-3xl font-black text-center mb-2">{t.welcome}</h2>
        <p className="text-slate-500 text-center mb-8">{t.joinSwarm}</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">{t.fullName}</label>
                <input required name="name" value={formData.name} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{t.email}</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{t.password}</label>
                <input required type="password" name="password" value={formData.password} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="••••••••" />
              </div>
              <button type="button" onClick={() => setStep(2)} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-lg">{t.next}</button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
               <div>
                <label className="block text-sm font-bold mb-1">Profile Picture URL</label>
                <input name="photo" value={formData.photo} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{t.favFood}</label>
                <input required name="favoriteFood" value={formData.favoriteFood} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Pizza, Sushi, Burger..." />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{t.musicStyle}</label>
                <input required name="favoriteMusic" value={formData.favoriteMusic} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Rock, Jazz, Phonk..." />
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{t.interests}</label>
                <textarea name="interests" value={formData.interests} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Coding, Hiking, Gaming..." />
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 border border-slate-300 dark:border-slate-600 py-3 rounded-xl font-bold">{t.back}</button>
                <button type="button" onClick={() => setStep(3)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-lg">{t.next}</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-1">{t.gender}</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value={t.man}>{t.man}</option>
                  <option value={t.woman}>{t.woman}</option>
                  <option value={t.noSay}>{t.noSay}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-1">{t.country}</label>
                <select name="country" value={formData.country} onChange={handleChange} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none">
                  {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <p className="text-xs text-slate-400 mt-1 italic">* You can only join servers from your country!</p>
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(2)} className="flex-1 border border-slate-300 dark:border-slate-600 py-3 rounded-xl font-bold">{t.back}</button>
                <button type="submit" className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black py-3 rounded-xl transition shadow-lg">{t.enter}</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
