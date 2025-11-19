import React, { ReactNode } from 'react';
import { Champion } from '../types';
import { Sword, Shield, Menu } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  champion: Champion;
  setChampion: (c: Champion) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, champion, setChampion }) => {
  const isGaren = champion === Champion.GAREN;

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isGaren ? 'bg-demacia-blue/20' : 'bg-noxus-dark/90'}`}>
      {/* Top Bar */}
      <header className={`
        flex items-center justify-between p-4 border-b-4 shadow-xl z-10 relative
        ${isGaren ? 'border-demacia-gold bg-demacia-blue' : 'border-noxus-red bg-noxus-dark'}
      `}>
        <div className="flex items-center gap-3">
           <div className={`p-2 rounded-full ${isGaren ? 'bg-demacia-gold text-demacia-blue' : 'bg-noxus-red text-white'}`}>
              <Sword size={24} />
           </div>
           <h1 className="text-2xl font-black tracking-tighter uppercase italic">
             {isGaren ? 'Demacia' : 'Noxus'} <span className="text-white/80">Climb</span>
           </h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold hidden md:block opacity-70">CURRENT CHAMPION:</span>
          <div className="flex bg-black/30 rounded-lg p-1 backdrop-blur-sm">
             <button
               onClick={() => setChampion(Champion.GAREN)}
               className={`px-4 py-1 rounded-md font-bold text-sm transition-all ${
                 isGaren 
                 ? 'bg-demacia-gold text-demacia-blue shadow-[0_0_15px_rgba(200,170,110,0.5)]' 
                 : 'text-gray-400 hover:text-white'
               }`}
             >
               GAREN
             </button>
             <button
               onClick={() => setChampion(Champion.DARIUS)}
               className={`px-4 py-1 rounded-md font-bold text-sm transition-all ${
                 !isGaren 
                 ? 'bg-noxus-red text-white shadow-[0_0_15px_rgba(140,35,35,0.5)]' 
                 : 'text-gray-400 hover:text-white'
               }`}
             >
               DARIUS
             </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container mx-auto p-4 md:p-6 max-w-5xl">
        {children}
      </main>
      
      {/* Background Overlay Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-10 z-[-1]" 
           style={{
             backgroundImage: `radial-gradient(circle at 50% 50%, ${isGaren ? '#C8AA6E' : '#8C2323'} 0%, transparent 60%)`
           }} 
      />
    </div>
  );
};