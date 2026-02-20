
import { useState, useCallback, useEffect } from 'react';
import { AreaID, MapState, Season } from './types';
import { PORTFOLIO_CONTENT } from './data';
import { InteractiveMap } from './components/InteractiveMap';
import { Tooltip } from './components/Tooltip';
import { DetailPanel } from './components/DetailPanel';

const App: React.FC = () => {
  const [mapState, setMapState] = useState<MapState>({
    selectedArea: null,
    hoveredArea: null,
    zoom: 1,
    offset: { x: 0, y: 0 }
  });

  const [currentSeason, setCurrentSeason] = useState<Season>(Season.Sunny);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showContact, setShowContact] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    // Custom timing: 40s for Summer, 20s for Winter
    const duration = currentSeason === Season.Sunny ? 40000 : 20000;
    const timer = setTimeout(() => {
      setCurrentSeason(prev => 
        prev === Season.Sunny ? Season.Winter : Season.Sunny
      );
    }, duration);

    return () => clearTimeout(timer);
  }, [currentSeason]);

  const handleAreaClick = (id: AreaID) => {
    setMapState(prev => ({ 
      ...prev, 
      selectedArea: id,
      hoveredArea: null 
    }));
  };

  const handleAreaHover = (id: AreaID | null) => {
    if (mapState.selectedArea) return;
    setMapState(prev => ({ ...prev, hoveredArea: id }));
  };

  const closePanel = () => {
    setMapState(prev => ({ ...prev, selectedArea: null }));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden text-slate-900 selection:bg-blue-100">
      <header className={`absolute top-0 left-0 p-12 pt-24 z-10 pointer-events-none max-w-2xl transition-all duration-700 ${mapState.selectedArea || showContact ? 'opacity-0 -translate-y-10' : 'opacity-100'}`}>
        <h1 className="text-6xl md:text-7xl font-serif font-black text-black tracking-tighter leading-none mb-4">
          Farhan Atef Zoha
        </h1>
        <div className="flex items-center gap-4 ml-1">
          <div className="h-0.5 w-12 bg-blue-600"></div>
          <p className="text-slate-800 font-black tracking-[0.3em] uppercase text-xs">
            Software Developer
          </p>
          <div className="h-0.5 w-12 bg-blue-600"></div>
        </div>
      </header>

      <InteractiveMap 
        onAreaClick={handleAreaClick}
        onAreaHover={handleAreaHover}
        onBillboardClick={() => setShowContact(true)}
        selectedArea={mapState.selectedArea}
        hoveredArea={mapState.hoveredArea}
        season={currentSeason}
      />

      {!mapState.selectedArea && !showContact && mapState.hoveredArea && (
        <Tooltip 
          content={PORTFOLIO_CONTENT[mapState.hoveredArea]} 
          position={mousePos}
        />
      )}

      {mapState.selectedArea && (
        <div className="fixed inset-0 z-40">
           <div 
             className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] transition-opacity duration-1000" 
             onClick={closePanel}
           />
           <DetailPanel 
             content={PORTFOLIO_CONTENT[mapState.selectedArea]} 
             onClose={closePanel} 
           />
        </div>
      )}

      {showContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity duration-500" 
            onClick={() => setShowContact(false)}
          />
          <div className="relative bg-white rounded-[3rem] p-8 md:p-12 max-w-lg w-full shadow-2xl border-4 border-red-500 animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowContact(false)}
              className="absolute top-8 right-8 text-slate-400 hover:text-red-500 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="text-center">
              <span className="text-6xl mb-4 block">✉️</span>
              <h2 className="text-4xl font-serif font-black text-slate-900 mb-2 leading-none">Let's Connect!</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-8">Available for new opportunities</p>
              
              <div className="space-y-3">
                <a 
                  href="mailto:atefzohaf@gmail.com" 
                  className="flex items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:border-red-200 hover:bg-red-50 transition-all group"
                >
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-xl">📧</div>
                  <div className="text-left">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email Me</div>
                    <div className="font-bold text-slate-900 text-sm">atefzohaf@gmail.com</div>
                  </div>
                </a>

                <a 
                  href="https://www.linkedin.com/in/farhan-atef-zoha/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all group"
                >
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-xl">🔗</div>
                  <div className="text-left">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">LinkedIn</div>
                    <div className="font-bold text-slate-900 text-sm">farhan-atef-zoha</div>
                  </div>
                </a>

                <a 
                  href="http://github.com/fazoha" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:border-slate-300 hover:bg-slate-200 transition-all group"
                >
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-xl">💻</div>
                  <div className="text-left">
                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">GitHub</div>
                    <div className="font-bold text-slate-900 text-sm">github.com/fazoha</div>
                  </div>
                </a>
              </div>

              <button 
                onClick={() => setShowContact(false)}
                className="mt-8 w-full bg-slate-900 text-white py-4 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.3em] hover:bg-red-500 transition-all shadow-xl"
              >
                Back to Map
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`absolute top-12 right-12 flex flex-col gap-4 z-20 transition-all duration-700 ${mapState.selectedArea || showContact ? 'opacity-0 translate-x-10' : 'opacity-100'}`}>
        <a 
          href="http://github.com/fazoha" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-white/80 backdrop-blur-md px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-all text-slate-900 font-black text-[10px] uppercase tracking-widest border border-white text-center flex items-center justify-center gap-2"
        >
          <span className="text-xs">💻</span> GitHub
        </a>
        <a 
          href="https://linkedin.com/in/farhan-atef-zoha" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-white/80 backdrop-blur-md px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-all text-slate-900 font-black text-[10px] uppercase tracking-widest border border-white text-center flex items-center justify-center gap-2"
        >
          <span className="text-xs">🔗</span> LinkedIn
        </a>
        <a 
          href="https://docs.google.com/document/d/1hz8qmv36uBdhh0sJLhv9k8DGX6ZU2KfravGQdwo17XU/edit?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-slate-900 px-8 py-3 rounded-full text-white font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-2xl hover:bg-blue-600 text-center flex items-center justify-center gap-2"
        >
          <span className="text-xs">📄</span> Resume
        </a>
      </div>
    </div>
  );
};

export default App;
