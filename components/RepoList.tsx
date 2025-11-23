import React from 'react';
import { GithubRepo } from '../types';
import { Card } from './Card';
import { FolderGit2, Star, GitFork } from 'lucide-react';

interface RepoListProps {
  repos: GithubRepo[];
}

export const RepoList: React.FC<RepoListProps> = ({ repos }) => {
  // Sort by stars and take top 5
  const topRepos = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 3);

  return (
    <Card title="Top Repositories" icon={<FolderGit2 className="w-5 h-5" />}>
      <div className="space-y-4">
        {topRepos.map(repo => (
          <a 
            key={repo.id} 
            href={repo.html_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/10 hover:border-[#ccff00]/30 group"
          >
            <div className="flex justify-between items-start">
              <h4 className="font-semibold text-[#ccff00] truncate pr-4 group-hover:text-[#b8e600] transition-colors">{repo.name}</h4>
              <div className="flex items-center gap-3 text-xs text-gray-400 shrink-0">
                <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {repo.stargazers_count}</span>
                <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {repo.forks_count}</span>
              </div>
            </div>
            <p className="text-sm text-gray-300 mt-1 line-clamp-2">
              {repo.description || "No description provided."}
            </p>
            {repo.language && (
              <div className="mt-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ccff00]"></span>
                <span className="text-xs text-gray-400">{repo.language}</span>
              </div>
            )}
          </a>
        ))}
      </div>
    </Card>
  );
};
