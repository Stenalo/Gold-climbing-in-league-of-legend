import React, { useState } from 'react';
import { Champion, Tab } from './types';
import { Layout } from './components/Layout';
import { MatchupView } from './components/MatchupView';
import { MacroView } from './components/MacroView';
import { DashboardView } from './components/DashboardView';
import { Target, Map, Info } from 'lucide-react';

const App: React.FC = () => {
  const [champion, setChampion] = useState<Champion>(Champion.GAREN);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const isGaren = champion === Champion.GAREN;
  const activeColor = isGaren ? 'bg-demacia-gold text-demacia-blue' : 'bg-noxus-red text-white';
  const inactiveColor = 'text-gray-400 hover:text-white hover:bg-white/5';

  return (
    <Layout champion={champion} setChampion={setChampion}>
      <div className="mb-8 flex justify-center">
        <nav className="flex p-1 bg-slate-900 rounded-xl border border-slate-800 shadow-lg">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${
              activeTab === 'dashboard' ? activeColor : inactiveColor
            }`}
          >
            <Info size={18} />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('matchup')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${
              activeTab === 'matchup' ? activeColor : inactiveColor
            }`}
          >
            <Target size={18} />
            Matchups
          </button>
          <button
            onClick={() => setActiveTab('macro')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${
              activeTab === 'macro' ? activeColor : inactiveColor
            }`}
          >
            <Map size={18} />
            Macro
          </button>
        </nav>
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'matchup' && <MatchupView champion={champion} />}
        {activeTab === 'macro' && <MacroView champion={champion} />}
        {activeTab === 'dashboard' && <DashboardView champion={champion} />}
      </div>
    </Layout>
  );
};

export default App;