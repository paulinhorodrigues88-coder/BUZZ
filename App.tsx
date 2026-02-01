
import React, { useState, useEffect } from 'react';
import { ThemeType, User, Post, Server, Meetup, BadgeType, Language } from './types';
import { ThemeWrapper } from './components/ThemeWrapper';
import Auth from './views/Auth';
import Feed from './views/Feed';
import Servers from './views/Servers';
import ProfileView from './views/Profile';
import SearchView from './views/Search';
import MeetupsView from './views/Meetups';
import Header from './components/Header';
import { translations } from './translations';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<ThemeType>(ThemeType.WHITE);
  const [lang, setLang] = useState<Language>(Language.PT);
  const [activeTab, setActiveTab] = useState<'feed' | 'servers' | 'search' | 'profile' | 'meetups'>('feed');
  const [viewedUserId, setViewedUserId] = useState<string | null>(null);
  
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [allServers, setAllServers] = useState<Server[]>([]);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [allMeetups, setAllMeetups] = useState<Meetup[]>([]);

  const t = translations[lang];

  useEffect(() => {
    const dummyUsers: User[] = [
      {
        id: 'u2', name: 'Alice Smith', email: 'alice@buzz.com', photo: 'https://picsum.photos/seed/alice/200',
        favoriteFood: 'Pizza', favoriteMusic: 'Pop', interests: 'Gaming', gender: 'Mulher',
        country: 'Brazil', friends: [], followers: 1200, likes: 500, isVerified: true,
        createdAt: Date.now() - 400 * 24 * 60 * 60 * 1000, badges: [BadgeType.VERIFIED, BadgeType.YEAR_ONE]
      },
      {
        id: 'u3', name: 'Bob Johnson', email: 'bob@buzz.com', photo: 'https://picsum.photos/seed/bob/200',
        favoriteFood: 'Sushi', favoriteMusic: 'Rock', interests: 'Cooking', gender: 'Homem',
        country: 'USA', friends: [], followers: 150, likes: 80, isVerified: false,
        createdAt: Date.now(), badges: []
      }
    ];
    setAllUsers(dummyUsers);
    
    const dummyServers: Server[] = [
      { id: 's1', name: 'Gamerz BR', ownerId: 'u2', country: 'Brazil', description: 'Chat para gamers brasileiros!', maxMembers: 20, currentMembers: ['u2'], closingTime: '23:00', isClosed: false },
      { id: 's2', name: 'Foodies Only', ownerId: 'u3', country: 'USA', description: 'Discussing recipes', maxMembers: 20, currentMembers: ['u3'], closingTime: '20:00', isClosed: false }
    ];
    setAllServers(dummyServers);
  }, []);

  const handleOnboardingComplete = (user: User) => {
    setCurrentUser(user);
    setAllUsers(prev => [...prev, user]);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    setAllUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev === ThemeType.WHITE) return ThemeType.DARK;
      if (prev === ThemeType.DARK) return ThemeType.BLUE;
      return ThemeType.WHITE;
    });
  };

  const toggleLang = () => {
    setLang(prev => {
      if (prev === Language.PT) return Language.EN;
      if (prev === Language.EN) return Language.ES;
      return Language.PT;
    });
  };

  const logout = () => {
    setCurrentUser(null);
    setViewedUserId(null);
    setActiveTab('feed');
  };

  const openProfile = (id: string) => {
    if (id === currentUser?.id) {
      setActiveTab('profile');
      setViewedUserId(null);
    } else {
      setViewedUserId(id);
    }
  };

  if (!currentUser) {
    return (
      <ThemeWrapper theme={theme}>
        <div className="flex justify-end gap-2 p-4">
           <button onClick={toggleLang} className="p-2 rounded-xl bg-white/10 border border-slate-300 dark:border-slate-600 font-bold uppercase">{lang}</button>
           <button onClick={toggleTheme} className="p-2 rounded-xl bg-white/10 border border-slate-300 dark:border-slate-600 font-bold">Theme</button>
        </div>
        <Auth onComplete={handleOnboardingComplete} lang={lang} allUsers={allUsers} onLogin={setCurrentUser} />
      </ThemeWrapper>
    );
  }

  const userToView = viewedUserId ? allUsers.find(u => u.id === viewedUserId) : null;

  return (
    <ThemeWrapper theme={theme}>
      <Header 
        theme={theme} 
        lang={lang}
        toggleLang={toggleLang}
        activeTab={activeTab} 
        setActiveTab={(t) => { setActiveTab(t); setViewedUserId(null); }} 
        toggleTheme={toggleTheme}
        currentUser={currentUser}
        onLogout={logout}
      />
      <main className="max-w-4xl mx-auto p-4 pb-24">
        {userToView ? (
          <div className="animate-in fade-in duration-300">
            <button onClick={() => setViewedUserId(null)} className="mb-4 text-blue-500 font-bold flex items-center gap-2">← {t.back}</button>
            <ProfileView user={userToView} isSelf={false} t={t} />
          </div>
        ) : (
          <>
            {activeTab === 'feed' && <Feed currentUser={currentUser} allPosts={allPosts} setAllPosts={setAllPosts} t={t} onUserClick={openProfile} />}
            {activeTab === 'servers' && <Servers currentUser={currentUser} allServers={allServers} setAllServers={setAllServers} t={t} />}
            {activeTab === 'search' && <SearchView allUsers={allUsers} currentUser={currentUser} setAllUsers={setAllUsers} setCurrentUser={setCurrentUser} t={t} onUserClick={openProfile} />}
            {activeTab === 'profile' && <ProfileView user={currentUser} isSelf={true} t={t} onUpdateUser={handleUpdateUser} />}
            {activeTab === 'meetups' && <MeetupsView currentUser={currentUser} allMeetups={allMeetups} setAllMeetups={setAllMeetups} t={t} />}
          </>
        )}
      </main>
      
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 md:hidden flex justify-around p-3 z-50">
        <TabButton icon="🏠" label={t.feed} active={activeTab === 'feed' && !viewedUserId} onClick={() => { setActiveTab('feed'); setViewedUserId(null); }} />
        <TabButton icon="💬" label={t.servers} active={activeTab === 'servers' && !viewedUserId} onClick={() => { setActiveTab('servers'); setViewedUserId(null); }} />
        <TabButton icon="🔍" label={t.search} active={activeTab === 'search' && !viewedUserId} onClick={() => { setActiveTab('search'); setViewedUserId(null); }} />
        <TabButton icon="📅" label={t.meetups} active={activeTab === 'meetups' && !viewedUserId} onClick={() => { setActiveTab('meetups'); setViewedUserId(null); }} />
        <TabButton icon="👤" label={t.profile} active={activeTab === 'profile' && !viewedUserId} onClick={() => { setActiveTab('profile'); setViewedUserId(null); }} />
      </nav>
    </ThemeWrapper>
  );
};

const TabButton: React.FC<{ icon: string, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center text-xs ${active ? 'text-blue-500 font-bold' : 'text-gray-500'}`}>
    <span className="text-xl mb-1">{icon}</span>
    {label}
  </button>
);

export default App;
