import React, { useState } from 'react';
import { Champion, AdviceResponse } from '../types';
import { fetchMatchupAdvice } from '../services/geminiService';
import { Search, Loader2, ExternalLink } from 'lucide-react';

interface MatchupViewProps {
  champion: Champion;
}

export const MatchupView: React.FC<MatchupViewProps> = ({ champion }) => {
  const [opponent, setOpponent] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<AdviceResponse | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!opponent.trim()) return;
    
    setLoading(true);
    setAdvice(null);
    
    const result = await fetchMatchupAdvice(champion, opponent);
    setAdvice(result);
    setLoading(false);
  };

  const isGaren = champion === Champion.GAREN;
  const accentColor = isGaren ? 'text-demacia-gold' : 'text-noxus-red';
  const buttonBg = isGaren ? 'bg-demacia-gold hover:bg-yellow-600 text-demacia-blue' : 'bg-noxus-red hover:bg-red-800 text-white';

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-xl shadow-2xl backdrop-blur-md">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Search className={accentColor} />
          Find Matchup Advice
        </h2>
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="text"
            value={opponent}
            onChange={(e) => setOpponent(e.target.value)}
            placeholder="Enemy Top Laner (e.g., Fiora, Sett, Teemo)"
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-lg focus:outline-none focus:border-white/40 transition-colors"
          />
          <button
            type="submit"
            disabled={loading || !opponent}
            className={`px-6 py-3 rounded-lg font-bold uppercase tracking-wide shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${buttonBg}`}
          >
            {loading ? <Loader2 className="animate-spin" /> : 'Analyze'}
          </button>
        </form>
      </div>

      {advice && (
        <div className="bg-slate-900/90 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
           <div className={`h-1 w-full ${isGaren ? 'bg-demacia-gold' : 'bg-noxus-red'}`} />
           <div className="p-6 md:p-8">
              <div className="prose prose-invert max-w-none prose-headings:text-white prose-a:text-blue-400 prose-strong:text-white">
                <div className="whitespace-pre-wrap font-sans leading-relaxed">
                  {/* Render simple markdown by replacing headers and lists manually or just using whitespace */}
                  {advice.markdown.split('\n').map((line, i) => {
                    if (line.startsWith('###')) return <h3 key={i} className={`text-xl font-bold mt-6 mb-3 ${accentColor}`}>{line.replace('###', '')}</h3>;
                    if (line.startsWith('##')) return <h2 key={i} className="text-2xl font-bold mt-8 mb-4 border-b border-slate-700 pb-2">{line.replace('##', '')}</h2>;
                    if (line.startsWith('**')) return <p key={i} className="my-2 font-bold text-white">{line.replace(/\*\*/g, '')}</p>;
                    if (line.trim().startsWith('-')) return <li key={i} className="ml-4 my-1 text-gray-300 marker:text-gray-500">{line.replace('-', '')}</li>;
                    return <p key={i} className="my-2 text-gray-300">{line}</p>;
                  })}
                </div>
              </div>

              {advice.sources.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-700/50">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Verified Sources</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {advice.sources.slice(0, 4).map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 p-2 rounded bg-slate-950 hover:bg-slate-800 transition-colors text-sm text-blue-400 truncate"
                      >
                        <ExternalLink size={12} className="flex-shrink-0" />
                        <span className="truncate">{source.title}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};