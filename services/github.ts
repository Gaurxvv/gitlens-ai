import { GithubUser, GithubRepo, ProfileAnalysis, LanguageStats } from '../types';

const GITHUB_API_BASE = 'https://api.github.com';

// Helper to handle API errors
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    if (response.status === 404) throw new Error('User not found');
    if (response.status === 403) throw new Error('API rate limit exceeded. Please try again later.');
    throw new Error('Failed to fetch data');
  }
  return response.json();
};

export const fetchGithubProfile = async (username: string): Promise<ProfileAnalysis> => {
  try {
    // Parallel fetch for user and repos
    const [user, repos] = await Promise.all([
      fetch(`${GITHUB_API_BASE}/users/${username}`).then(handleResponse) as Promise<GithubUser>,
      fetch(`${GITHUB_API_BASE}/users/${username}/repos?per_page=100&sort=updated`).then(handleResponse) as Promise<GithubRepo[]>
    ]);

    // Process Repos for stats
    const languageStats: LanguageStats = {};
    let totalStars = 0;
    let totalForks = 0;

    repos.forEach(repo => {
      totalStars += repo.stargazers_count;
      totalForks += repo.forks_count;
      
      if (repo.language) {
        languageStats[repo.language] = (languageStats[repo.language] || 0) + 1;
      }
    });

    // Sort languages by frequency
    const topLanguages = Object.entries(languageStats)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6); // Top 6

    return {
      user,
      repos,
      languageStats,
      totalStars,
      totalForks,
      topLanguages
    };
  } catch (error: any) {
    throw error;
  }
};
