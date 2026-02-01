
import React, { useState } from 'react';
import { User, Meetup } from '../types';

interface MeetupsProps {
  currentUser: User;
  allMeetups: Meetup[];
  setAllMeetups: React.Dispatch<React.SetStateAction<Meetup[]>>;
}

const MeetupsView: React.FC<MeetupsProps> = ({ currentUser, allMeetups, setAllMeetups }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', location: '', date: '' });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newMeet: Meetup = {
      id: Math.random().toString(),
      title: formData.title,
      location: formData.location,
      date: formData.date,
      attendees: [currentUser.id]
    };
    setAllMeetups([newMeet, ...allMeetups]);
    setShowForm(false);
    setFormData({ title: '', location: '', date: '' });
  };

  const joinMeetup = (id: string) => {
    setAllMeetups(prev => prev.map(m => {
      if (m.id === id && !m.attendees.includes(currentUser.id)) {
        return { ...m, attendees: [...m.attendees, currentUser.id] };
      }
      return m;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-blue-400 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl font-black mb-2">Social Meetups</h2>
          <p className="opacity-80 max-w-sm">Take your friendships from the hive to the real world. Schedule coffee, movies, or gaming sessions.</p>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="mt-6 bg-white text-blue-600 font-black px-8 py-3 rounded-2xl shadow-lg hover:scale-105 transition"
          >
            {showForm ? 'Cancel' : 'Plan a Meetup'}
          </button>
        </div>
        <div className="absolute -right-8 -bottom-8 text-9xl opacity-10">📍</div>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl border border-blue-200 animate-in zoom-in duration-300 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-1">Activity Title</label>
              <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600" placeholder="Picnic at the park..." />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">Location</label>
              <input required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600" placeholder="Central Park, NY..." />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">Date & Time</label>
            <input required type="datetime-local" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600" />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg">Announce Meetup 📣</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {allMeetups.length === 0 ? (
          <div className="col-span-2 text-center py-20 opacity-50">
             <p>No meetups planned yet. Be the first to host!</p>
          </div>
        ) : (
          allMeetups.map(meetup => (
            <div key={meetup.id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow border border-slate-100 dark:border-slate-700 flex flex-col justify-between group hover:border-blue-500 transition">
              <div>
                <h4 className="text-2xl font-black mb-1 group-hover:text-blue-500 transition">{meetup.title}</h4>
                <p className="text-slate-500 font-medium mb-4 flex items-center gap-2">
                  <span>🗺️</span> {meetup.location}
                </p>
                <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-2xl mb-4">
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">When</p>
                  <p className="font-bold">{new Date(meetup.date).toLocaleString()}</p>
                </div>
                <div className="flex items-center -space-x-3 mb-4">
                  {meetup.attendees.map((at, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-blue-500 border-2 border-white dark:border-slate-800 flex items-center justify-center text-white font-bold text-xs">
                       {at.substring(0,2).toUpperCase()}
                    </div>
                  ))}
                  <div className="pl-6 text-sm font-bold text-slate-500">
                    {meetup.attendees.length} attending
                  </div>
                </div>
              </div>
              <button 
                onClick={() => joinMeetup(meetup.id)}
                disabled={meetup.attendees.includes(currentUser.id)}
                className={`w-full py-3 rounded-2xl font-black transition ${meetup.attendees.includes(currentUser.id) ? 'bg-green-100 text-green-600 cursor-default' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
              >
                {meetup.attendees.includes(currentUser.id) ? 'You are going!' : 'Count Me In! ✋'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MeetupsView;
