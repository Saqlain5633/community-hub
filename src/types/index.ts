export type UserRole = 'super_admin' | 'community_admin' | 'treasurer' | 'member';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  category: string;
  creatorID: string;
  createdAt: string;
}

export interface CommunityFormData {
  name: string;
  description: string;
  category: string;
  creatorID: string;
}

export interface CommunityMember {
  userId: string;
  communityId: string;
  role: UserRole;
  joinedAt: string;
  totalContribution: number; // Optional inline tracking for simpler local state
}