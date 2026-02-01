
import React, { useState } from 'react';
import { User, BadgeType } from '../types';
import { BADGE_ICONS } from '../constants';

interface ProfileProps {
  user: User;
  isSelf: boolean;
  t: any;
  onUpdateUser?: (user: User) => void;
}

const ProfileView: React.FC<ProfileProps> = ({ user, isSelf, t, onUpdateUser }) => {
  const [editingPhoto, setEditingPhoto] = useState(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState(user.photo);

  const handleSavePhoto = () => {
    if (onUpdateUser) {
      onUpdateUser({ ...user, photo: newPhotoUrl });
    }
    setEditingPhoto(false);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative mb-20">
        <div className="h-48 bg-gradient-to-r from-blue-500 to-yellow-400 rounded-3xl shadow-lg"></div>
        <div className="absolute -bottom-16 left-8 flex items-end gap-4">
          <div className="relative group">
            <img 
              src={user.photo} 
              className="w-32 h-32 rounded-3xl border-4 border-white dark:border-slate-800 object-cover shadow-2xl" 
              alt={user.name} 
            />
            {isSelf && (
              <button 
                onClick={() => setEditingPhoto(true)}
                className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 text-white font-bold text-xs text-center p-2"
              >
                Trocar Foto
              </button>
            )}
          </div>
          <div className="pb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-3xl font-black">{user.name}</h2>
              {user.isVerified && (
                <div className="text-blue-500 flex-shrink-0" title="Verified">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.25.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                </div>
              )}
            </div>
            <p className="text-slate-500 font-medium">@{user.id} • {user.country}</p>
          </div>
        </div>
      </div>

      {editingPhoto && isSelf && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl w-full max-w-sm shadow-2xl animate-in zoom-in duration-200">
            <h3 className="text-xl font-black mb-4">Atualizar Foto</h3>
            <p className="text-sm text-slate-500 mb-4">Insira o link da nova imagem:</p>
            <input 
              value={newPhotoUrl}
              onChange={(e) => setNewPhotoUrl(e.target.value)}
              className="w-full p-3 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 mb-6"
              placeholder="https://..."
            />
            <div className="flex gap-2">
              <button onClick={() => setEditingPhoto(false)} className="flex-1 py-3 font-bold text-slate-500 border border-slate-200 rounded-xl">Cancelar</button>
              <button onClick={handleSavePhoto} className="flex-1 py-3 font-bold bg-blue-600 text-white rounded-xl shadow-lg">Salvar</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-black mb-4 flex items-center gap-2">
               <span>🎖️</span> {t.achievements}
            </h3>
            <div className="flex flex-wrap gap-4">
              {Object.values(BadgeType).map(badge => {
                const hasBadge = user.badges.includes(badge);
                return (
                  <div 
                    key={badge} 
                    className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${hasBadge ? 'bg-white dark:bg-slate-700 border-yellow-400 shadow-md scale-110' : 'opacity-20 border-slate-200 grayscale'}`}
                    title={hasBadge ? `Earned: ${badge}` : `Locked: ${badge}`}
                  >
                    <div className="mb-2">
                       {BADGE_ICONS[badge]}
                    </div>
                    <span className="text-[10px] font-black uppercase text-center w-20 truncate">{badge}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-xl font-black mb-4">{t.aboutMe}</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <InfoItem label={t.favFood} value={user.favoriteFood} />
              <InfoItem label={t.musicStyle} value={user.favoriteMusic} />
              <InfoItem label={t.gender} value={user.gender} />
              <InfoItem label="Joined" value={new Date(user.createdAt).toLocaleDateString()} />
            </div>
            <div className="mt-4">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{t.interests}</label>
              <p className="italic text-slate-600 dark:text-slate-300">"{user.interests}"</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 text-center">
             <div className="flex justify-around mb-6">
                <div>
                  <p className="text-2xl font-black">{user.followers}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase">{t.followers}</p>
                </div>
                <div>
                  <p className="text-2xl font-black">{user.friends.length}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase">{t.friends}</p>
                </div>
                <div>
                  <p className="text-2xl font-black">{user.likes}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase">{t.likes}</p>
                </div>
             </div>
             {isSelf ? (
               <button onClick={() => setEditingPhoto(true)} className="w-full bg-slate-100 dark:bg-slate-700 py-3 rounded-2xl font-bold">Editar Perfil</button>
             ) : (
               <div className="flex gap-2">
                 <button className="flex-1 bg-blue-600 text-white py-3 rounded-2xl font-bold shadow-lg">Seguir</button>
                 <button className="flex-1 border border-slate-200 py-3 rounded-2xl font-bold">Amizade</button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div>
    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{label}</p>
    <p className="font-bold">{value}</p>
  </div>
);

export default ProfileView;
