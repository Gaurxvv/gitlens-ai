import React from 'react';
import { Star, GitFork, BookOpen, Users } from 'lucide-react';
import { Card } from './Card';
import { ProfileAnalysis } from '../types';

interface StatsGridProps {
  data: ProfileAnalysis;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ data }) => {
  const stats = [
    { label: 'Total Stars', value: data.totalStars, icon: <Star className="w-5 h-5 text-[#ccff00]" /> },
    { label: 'Total Forks', value: data.totalForks, icon: <GitFork className="w-5 h-5 text-[#ccff00]" /> },
    { label: 'Public Repos', value: data.user.public_repos, icon: <BookOpen className="w-5 h-5 text-[#ccff00]" /> },
    { label: 'Followers', value: data.user.followers, icon: <Users className="w-5 h-5 text-[#ccff00]" /> },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, idx) => (
        <Card key={idx} className="flex flex-col items-center justify-center p-6 min-h-[140px]">
          <div className="mb-4 p-3 items-center justify-center bg-[#ccff00]/10 rounded-full border border-[#ccff00]/20 group-hover:bg-[#ccff00]/20 group-hover:border-[#ccff00]/40 transition-all">
            <div className="flex items-center justify-center">
              {stat.icon}
            </div>
          </div>
          <span className="text-3xl font-bold text-white mb-1">{stat.value.toLocaleString()}</span>
          <span className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</span>
        </Card>
      ))}
    </div>
  );
};
