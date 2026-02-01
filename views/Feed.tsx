
import React, { useState } from 'react';
import { User, Post, Reply } from '../types';
import { getHelpRecommendation } from '../services/gemini';

interface FeedProps {
  currentUser: User;
  allPosts: Post[];
  setAllPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  t: any;
  onUserClick: (userId: string) => void;
}

const Feed: React.FC<FeedProps> = ({ currentUser, allPosts, setAllPosts, t, onUserClick }) => {
  const [content, setContent] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [postType, setPostType] = useState<'regular' | 'help'>('regular');
  const [isPosting, setIsPosting] = useState(false);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setIsPosting(true);

    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorPhoto: currentUser.photo,
      content,
      mediaUrl: mediaUrl || undefined,
      mediaType: mediaUrl.includes('video') ? 'video' : 'image',
      type: postType,
      likes: 0,
      replies: [],
      createdAt: Date.now()
    };

    setAllPosts([newPost, ...allPosts]);
    setContent('');
    setMediaUrl('');
    setPostType('regular');
    setIsPosting(false);

    if (postType === 'help') {
      const recommendation = await getHelpRecommendation(content);
      setTimeout(() => {
        setAllPosts(prev => prev.map(p => {
          if (p.id === newPost.id) {
            return {
              ...p,
              replies: [...p.replies, { id: 'ai-1', authorName: 'Buzz Helper AI', content: recommendation }]
            };
          }
          return p;
        }));
      }, 2000);
    }
  };

  const likePost = (postId: string) => {
    setAllPosts(prev => prev.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  const deletePost = (postId: string) => {
    if (window.confirm(t.delete + '?')) {
      setAllPosts(prev => prev.filter(p => p.id !== postId));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <h3 className="font-black text-xl mb-4 flex items-center gap-2">
          <span>🐝</span> {t.postSomething}
        </h3>
        <form onSubmit={handlePost}>
          <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-4 rounded-xl border dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none resize-none mb-3 h-24"
            placeholder={postType === 'help' ? "What do you need help with?" : "What's buzzing?"}
          />
          <div className="flex flex-wrap gap-2 mb-4">
             <input 
              value={mediaUrl} 
              onChange={(e) => setMediaUrl(e.target.value)}
              className="flex-1 p-2 text-sm rounded-lg border dark:bg-slate-900 border-slate-300 dark:border-slate-600 outline-none"
              placeholder="Media URL (Optional Image/Video)"
            />
            <select 
              value={postType} 
              onChange={(e) => setPostType(e.target.value as any)}
              className="p-2 text-sm rounded-lg border dark:bg-slate-900 border-slate-300 dark:border-slate-600 outline-none"
            >
              <option value="regular">Regular Post</option>
              <option value="help">🆘 {t.helpWanted}</option>
            </select>
          </div>
          <button 
            disabled={isPosting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition shadow-md"
          >
            {isPosting ? 'Posting...' : 'Post to BUZZ'}
          </button>
        </form>
      </div>

      <div className="space-y-6">
        {allPosts.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <p className="text-4xl mb-2">🏜️</p>
            <p>Silence in the hive. Be the first to buzz!</p>
          </div>
        ) : (
          allPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              currentUser={currentUser}
              onLike={() => likePost(post.id)} 
              onDelete={() => deletePost(post.id)}
              t={t} 
              onUserClick={onUserClick} 
            />
          ))
        )}
      </div>
    </div>
  );
};

const PostCard: React.FC<{ 
  post: Post, 
  currentUser: User,
  onLike: () => void, 
  onDelete: () => void,
  t: any, 
  onUserClick: (id: string) => void 
}> = ({ post, currentUser, onLike, onDelete, t, onUserClick }) => {
  const [replyText, setReplyText] = useState('');
  const [localReplies, setLocalReplies] = useState<Reply[]>(post.replies);
  const [isReported, setIsReported] = useState(false);

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const newReply = { id: Math.random().toString(), authorName: 'You', content: replyText };
    setLocalReplies([...localReplies, newReply]);
    setReplyText('');
  };

  const handleReport = () => {
    setIsReported(true);
    // In a real app, this would send a signal to the backend.
  };

  const isOwner = post.authorId === currentUser.id;

  return (
    <div className={`rounded-2xl shadow-md overflow-hidden border transition-all duration-300 ${isReported ? 'opacity-50 grayscale' : ''} ${post.type === 'help' ? 'border-yellow-400 bg-yellow-50/10' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
      <div className="p-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onUserClick(post.authorId)}>
          <img src={post.authorPhoto} className="w-10 h-10 rounded-full border-2 border-blue-500" alt={post.authorName} />
          <div>
            <div className="flex items-center gap-1">
              <p className="font-bold hover:text-blue-500 transition">{post.authorName}</p>
              {post.authorId === 'u2' && ( // Dummy check for Alice
                <span className="text-blue-500">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.25.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">{new Date(post.createdAt).toLocaleTimeString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {post.type === 'help' && (
            <span className="bg-yellow-400 text-slate-900 text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest">{t.helpWanted}</span>
          )}
          
          <div className="flex items-center gap-2">
            {!isReported && !isOwner && (
              <button 
                onClick={handleReport}
                className="text-xs font-bold text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1"
                title={t.report}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4a1 1 0 01-.8 1.6H6a1 1 0 01-1-1V6z" clipRule="evenodd" /></svg>
                <span className="hidden sm:inline">{t.report}</span>
              </button>
            )}
            {isReported && (
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-tighter flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                {t.reported}
              </span>
            )}
            {isOwner && (
              <button 
                onClick={onDelete}
                className="text-xs font-bold text-red-400 hover:text-red-600 transition-colors flex items-center gap-1"
                title={t.delete}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                <span className="hidden sm:inline">{t.delete}</span>
              </button>
            )}
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <p className="text-lg mb-4 whitespace-pre-wrap">{post.content}</p>
        {post.mediaUrl && (
          <div className="rounded-xl overflow-hidden mb-4 bg-black">
            {post.mediaUrl.includes('mp4') || post.mediaUrl.includes('video') ? (
              <video src={post.mediaUrl} controls className="w-full max-h-[500px]" />
            ) : (
              <img src={post.mediaUrl} className="w-full object-contain max-h-[500px]" alt="Post media" />
            )}
          </div>
        )}
        
        <div className="flex items-center gap-4">
          <button onClick={onLike} className="flex items-center gap-1.5 hover:text-red-500 transition group">
            <span className="text-xl group-hover:scale-125 transform transition duration-200">❤️</span>
            <span className="font-bold">{post.likes}</span>
          </button>
          <div className="flex items-center gap-1.5 text-slate-500">
            <span className="text-xl">💬</span>
            <span className="font-bold">{localReplies.length}</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/50 p-4 border-t border-slate-100 dark:border-slate-700">
        <div className="space-y-3 mb-4">
          {localReplies.map(reply => (
            <div key={reply.id} className="text-sm bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="font-bold text-blue-500">{reply.authorName}: </span>
              <span>{reply.content}</span>
            </div>
          ))}
        </div>
        <form onSubmit={handleReply} className="flex gap-2">
          <input 
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="flex-1 p-2 text-sm rounded-lg border dark:bg-slate-900 border-slate-300 dark:border-slate-600 outline-none"
            placeholder="Write a reply..."
          />
          <button className="bg-blue-600 text-white p-2 rounded-lg">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Feed;
