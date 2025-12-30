
export enum UserRole {
  STUDENT = 'Student',
  INDIVIDUAL = 'Individual',
  BUSINESS = 'Business Owner'
}

export interface User {
  username: string;
  role: UserRole;
  language: string;
  themeColor: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
}

export interface ModuleInfo {
  id: string;
  title: string;
  description: string;
  icon: string;
  component: string;
  character: string; // Anime character persona
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}
