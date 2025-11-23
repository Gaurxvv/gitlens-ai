export interface GithubUser {
  login: string;
  name: string;
  avatar_url: string;
  html_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  company: string | null;
  location: string | null;
  blog: string | null;
  twitter_username: string | null;
}

export interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics: string[];
}

export interface LanguageStats {
  [key: string]: number;
}

export interface ProfileAnalysis {
  user: GithubUser;
  repos: GithubRepo[];
  languageStats: LanguageStats;
  totalStars: number;
  totalForks: number;
  topLanguages: { name: string; value: number }[];
}

export interface AiInsightState {
  loading: boolean;
  content: string | null;
  error: string | null;
}
