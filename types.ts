
export enum ThemeType {
  WHITE = 'white',
  DARK = 'dark',
  BLUE = 'blue'
}

export enum Language {
  PT = 'pt',
  EN = 'en',
  ES = 'es'
}

export enum BadgeType {
  YEAR_ONE = '1 Year Account',
  TEN_FRIENDS = '10 Friends',
  FULL_SERVER = 'Server Filled (20/20)',
  THOUSAND_FOLLOWERS = '1,000 Followers',
  VERIFIED = 'Verified User',
  TEN_K_LIKES = '10k Likes'
}

export interface User {
  id: string;
  name: string;
  email: string;
  photo: string;
  favoriteFood: string;
  favoriteMusic: string;
  interests: string;
  gender: string;
  country: string;
  friends: string[]; // IDs
  followers: number;
  likes: number;
  isVerified: boolean;
  createdAt: number;
  badges: BadgeType[];
}

export interface Server {
  id: string;
  name: string;
  ownerId: string;
  country: string;
  description: string;
  maxMembers: 20;
  currentMembers: string[]; // User IDs
  closingTime: string; // ISO string
  isClosed: boolean;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorPhoto: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  type: 'regular' | 'help';
  likes: number;
  replies: Reply[];
  createdAt: number;
}

export interface Reply {
  id: string;
  authorName: string;
  content: string;
}

export interface Meetup {
  id: string;
  title: string;
  location: string;
  date: string;
  attendees: string[]; // User IDs
}
