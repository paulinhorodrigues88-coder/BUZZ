
import React, { useState } from 'react';
import { ThemeType, User, Language } from '../types';
import { Mascot } from '../constants';
import { translations } from '../translations';

interface HeaderProps {
  theme: ThemeType;
  lang: Language;
  toggleLang: () => void;
  activeTab: string;
  setActiveTab: (tab: any) => void;
  toggleTheme: () => void;
  currentUser: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, lang, toggleLang, activeTab, setActiveTab, toggleTheme, currentUser, onLogout }) => {
  const t = translations[lang];
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className={`sticky top-0 z-40 w-full border-b backdrop-blur-md ${theme === ThemeType.WHITE ? 'bg-white/80 border-slate-200' : theme === ThemeType.DARK ? 'bg-slate-900/80 border-slate-700' : 'bg-blue-900/80 border-blue-700'}`}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('feed')}>
          <Mascot size="w-10 h-10" />
          <h1 className="text-2xl font-black tracking-tighter">BUZZ</h1>
        </div>

        <nav className="hidden md:flex gap-8 font-medium">
          {['feed', 'servers', 'search', 'meetups', 'profile'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`capitalize transition-colors ${activeTab === tab ? 'text-blue-500 border-b-2 border-blue-500' : 'hover:text-blue-400'}`}
            >
              {(t as any)[tab]}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={toggleLang} className="p-1.5 rounded-lg border border-slate-400 text-xs font-black hover:bg-black/10 transition uppercase">
            {lang}
          </button>
          
          <div className="relative">
            <button onClick={() => setShowMenu(!showMenu)} className="flex items-center gap-2 hover:opacity-80 transition">
              <img src={currentUser.photo} className="w-8 h-8 rounded-full object-cover border-2 border-blue-500" alt="Me" />
              <span className="hidden sm:inline font-semibold text-sm">▾</span>
            </button>
            
            {showMenu && (
              <>
                <div className="fixed inset-0 z-0" onClick={() => setShowMenu(false)}></div>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-10 animate-in zoom-in-95 duration-200 origin-top-right">
                  <div className="p-3 border-b border-slate-100 dark:border-slate-700">
                    <p className="text-xs font-bold text-slate-400 uppercase">Account</p>
                    <div className="flex items-center gap-1">
                      <p className="font-bold truncate">{currentUser.name}</p>
                      {currentUser.isVerified && (
                        <span className="text-blue-500">
                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.25.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        </span>
                      )}
                    </div>
                  </div>
                  <button onClick={() => { setShowMenu(false); onLogout(); }} className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition flex items-center gap-2">
                    <span>🚪</span> Sair da conta
                  </button>
                  <button onClick={() => { setShowMenu(false); onLogout(); }} className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition flex items-center gap-2 border-t border-slate-100 dark:border-slate-700">
                    <span>🔄</span> Trocar perfil
                  </button>
                  <button onClick={() => { setShowMenu(false); toggleTheme(); }} className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition flex items-center gap-2 border-t border-slate-100 dark:border-slate-700">
                    <span>🎨</span> Trocar tema
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
