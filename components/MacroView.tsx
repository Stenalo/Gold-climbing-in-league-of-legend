import React, { useEffect, useState } from 'react';
import { Champion, AdviceResponse } from '../types';
import { fetchGeneralMacro } from '../services/geminiService';
import { Loader2, ExternalLink, BrainCircuit } from 'lucide-react';

interface MacroViewProps {
  champion: Champion;
}

export const MacroView: React.FC<MacroViewProps> = ({ champion }) => {
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<AdviceResponse | null>(null);

  const getMacro = async () => {
    setLoading(true);
    const result = await fetchGeneralMacro(champion);
    setAdvice(result);
    setLoading(false);
  };

  useEffect(() => {
    getMacro();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [champion]);

  const isGaren = champion === Champion.GAREN;
  const accentColor = isGaren ? 'text-demacia-gold' : 'text-noxus-red';

  return (
    <div className="animate-fadeIn">
      {loading ? (
         <div className="flex flex-col items-center justify-center h-64 text-gray-400">
           <Loader2 className={`w-12 h-12 mb-4 animate-spin ${accentColor}`} />
           <p>Formulating strategy...</p>
         </div>
      ) : (
        advice && (
          <div className="bg-slate-900/90 border border-slate-700 rounded-xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex items-center gap-3">
              <BrainCircuit className={accentColor} />
              <h2 className="text-xl font-bold text-white">Macro Guide: Escaping Gold Elo</h2>
            </div>
            <div className="p-6 md:p-8">
               <div className="prose prose-invert max-w-none">
                 <div className="whitespace-pre-wrap font-sans leading-relaxed">
                   {advice.markdown.split('\n').map((line, i) => {
                     if (line.startsWith('###')) return <h3 key={i} className={`text-lg font-bold mt-6 mb-2 ${accentColor}`}>{line.replace('###', '')}</h3>;
                     if (line.startsWith('##')) return <h2 key={i} className="text-2xl font-bold mt-4 mb-4">{line.replace('##', '')}</h2>;
                     if (line.trim().startsWith('*') || line.trim().startsWith('-')) return <li key={i} className="ml-4 my-2 text-gray-300 list-disc pl-1">{line.replace(/^[*-]\s/, '')}</li>;
                     // Bolding handler
                     const parts = line.split(/(\*\*.*?\*\*)/g);
                     return (
                       <p key={i} className="my-3 text-gray-300">
                         {parts.map((part, idx) => 
                           part.startsWith('**') && part.endsWith('**') 
                             ? <strong key={idx} className="text-white font-bold">{part.slice(2, -2)}</strong> 
                             : part
                         )}
                       </p>
                     );
                   })}
                 </div>
               </div>

               {advice.sources.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-700/50">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Patch Context Sources</h4>
                  <div className="flex flex-wrap gap-2">
                    {advice.sources.map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 hover:border-slate-600 transition-colors text-xs text-blue-400"
                      >
                        <ExternalLink size={10} />
                        {new URL(source.uri).hostname.replace('www.', '')}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      )}
    </div>
  );
};