
import React, { useState } from 'react';
import { User, Server } from '../types';

interface ServersProps {
  currentUser: User;
  allServers: Server[];
  setAllServers: React.Dispatch<React.SetStateAction<Server[]>>;
  t: any;
}

const Servers: React.FC<ServersProps> = ({ currentUser, allServers, setAllServers, t }) => {
  const [showCreate, setShowCreate] = useState(false);
  const [newServer, setNewServer] = useState({ name: '', description: '', closingTime: '23:59' });

  const countryServers = allServers.filter(s => s.country === currentUser.country);

  const handleCreateServer = (e: React.FormEvent) => {
    e.preventDefault();
    const server: Server = {
      id: Math.random().toString(36).substr(2, 9),
      name: newServer.name,
      description: newServer.description,
      ownerId: currentUser.id,
      country: currentUser.country,
      maxMembers: 20,
      currentMembers: [currentUser.id],
      closingTime: newServer.closingTime,
      isClosed: false
    };
    setAllServers([...allServers, server]);
    setShowCreate(false);
    setNewServer({ name: '', description: '', closingTime: '23:59' });
  };

  const joinServer = (serverId: string) => {
    setAllServers(prev => prev.map(s => {
      if (s.id === serverId && s.currentMembers.length < 20 && !s.currentMembers.includes(currentUser.id)) {
        return { ...s, currentMembers: [...s.currentMembers, currentUser.id] };
      }
      return s;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black">{t.localServers}</h2>
          <p className="text-slate-500">{t.activeIn} {currentUser.country}</p>
        </div>
        <button 
          onClick={() => setShowCreate(!showCreate)}
          className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black px-6 py-3 rounded-2xl transition shadow-lg flex items-center gap-2"
        >
          {showCreate ? '✖️' : t.createServer}
          <span>{showCreate ? '' : '➕'}</span>
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreateServer} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border-2 border-yellow-400 space-y-4 animate-in slide-in-from-top duration-300">
          <h3 className="font-bold text-xl">New Server in {currentUser.country}</h3>
          <div>
            <label className="block text-sm font-bold mb-1">Server Name</label>
            <input required value={newServer.name} onChange={e => setNewServer({...newServer, name: e.target.value})} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600" placeholder="Cool Hive..." />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Description</label>
            <textarea value={newServer.description} onChange={e => setNewServer({...newServer, description: e.target.value})} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600" placeholder="What's this server about?" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Closing Time</label>
            <input type="time" value={newServer.closingTime} onChange={e => setNewServer({...newServer, closingTime: e.target.value})} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600" />
          </div>
          <button type="submit" className="w-full bg-slate-900 dark:bg-slate-700 text-white font-bold py-3 rounded-xl">Launch Server 🚀</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {countryServers.length === 0 ? (
          <div className="col-span-2 text-center py-20 opacity-50">
            <p className="text-4xl mb-2">🏘️</p>
            <p>No servers found in your country. Why not create one?</p>
          </div>
        ) : (
          countryServers.map(server => (
            <div key={server.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow border border-slate-200 dark:border-slate-700 flex flex-col justify-between hover:scale-[1.02] transition">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-black text-xl text-blue-500">{server.name}</h4>
                  <span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded-lg font-bold">
                    {server.currentMembers.length}/{server.maxMembers}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{server.description}</p>
                <div className="flex items-center gap-2 text-xs font-bold text-red-500">
                  <span>⏰ Closes at {server.closingTime}</span>
                </div>
              </div>
              <div className="mt-6">
                {server.currentMembers.includes(currentUser.id) ? (
                   <button className="w-full bg-green-500/20 text-green-600 font-bold py-2 rounded-xl border-2 border-green-500 cursor-default">
                     Joined
                   </button>
                ) : (
                  <button 
                    disabled={server.currentMembers.length >= 20}
                    onClick={() => joinServer(server.id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-2 rounded-xl transition shadow"
                  >
                    {server.currentMembers.length >= 20 ? 'Full' : 'Join Server'}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Servers;
