import React, { useState } from 'react';
import { Search, Github, AlertCircle, ArrowLeft } from 'lucide-react';
import { ProfileAnalysis, AiInsightState } from './types';
import { fetchGithubProfile } from './services/github';
import { generateDeveloperPersona } from './services/ai';
import { StatsGrid } from './components/StatsGrid';
import { LanguageChart } from './components/LanguageChart';
import { RepoList } from './components/RepoList';
import { AiSummary } from './components/AiSummary';
import { LandingPage } from './components/LandingPage';

const App: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [username, setUsername] = useState('');
  const [analysisFocus, setAnalysisFocus] = useState<string>('Overview');
  const [profileData, setProfileData] = useState<ProfileAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [aiState, setAiState] = useState<AiInsightState>({
    loading: false,
    content: null,
    error: null,
  });

  const performSearch = async (userToSearch: string, focus: string = 'Overview') => {
    if (!userToSearch.trim()) return;

    // Ensure we are on the main view
    setShowLanding(false);
    setUsername(userToSearch);
    setAnalysisFocus(focus);
    
    setLoading(true);
    setError(null);
    setProfileData(null);
    setAiState({ loading: false, content: null, error: null });

    try {
      const data = await fetchGithubProfile(userToSearch);
      setProfileData(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching the profile');
      // If error occurs and we came from landing, we stay on dashboard but show error
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAi = async () => {
    if (!profileData) return;

    setAiState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const insight = await generateDeveloperPersona(profileData, analysisFocus);
      setAiState(prev => ({ ...prev, content: insight }));
    } catch (err) {
      setAiState(prev => ({ ...prev, error: 'Failed to generate AI insights' }));
    } finally {
      setAiState(prev => ({ ...prev, loading: false }));
    }
  };

  if (showLanding) {
    return <LandingPage onSearch={performSearch} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden font-inter relative selection:bg-[#ccff00] selection:text-black">
      {/* Background Grid */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '3rem 3rem',
        }}
      ></div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 max-w-[1400px] mx-auto border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => setShowLanding(true)}
          title="Back to Home"
        >
          <ArrowLeft className="w-5 h-5 text-gray-300 group-hover:text-[#ccff00] transition-colors" />
          <span className="cursor-pointer border border-white/80 px-3 py-1 text-xl font-bold tracking-wider uppercase bg-black/50 hover:bg-[#ccff00] hover:text-black hover:border-transparent transition-all">
            GitLens
          </span>
        </div>
        
        {/* Mini Search in Header */}
        <form onSubmit={(e) => { e.preventDefault(); performSearch(username); }} className="hidden md:flex relative">
           <input 
             type="text"
             value={username}
             onChange={(e) => setUsername(e.target.value)}
             placeholder="Search user..."
             className="bg-white/5 border border-white/20 rounded-full py-2 pl-4 pr-10 text-sm text-gray-300 focus:outline-none focus:border-[#ccff00] transition-colors w-64 placeholder-gray-500"
           />
           <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-[#ccff00] transition-colors">
             <Search className="w-4 h-4" />
           </button>
        </form>
      </header>

      <main className="relative z-10 max-w-[1400px] mx-auto px-6 pt-24 pb-8">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 min-h-[60vh]">
            <div className="w-16 h-16 border-4 border-white/10 border-t-[#ccff00] rounded-full animate-spin"></div>
            <p className="mt-6 text-gray-400 font-mono animate-pulse">Scanning GitHub Network...</p>
          </div>
        )}

        {error && (
          <div className="max-w-md mx-auto mt-20 p-6 bg-white/5 border border-white/10 rounded-xl text-center">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-300 mb-2">Analysis Failed</h3>
            <p className="text-gray-400">{error}</p>
            <button 
              onClick={() => setShowLanding(true)}
              className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full transition-colors text-sm font-semibold"
            >
              Try Another User
            </button>
          </div>
        )}

        {profileData && !loading && (
          <div className="space-y-8">
            {/* Profile Header */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 p-8 bg-black/50 border border-white/10 rounded-3xl hover:border-[#ccff00]/30 transition-all relative overflow-hidden group backdrop-blur-sm">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
              <div className="relative">
                <div className="absolute inset-0 bg-[#ccff00] blur-2xl opacity-20 rounded-full"></div>
                <img 
                  src={profileData.user.avatar_url} 
                  alt={profileData.user.login} 
                  className="relative w-32 h-32 rounded-full border-4 border-white/20 shadow-2xl"
                />
              </div>
              
              <div className="text-center md:text-left flex-1 relative z-10">
                <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
                   <h2 className="text-4xl font-bold text-white tracking-tight">{profileData.user.name || profileData.user.login}</h2>
                   <a 
                     href={profileData.user.html_url} 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="inline-flex items-center gap-1 text-sm text-[#ccff00] bg-[#ccff00]/10 px-3 py-1 rounded-full hover:bg-[#ccff00]/20 transition-colors self-center md:self-auto border border-[#ccff00]/30"
                   >
                     @{profileData.user.login}
                     <Github className="w-3 h-3" />
                   </a>
                </div>
                
                <p className="text-gray-300 text-lg max-w-2xl font-light mb-6">{profileData.user.bio || 'No bio available'}</p>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm text-gray-400 font-mono">
                  {profileData.user.location && <span className="flex items-center gap-2">📍 {profileData.user.location}</span>}
                  {profileData.user.company && <span className="flex items-center gap-2">🏢 {profileData.user.company}</span>}
                  <span className="flex items-center gap-2">📅 Joined {new Date(profileData.user.created_at).getFullYear()}</span>
                </div>
              </div>

              <div className="hidden md:block relative z-10">
                 <button 
                   onClick={() => window.open(profileData.user.html_url, '_blank')}
                   className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-[#ccff00] transition-colors"
                 >
                   View Profile
                 </button>
              </div>
            </div>

            {/* AI Insight Section */}
            <AiSummary 
              content={aiState.content} 
              loading={aiState.loading} 
              onGenerate={handleGenerateAi} 
              hasData={!!profileData}
            />

            {/* Stats Overview */}
            <StatsGrid data={profileData} />

            {/* Charts & Lists Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <LanguageChart data={profileData.topLanguages} />
              </div>
              <div className="lg:col-span-2">
                <RepoList repos={profileData.repos} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;