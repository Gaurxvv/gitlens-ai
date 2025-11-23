import React from 'react';
import { Sparkles, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown'; // Actually, let's keep it simple without extra deps if possible, but rendering MD is nice. 
// Standard React strict mode: I'll parse a simple way or just display text with whitespace pre-wrap.
// Actually, I can use a simple recursive function or just whitespace-pre-wrap for now to avoid installing react-markdown which might not be in the environment.
// Better approach: Basic formatting.

interface AiSummaryProps {
  content: string | null;
  loading: boolean;
  onGenerate: () => void;
  hasData: boolean;
}

export const AiSummary: React.FC<AiSummaryProps> = ({ content, loading, onGenerate, hasData }) => {
  if (!hasData) return null;

  return (
    <div className="relative overflow-hidden rounded-xl bg-black/50 border border-white/10 p-1 shadow-xl my-6 group hover:border-[#ccff00]/30 transition-all backdrop-blur-sm">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
      
      <div className="relative bg-black/40 backdrop-blur-sm rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
             <h3 className="text-xl font-bold text-white">
              Analysis
             </h3>
          </div>
          {!content && !loading && (
             <button 
               onClick={onGenerate}
               className="px-4 py-2 bg-[#ccff00] hover:bg-[#b8e600] text-black text-sm font-semibold rounded-full transition-colors flex items-center gap-2 shadow-lg shadow-[#ccff00]/20"
             >
              Generate Insights
             </button>
          )}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 border-4 border-white/10 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 border-t-4 border-[#ccff00] rounded-full animate-spin"></div>
            </div>
            <p className="text-gray-400 animate-pulse font-mono text-sm">Analyzing coding patterns...</p>
          </div>
        )}

        {content && (
          <div className="prose prose-invert max-w-none text-gray-300">
            {/* Simple split rendering to handle basic paragraphs and bolding if MD isn't fully supported via library */}
            {content.split('\n').map((line, i) => {
               if (line.startsWith('###')) return <h3 key={i} className="text-lg font-bold text-[#ccff00] mt-4 mb-2">{line.replace('###', '').trim()}</h3>
               if (line.startsWith('##')) return <h2 key={i} className="text-xl font-bold text-[#ccff00] mt-6 mb-3">{line.replace('##', '').trim()}</h2>
               if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-semibold text-white mt-2">{line.replace(/\*\*/g, '')}</p>
               if (line.trim() === '') return <br key={i} />;
               return <p key={i} className="leading-relaxed text-gray-300">{line.replace(/\*\*/g, '')}</p>
            })}
          </div>
        )}
      </div>
    </div>
  );
};
