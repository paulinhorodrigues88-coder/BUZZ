
import React from 'react';
import { BadgeType } from './types';

export const Mascot: React.FC<{ size?: string }> = ({ size = "w-24 h-24" }) => (
  <div className={`${size} relative flex items-center justify-center animate-bounce`}>
    {/* Headphones */}
    <div className="absolute top-0 w-full h-1/2 border-t-[6px] border-x-[6px] border-blue-500 rounded-t-full z-0"></div>
    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-blue-600 rounded-lg shadow-md z-20"></div>
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-blue-600 rounded-lg shadow-md z-20"></div>
    
    {/* Body (Red Ball) */}
    <div className="w-[85%] h-[85%] bg-red-500 rounded-full shadow-2xl relative z-10 flex flex-col items-center justify-center border-2 border-red-600">
      {/* Face */}
      <div className="flex gap-3 mb-1 mt-2">
        <div className="w-2.5 h-3.5 bg-slate-900 rounded-full animate-pulse"></div>
        <div className="w-2.5 h-3.5 bg-slate-900 rounded-full animate-pulse"></div>
      </div>
      <div className="w-3 h-1.5 border-b-2 border-slate-900 rounded-full"></div>
      {/* Blush */}
      <div className="absolute flex justify-between w-full px-4 top-1/2">
        <div className="w-2 h-2 bg-pink-300 rounded-full opacity-60"></div>
        <div className="w-2 h-2 bg-pink-300 rounded-full opacity-60"></div>
      </div>
    </div>
  </div>
);

export const BADGE_ICONS: Record<BadgeType, React.ReactNode> = {
  [BadgeType.YEAR_ONE]: (
    <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-2.75-.174l-.209-.025a1 1 0 00-1.032 1.214l.322 1.35a1 1 0 001.215.765l1.44-.31a1 1 0 00.73-.586 8.963 8.963 0 00.734-3.489V10.12l2.313.991a1 1 0 00.788 0l7-3a1 1 0 011.171 1.554l-7 3a1 1 0 01-.788 0l-3.32-1.423a1 1 0 00-.788 1.837l3.32 1.424a3 3 0 002.363 0l7-3a3 3 0 001.171-4.662l-7-3z" /></svg>
  ),
  [BadgeType.TEN_FRIENDS]: (
    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
  ),
  [BadgeType.FULL_SERVER]: (
    <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.4503-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 11-5.119-.386c.102-.492.233-.967.393-1.417a1 1 0 00-1.884-.667 15.247 15.247 0 00-.499 1.811 4.64 4.64 0 109.04 1.532c.338-2.35.746-4.723 1.145-7.051a1 1 0 00-.51-1.047zM11.764 11.866a1 1 0 00-1.129-.694 4.64 4.64 0 00-2.81 7.632 1 1 0 101.484-1.34 2.64 2.64 0 011.601-4.347 1 1 0 00.854-1.251z" clipRule="evenodd" /></svg>
  ),
  [BadgeType.THOUSAND_FOLLOWERS]: (
    <svg className="w-6 h-6 text-purple-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
  ),
  [BadgeType.VERIFIED]: (
    <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.25.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
  ),
  [BadgeType.TEN_K_LIKES]: (
    <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
  )
};

export const COUNTRIES = [
  'Brazil', 'USA', 'Portugal', 'Canada', 'UK', 'France', 'Germany', 'Spain', 'Italy', 'Japan', 'Mexico', 'Argentina'
];
