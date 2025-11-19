import React, { useState } from 'react';
import { Champion, AdviceResponse } from '../types';
import { fetchClimbingStrategy } from '../services/geminiService';
import { Trophy, TrendingUp, Zap, ExternalLink, Loader2 } from 'lucide-react';

interface DashboardViewProps {
  champion: Champion;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ champion }) => {
  const [advice, setAdvice] = useState<AdviceResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetStrategy = async () => {
    setLoading(true);
    const result = await fetchClimbingStrategy(champion);
    setAdvice(result);
    setLoading(false);
  };

  const isGaren = champion === Champion.GAREN;
  const accentColor = isGaren ? 'text-demacia-gold' : 'text-noxus-red';
  const buttonBg = isGaren ? 'bg-demacia-gold text-demacia-blue hover:bg-yellow-600' : 'bg-noxus-red text-white hover:bg-red-800';
  const borderColor = isGaren ? 'border-demacia-gold' : 'border-noxus-red';

  return (
    <div className="animate-fadeIn space-y-8">
      {/* Welcome Header */}
      <div className="bg-slate-900/80 border border-slate-700 p-8 rounded-xl shadow-2xl text-center relative overflow-hidden">
        <div className={`absolute top-0 left-0 w-full h-1 ${isGaren ? 'bg-demacia-gold' : 'bg-noxus-red'}`} />
        <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tighter">
          Road to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Platinum</span>
        </h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
          You are currently <strong>GOLD</strong>. Speed is key. Consistency is king.
          <br />
          Dominate the rift with <span className={`font-bold ${accentColor}`}>{champion}</span>.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="p-5 bg-slate-950/50 rounded-lg border border-slate-800 hover:border-slate-600 transition-colors">
              <Trophy className={`w-8 h-8 mx-auto mb-3 ${accentColor}`} />
              <h3 className="font-bold text-lg text-white mb-2">Win Condition</h3>
              <p className="text-sm text-gray-400">
                {isGaren ? "Spin to Win. Flash + Q + R to delete carries. Split push relentlessly." : "Dunk the reset. Dominate lane. Bleed them out."}
              </p>
           </div>
           <div className="p-5 bg-slate-950/50 rounded-lg border border-slate-800 hover:border-slate-600 transition-colors">
              <TrendingUp className={`w-8 h-8 mx-auto mb-3 ${accentColor}`} />
              <h3 className="font-bold text-lg text-white mb-2">Climb Mentality</h3>
              <p className="text-sm text-gray-400">Gold players throw leads. Don't be one of them. Take guaranteed gold over risky kills.</p>
           </div>
           <div className="p-5 bg-slate-950/50 rounded-lg border border-slate-800 hover:border-slate-600 transition-colors">
              <Zap className={`w-8 h-8 mx-auto mb-3 ${accentColor}`} />
              <h3 className="font-bold text-lg text-white mb-2">The Rule</h3>
              <p className="text-sm text-gray-400">Only pick Darius if Garen is banned. Mastery > Counter-picking.</p>
           </div>
        </div>
      </div>

      {/* Dynamic Strategy Section */}
      <div className="relative">
        {!advice && !loading && (
          <div className="flex justify-center">
            <button 
              onClick={handleGetStrategy}
              className={`
                ${buttonBg} 
                px-8 py-4 rounded-xl font-black uppercase tracking-widest text-lg shadow-lg 
                hover:scale-105 active:scale-95 transition-all flex items-center gap-3
              `}
            >
              <Zap className="w-6 h-6" />
              Generate Fast Climb Protocol
            </button>
          </div>
        )}

        {loading && (
           <div className="flex flex-col items-center justify-center py-12">
             <Loader2 className={`w-16 h-16 animate-spin ${accentColor} mb-4`} />
             <p className="text-xl font-bold text-white animate-pulse">Analyzing Patch Data...</p>
             <p className="text-sm text-gray-500">Consulting the archives</p>
           </div>
        )}

        {advice && (
          <div className={`bg-slate-900/90 border-2 ${borderColor} rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden animate-slideUp`}>
            <div className={`p-4 ${isGaren ? 'bg-demacia-gold/20' : 'bg-noxus-red/20'} border-b border-white/10 flex justify-between items-center`}>
              <h3 className={`text-xl font-bold uppercase ${accentColor}`}>Current Patch Protocol</h3>
              <button onClick={handleGetStrategy} className="text-xs hover:text-white text-gray-400 underline">Refresh</button>
            </div>
            
            <div className="p-8">
               <div className="prose prose-invert max-w-none">
                 <div className="whitespace-pre-wrap font-sans leading-relaxed text-lg">
                   {advice.markdown.split('\n').map((line, i) => {
                     if (line.startsWith('###')) return <h3 key={i} className={`text-xl font-bold mt-6 mb-2 ${accentColor}`}>{line.replace('###', '')}</h3>;
                     if (line.startsWith('##')) return <h2 key={i} className="text-2xl font-bold mt-4 mb-4">{line.replace('##', '')}</h2>;
                     
                     // Highlight key terms
                     const parts = line.split(/(\*\*.*?\*\*)/g);
                     return (
                       <div key={i} className="mb-3">
                         {parts.map((part, idx) => {
                           if (part.startsWith('**') && part.endsWith('**')) {
                             return <span key={idx} className={`${isGaren ? 'text-yellow-200' : 'text-red-200'} font-bold`}>{part.slice(2, -2)}</span>;
                           }
                           return <span key={idx} className="text-gray-300">{part}</span>;
                         })}
                       </div>
                     );
                   })}
                 </div>
               </div>

               {advice.sources.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-700/50">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Meta Data Sources</h4>
                  <div className="flex flex-wrap gap-2">
                    {advice.sources.map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 px-3 py-2 rounded bg-slate-950 border border-slate-800 hover:border-slate-600 transition-colors text-xs text-blue-400"
                      >
                        <ExternalLink size={12} />
                        {source.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};