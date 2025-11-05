export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  description: string;
  trackingMethod: 'words' | 'chapters' | 'pages' | 'scenes' | 'lines' | 'time';
  targetValue?: number;
  currentValue: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProgressEntry {
  id: string;
  projectId: string;
  value: number;
  date: string;
  notes?: string;
}

export interface Target {
  id: string;
  userId: string;
  title: string;
  description: string;
  targetValue: number;
  currentValue: number;
  startDate: string;
  endDate: string;
  projectIds: string[];
  trackingMethod: 'words' | 'chapters' | 'pages' | 'scenes' | 'lines' | 'time';
  createdAt: string;
}

export interface Habit {
  id: string;
  userId: string;
  title: string;
  description: string;
  frequency: 'daily' | 'weekly';
  currentStreak: number;
  longestStreak: number;
  completedDates: string[];
  createdAt: string;
}

export interface Leaderboard {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  memberIds: string[];
  trackingPeriod: 'daily' | 'weekly' | 'monthly' | 'all-time';
  createdAt: string;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  value: number;
  rank: number;
}

export interface Database {
  users: User[];
  projects: Project[];
  progressEntries: ProgressEntry[];
  targets: Target[];
  habits: Habit[];
  leaderboards: Leaderboard[];
}
