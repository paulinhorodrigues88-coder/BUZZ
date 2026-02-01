
import React, { useState } from 'react';
import { User } from '../types';

interface SearchProps {
  allUsers: User[];
  currentUser: User;
  setAllUsers: React.Dispatch<React.SetStateAction<User[]>>;
  setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
  t: any;
  onUserClick: (id: string) => void;
}

const SearchView: React.FC<SearchProps> = ({ allUsers, currentUser, setAllUsers, setCurrentUser, t, onUserClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredUsers = allUsers.filter(u => 
    u.id !== currentUser.id && 
    (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     u.interests.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const sendFriendRequest = (userId: string) => {
    // Mock interaction
    alert(`Friend request sent to ${allUsers.find(u => u.id === userId)?.name}!`);
  };

  return (
    <div className="space-y-6">
      <div className="relative">
        <input 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-5 pl-14 rounded-3xl border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-800 text-lg outline-none focus:border-blue-500 shadow-xl transition"
          placeholder="Search for people, interests, locations..."
        />
        <span className="absolute left-5 top-1/2 -translate-y-1/2 text-2xl opacity-40">🔍</span>
      </div>

      <div className="space-y-4">
        <h3 className="font-black text-xl px-2">People you might know</h3>
        {filteredUsers.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <p>No buzzing bees found matches your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredUsers.map(user => (
              <div key={user.id} className="bg-white dark:bg-slate-800 p-4 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4 hover:shadow-md transition">
                <img 
                  src={user.photo} 
                  className="w-16 h-16 rounded-2xl object-cover cursor-pointer" 
                  alt={user.name} 
                  onClick={() => onUserClick(user.id)}
                />
                <div className="flex-1 cursor-pointer" onClick={() => onUserClick(user.id)}>
                  <div className="flex items-center gap-1">
                    <h4 className="font-black hover:text-blue-500 transition">{user.name}</h4>
                    {user.isVerified && (
                      <span className="text-blue-500 flex-shrink-0">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.25.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{user.country} • {user.followers} followers</p>
                  <p className="text-xs italic truncate w-48 mt-1">"{user.interests}"</p>
                </div>
                <button 
                  onClick={() => sendFriendRequest(user.id)}
                  className="bg-blue-600 text-white p-3 rounded-2xl hover:bg-blue-700 transition"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z" /></svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchView;
