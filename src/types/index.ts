export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  skills: string[];
  githubUrl?: string;
  reputation: number;
  contributions: number;
  acceptedPRs: number;
  repositories: number;
  createdAt: string;
}

export interface Repository {
  id: string;
  name: string;
  owner: string;
  description: string;
  tags: string[];
  language: string;
  stars: number;
  rating: number;
  ratingCount: number;
  contributors: number;
  openIssues: number;
  pullRequests: number;
  forks: number;
  activity: number[];
  lastUpdated: string;
  createdAt: string;
  votes: {
    upvotes: number;
    downvotes: number;
    userVote?: 'up' | 'down' | null;
  };
  isBookmarked?: boolean;
}

export interface PullRequest {
  id: string;
  title: string;
  author: User;
  repository: Repository;
  status: 'open' | 'merged' | 'closed';
  impactScore: number;
  riskScore: number;
  contributionScore: number;
  filesChanged: number;
  additions: number;
  deletions: number;
  aiSummary: string;
  createdAt: string;
  updatedAt: string;
}

export interface Commit {
  id: string;
  message: string;
  author: User;
  repository: Repository;
  sha: string;
  quality: {
    codeQuality: number;
    documentationImpact: number;
    architectureImpact: number;
    complexityChange: number;
    securityImpact: number;
  };
  contributionScore: number;
  additions: number;
  deletions: number;
  filesChanged: number;
  createdAt: string;
}

export interface DiscussionChannel {
  id: string;
  name: string;
  type: 'general' | 'issues' | 'feature-requests' | 'bug-reports' | 'announcements' | 'help';
  description: string;
  messageCount: number;
  repositoryId: string;
}

export interface DiscussionMessage {
  id: string;
  content: string;
  author: User;
  channelId: string;
  isPinned: boolean;
  threadId?: string;
  reactions: { emoji: string; count: number; userReacted: boolean }[];
  createdAt: string;
  updatedAt: string;
}

export interface BookmarkCollection {
  id: string;
  name: string;
  repositories: Repository[];
}

export interface Notification {
  id: string;
  type: 'pr' | 'issue' | 'discussion' | 'mention' | 'system';
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: string;
}
