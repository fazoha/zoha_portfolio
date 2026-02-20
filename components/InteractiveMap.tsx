
import React, { useMemo, useRef, useState, useEffect } from 'react';
import { AreaID, Season } from '../types';
import { PORTFOLIO_CONTENT } from '../data';

interface InteractiveMapProps {
  onAreaClick: (id: AreaID) => void;
  onAreaHover: (id: AreaID | null) => void;
  onBillboardClick: () => void;
  selectedArea: AreaID | null;
  hoveredArea: AreaID | null;
  season: Season;
}

const Billboard: React.FC<{ x: number; y: number, onClick: () => void }> = ({ x, y, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <g 
      transform={`translate(${x}, ${y})`} 
      className="cursor-pointer group" 
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <rect x="-32" y="-40" width="6" height="40" fill="#334155" />
      <rect x="26" y="-40" width="6" height="40" fill="#334155" />
      <ellipse cx="-29" cy="0" rx="8" ry="3" fill="black" opacity="0.1" />
      <ellipse cx="29" cy="0" rx="8" ry="3" fill="black" opacity="0.1" />
      <rect x="-55" y="-115" width="110" height="75" fill="black" opacity="0.1" rx="4" />
      <rect 
        x="-55" 
        y="-120" 
        width="110" 
        height="80" 
        fill={isHovered ? "#fffbeb" : "white"} 
        stroke={isHovered ? "#f87171" : "#ef4444"} 
        strokeWidth="5" 
        rx="4" 
        className="transition-all duration-300"
        style={{ filter: isHovered ? 'drop-shadow(0 0 25px rgba(251, 191, 36, 0.7))' : 'none' }}
      />
      <rect x="-55" y="-120" width="12" height="12" fill={isHovered ? "#f87171" : "#ef4444"} rx="2" />
      <rect x="43" y="-120" width="12" height="12" fill={isHovered ? "#f87171" : "#ef4444"} rx="2" />
      <rect x="-55" y="-52" width="12" height="12" fill={isHovered ? "#f87171" : "#ef4444"} rx="2" />
      <rect x="43" y="-52" width="12" height="12" fill={isHovered ? "#f87171" : "#ef4444"} rx="2" />
      <text x="0" y="-100" textAnchor="middle" style={{ fontSize: '10px', fontWeight: 900, fill: isHovered ? '#f87171' : '#ef4444', letterSpacing: '0.05em' }}>
        WANT TO
      </text>
      <text x="0" y="-82" textAnchor="middle" style={{ fontSize: '11px', fontWeight: 950, fill: '#1e293b', letterSpacing: '0.02em' }}>
        WORK WITH ME?
      </text>
      <text x="0" y="-58" textAnchor="middle" style={{ fontSize: '14px', fontWeight: 900, fill: isHovered ? '#f87171' : '#ef4444', letterSpacing: '0.12em' }}>
        CLICK ME
      </text>
      <g transform="translate(0, -125)">
        <circle cx="-35" cy="0" r="3" fill={isHovered ? "#fbbf24" : "#cbd5e1"} className="transition-colors duration-300" />
        <circle cx="0" cy="0" r="3" fill={isHovered ? "#fbbf24" : "#cbd5e1"} className="transition-colors duration-300" />
        <circle cx="35" cy="0" r="3" fill={isHovered ? "#fbbf24" : "#cbd5e1"} className="transition-colors duration-300" />
        {isHovered && (
          <g opacity="0.5">
            <path d="M -35 0 L -55 40 L -15 40 Z" fill="url(#lightBeam)" />
            <path d="M 0 0 L -20 40 L 20 40 Z" fill="url(#lightBeam)" />
            <path d="M 35 0 L 15 40 L 55 40 Z" fill="url(#lightBeam)" />
          </g>
        )}
      </g>
      <defs>
        <linearGradient id="lightBeam" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="1" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </linearGradient>
      </defs>
    </g>
  );
};

const JellyBeanHouse: React.FC<{ x: number; color: string }> = ({ x, color }) => (
  <g transform={`translate(${x}, 650) scale(0.7)`}>
    <rect x="-42" y="-5" width="84" height="5" fill="#1e293b" opacity="0.3" />
    <rect x="-40" y="-130" width="80" height="130" fill={color} />
    <rect x="-40" y="-155" width="80" height="25" fill="#374151" />
    <g transform="translate(-22, -150)">
      <rect x="0" y="0" width="12" height="15" fill="white" />
      <rect x="1.5" y="1.5" width="9" height="12" fill="#111827" />
      <path d="M 0 0 L 6 -6 L 12 0 Z" fill="white" />
    </g>
    <g transform="translate(10, -150)">
      <rect x="0" y="0" width="12" height="15" fill="white" />
      <rect x="1.5" y="1.5" width="9" height="12" fill="#111827" />
      <path d="M 0 0 L 6 -6 L 12 0 Z" fill="white" />
    </g>
    {[ -22, 10 ].map((wx) => (
      <g key={wx} transform={`translate(${wx}, -105)`}>
        <rect x="0" y="0" width="16" height="20" fill="white" />
        <rect x="1.5" y="1.5" width="13" height="17" fill="#111827" />
        <rect x="0" y="20" width="16" height="2" fill="white" />
      </g>
    ))}
    {[ -22, 10 ].map((wx) => (
      <g key={wx} transform={`translate(${wx}, -70)`}>
        <rect x="0" y="0" width="16" height="20" fill="white" />
        <rect x="1.5" y="1.5" width="13" height="17" fill="#111827" />
        <rect x="0" y="20" width="16" height="2" fill="white" />
      </g>
    ))}
    <g transform="translate(-22, -30)">
      <rect x="0" y="0" width="15" height="22" fill="white" />
      <rect x="1.5" y="1.5" width="12" height="20.5" fill="#7f1d1d" />
      <circle cx="11" cy="11" r="1.2" fill="#fbbf24" />
    </g>
    <g transform="translate(10, -30)">
      <rect x="0" y="0" width="16" height="20" fill="white" />
      <rect x="1.5" y="1.5" width="13" height="17" fill="#111827" />
    </g>
    <g transform="translate(-35, 0)">
      <rect x="0" y="0" width="25" height="4" fill="#1f2937" />
      <line x1="0" y1="0" x2="0" y2="-15" stroke="white" strokeWidth="1.5" />
      <line x1="25" y1="0" x2="25" y2="-15" stroke="white" strokeWidth="1.5" />
      <line x1="0" y1="-15" x2="25" y2="-15" stroke="white" strokeWidth="1.5" />
      {[ 5, 10, 15, 20 ].map(lx => (
        <line key={lx} x1={lx} y1="0" x2={lx} y2="-15" stroke="white" strokeWidth="0.8" opacity="0.4" />
      ))}
    </g>
  </g>
);

const LandmarkBuilding: React.FC<{
  x: number;
  y: number;
  id: AreaID;
  color: string;
  icon: string;
  label: string;
  isSelected: boolean;
  isHovered: boolean;
  onClick: () => void;
  onHover: (id: AreaID | null) => void;
}> = ({ x, y, id, color, icon, label, isSelected, isHovered, onClick, onHover }) => {
  const iconY = useMemo(() => {
    switch(id) {
      case AreaID.Internship: return -310;
      case AreaID.Future: return -300;
      case AreaID.University: return -240;
      case AreaID.Projects: return -170;
      case AreaID.Skills: return -160;
      default: return -280;
    }
  }, [id]);

  const renderBuilding = () => {
    switch(id) {
      case AreaID.University:
        return (
          <g>
            <rect x="-65" y="-5" width="130" height="5" fill="#450a0a" opacity="0.4" />
            <rect x="-60" y="-150" width="120" height="150" fill="#991b1b" />
            <rect x="-30" y="-175" width="60" height="25" fill="#991b1b" />
            <path d="M -35 -175 L 35 -175 L 0 -200 Z" fill="#334155" />
            <rect x="-70" y="-15" width="140" height="15" fill="#64748b" />
            {[ -45, -15, 15, 45 ].map(wx => [ -120, -80, -40 ].map(wy => {
              if (wy === -40 && (wx === -15 || wx === 15)) return null;
              return <rect key={`${wx}-${wy}`} x={wx-8} y={wy} width="16" height="22" fill="#f8fafc" opacity="0.8" />;
            }))}
            <rect x="-15" y="-35" width="30" height="35" fill="#450a0a" />
            <rect x="-15" y="-35" width="30" height="2" fill="#fef08a" opacity="0.5" />
          </g>
        );
      case AreaID.Internship:
        return (
          <g>
            <rect x="-60" y="-5" width="120" height="5" fill="#0f172a" opacity="0.4" />
            <rect x="-55" y="-220" width="110" height="220" fill="#0f172a" />
            <rect x="-55" y="-220" width="110" height="220" fill="url(#glassGrad)" opacity="0.4" />
            {[ -40, -15, 10, 35 ].map(wx => [ -200, -170, -140, -110, -80, -50 ].map(wy => (
              <rect key={`${wx}-${wy}`} x={wx} y={wy} width="12" height="18" fill="#e0f2fe" opacity="0.6" />
            )))}
            <rect x="-55" y="-230" width="110" height="10" fill="#334155" />
            <rect x="25" y="-270" width="4" height="50" fill="#64748b" />
            <circle cx="27" cy="-270" r="3" fill="#ef4444" className="animate-pulse" />
            <rect x="-15" y="-25" width="30" height="35" fill="#38bdf8" />
            <defs>
              <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="white" stopOpacity="0.5" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
          </g>
        );
      case AreaID.Projects:
        return (
          <g>
            <rect x="-85" y="-5" width="170" height="5" fill="#1e293b" opacity="0.3" />
            <rect x="-80" y="-100" width="160" height="100" fill="#94a3b8" stroke="#475569" strokeWidth="3" />
            <rect x="-50" y="-130" width="40" height="30" fill="#64748b" stroke="#475569" strokeWidth="2" />
            <path d="M 10 -100 A 40 40 0 0 1 90 -100" fill="#475569" />
            <rect x="-70" y="-70" width="140" height="40" fill="#0ea5e9" opacity="0.15" />
            <line x1="-80" y1="-80" x2="80" y2="-80" stroke="white" strokeWidth="0.5" opacity="0.3" />
            <line x1="-80" y1="-60" x2="80" y2="-60" stroke="white" strokeWidth="0.5" opacity="0.3" />
           
          </g>
        );
      case AreaID.Skills:
        return (
          <g>
            <rect x="-80" y="-5" width="160" height="5" fill="#1e293b" opacity="0.3" />
            <path d="M -75 0 L 75 0 L 75 -80 L 35 -120 L 35 -80 L -5 -120 L -5 -80 L -45 -120 L -45 -80 L -75 -80 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
            <rect x="-55" y="-60" width="20" height="40" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
            <rect x="35" y="-60" width="20" height="40" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
            <rect x="-10" y="-50" width="20" height="50" fill="#475569" stroke="#334155" strokeWidth="1" />
           
          </g>
        );
      case AreaID.Future:
        return (
          <g>
            <rect x="-50" y="-5" width="100" height="5" fill="#1e293b" opacity="0.3" />
            <rect x="-45" y="-170" width="90" height="170" fill="#475569" />
            <g fill="#334155">
              <rect x="-50" y="-180" width="30" height="15" />
              <rect x="-10" y="-180" width="20" height="15" />
              <rect x="20" y="-180" width="30" height="15" />
            </g>
            <line x1="0" y1="-180" x2="0" y2="-250" stroke="#1e293b" strokeWidth="4" />
            <circle cx="0" cy="-255" r="7" fill="#ef4444" className="animate-pulse" />
            <rect x="-10" y="-140" width="20" height="30" fill="#fef08a" opacity="0.8" />
          </g>
        );
    }
  };

  return (
    <g 
      transform={`translate(${x}, ${y})`} 
      className="cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
    >
      <ellipse cx="0" cy="0" rx={isHovered ? 75 : 65} ry="14" fill="black" opacity={isHovered ? 0.3 : 0.15} className="transition-all duration-500" />
      <g className={`transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${isHovered && !isSelected ? 'scale-110' : 'scale-100'}`}>
        {renderBuilding()}
        <g transform={`translate(0, ${iconY})`}>
           <circle r="26" fill="white" className="shadow-lg" />
           <text textAnchor="middle" dy="11" style={{ fontSize: '32px' }}>{icon}</text>
        </g>
      </g>
    </g>
  );
};

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ 
  onAreaClick, 
  onAreaHover, 
  onBillboardClick,
  selectedArea,
  hoveredArea,
  season
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const roadWidth = 2300; 
  const totalWidth = roadWidth + 200; 
  
  const [zoomTransform, setZoomTransform] = useState({ transform: 'scale(1)', transformOrigin: 'center center' });
  const [sunPulse, setSunPulse] = useState(false);
  
  // High-fidelity Dragging States
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const velocityRef = useRef(0);
  const lastMouseXRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);

  const regions = useMemo(() => [
    { id: AreaID.University, color: '#991b1b', x: 350, y: 650, width: 120, label: "Education" },
    { id: AreaID.Internship, color: '#0f172a', x: 850, y: 650, width: 110, label: "Experience" },
    { id: AreaID.Projects, color: '#475569', x: 1300, y: 650, width: 160, label: "Projects" },
    { id: AreaID.Skills, color: '#475569', x: 1750, y: 650, width: 150, label: "Skills & Tools" },
    { id: AreaID.Future, color: '#1e293b', x: 2150, y: 650, width: 90, label: "Goals" }
  ], []);

  const fillers = useMemo(() => {
    const list = [];
    const colors = ['#dc2626', '#ea580c', '#16a34a', '#2563eb', '#f97316'];
    const houseSpacing = 65; 
    const clearanceBuffer = 45;
    for (let x = 80; x < roadWidth - 100; x += houseSpacing) {
      const isOccupied = regions.some(r => {
        const halfWidth = r.width / 2;
        const exclusionZoneStart = r.x - halfWidth - clearanceBuffer;
        const exclusionZoneEnd = r.x + halfWidth + clearanceBuffer;
        return x > exclusionZoneStart && x < exclusionZoneEnd;
      });
      if (isOccupied) continue;
      list.push({ x, color: colors[Math.floor(x / houseSpacing) % colors.length] });
    }
    return list;
  }, [regions, roadWidth]);

  // Visual effects
  const clouds = useMemo(() => Array.from({ length: 22 }).map((_, i) => ({
    id: i, top: `${Math.random() * 60}%`, scale: 0.6 + Math.random() * 1.5,
    duration: 80 + Math.random() * 80, delay: -(Math.random() * 160), opacity: 0.2 + Math.random() * 0.4
  })), []);

  const birds = useMemo(() => Array.from({ length: 18 }).map((_, i) => ({
    id: i, top: `${5 + Math.random() * 50}%`, duration: 30 + Math.random() * 30,
    delay: -(Math.random() * 60), scale: 0.6 + Math.random() * 1.0
  })), []);

  const snowFlakes = useMemo(() => Array.from({ length: 120 }).map((_, i) => ({
    id: i, left: `${Math.random() * 100}%`, delay: `${Math.random() * 10}s`,
    duration: `${5 + Math.random() * 5}s`, size: 4 + Math.random() * 6, opacity: 0.8 + Math.random() * 0.2
  })), []);

  const mountainRangeVast = useMemo(() => {
    const points = [];
    const step = 250;
    for (let x = -500; x <= totalWidth + 500; x += step) {
      points.push(`${x},${200 + Math.random() * 150}`);
    }
    return `M -500,650 L ${points.join(' L ')} L ${totalWidth + 500},650 Z`;
  }, [totalWidth]);

  const mountainRangeFar = useMemo(() => {
    const points = [];
    const step = 200;
    for (let x = -400; x <= totalWidth + 400; x += step) {
      points.push(`${x},${300 + Math.random() * 200}`);
    }
    return `M -400,650 L ${points.join(' L ')} L ${totalWidth + 400},650 Z`;
  }, [totalWidth]);

  const mountainRangeClose = useMemo(() => {
    const points = [];
    const step = 150;
    for (let x = -200; x <= totalWidth + 200; x += step) {
      points.push(`${x},${400 + Math.random() * 150}`);
    }
    return `M -200,650 L ${points.join(' L ')} L ${totalWidth + 200},650 Z`;
  }, [totalWidth]);

  // Handle Zoom Focus
  useEffect(() => {
    if (!selectedArea) {
      setZoomTransform({ transform: 'scale(1)', transformOrigin: 'center center' });
      return;
    }
    const region = regions.find(r => r.id === selectedArea);
    if (!region) return;
    const currentScroll = scrollRef.current?.scrollLeft || 0;
    const targetScreenX = window.innerWidth * 0.15;
    const translateX = (currentScroll + targetScreenX) - region.x;
    setZoomTransform({
      transform: `translateX(${translateX}px) scale(1.6)`,
      transformOrigin: `${region.x}px ${region.y - 120}px`
    });
  }, [selectedArea, regions]);

  // Inertia / Momentum Loop
  const applyInertia = () => {
    if (!scrollRef.current || isDragging) return;
    
    velocityRef.current *= 0.95; // Friction coefficient
    scrollRef.current.scrollLeft -= velocityRef.current;

    if (Math.abs(velocityRef.current) > 0.1) {
      animationFrameRef.current = requestAnimationFrame(applyInertia);
    } else {
      velocityRef.current = 0;
    }
  };

  // Drag Handlers
  const startDragging = (e: React.MouseEvent) => {
    if (selectedArea) return;
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    
    setIsDragging(true);
    startXRef.current = e.pageX - (scrollRef.current?.offsetLeft || 0);
    scrollLeftRef.current = scrollRef.current?.scrollLeft || 0;
    lastMouseXRef.current = e.pageX;
    velocityRef.current = 0;
  };

  const stopDragging = () => {
    if (!isDragging) return;
    setIsDragging(false);
    applyInertia();
  };

  const onDragging = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current || selectedArea) return;
    e.preventDefault();
    
    const x = e.pageX - (scrollRef.current.offsetLeft || 0);
    const walk = (x - startXRef.current);
    
    // Calculate instantaneous velocity for inertia
    velocityRef.current = e.pageX - lastMouseXRef.current;
    lastMouseXRef.current = e.pageX;

    scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  // Smooth Wheel Redirection
  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    const handleWheel = (e: WheelEvent) => {
      if (selectedArea) return;
      if (e.deltaY !== 0) {
        e.preventDefault();
        
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        
        // Use native smooth scrolling for small wheel ticks
        slider.scrollBy({
          left: e.deltaY * 1.5,
          behavior: 'auto' // 'smooth' can conflict with high-freq events, 'auto' is actually smoother here if delta is consistent
        });

        // Add to velocity for a small trailing inertia feel even on scroll
        velocityRef.current = -e.deltaY * 0.1;
      }
    };

    slider.addEventListener('wheel', handleWheel, { passive: false });
    return () => slider.removeEventListener('wheel', handleWheel);
  }, [selectedArea]);

  const handleSunClick = () => {
    setSunPulse(true);
    setTimeout(() => setSunPulse(false), 800);
  };

  const isSunny = season === Season.Sunny;
  const skyClass = isSunny ? 'bg-sky-200' : 'bg-blue-600';
  const groundColor = '#334155';
  const snowOpacity = isSunny ? 0 : 1;
  const sunOpacity = isSunny ? 1 : 0.7;

  return (
    <div 
      ref={scrollRef}
      onMouseDown={startDragging}
      onMouseLeave={stopDragging}
      onMouseUp={stopDragging}
      onMouseMove={onDragging}
      className={`w-full h-full overflow-x-auto overflow-y-hidden select-none transition-all duration-1000 ${selectedArea ? 'pointer-events-none' : isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{ scrollBehavior: selectedArea ? 'smooth' : 'auto' }}
    >
      <div 
        style={{ 
          width: `${totalWidth}px`, 
          height: '100%',
          transition: 'transform 1.5s cubic-bezier(0.2, 0, 0, 1)',
          ...zoomTransform,
          '--total-width': `${totalWidth}px`
        } as any} 
        className={`relative transition-colors duration-[2000ms] ${skyClass}`}
      >
        {/* Background Gradients */}
        <div className={`absolute inset-0 transition-opacity duration-[2000ms] bg-gradient-to-b from-blue-500 via-sky-300 to-white pointer-events-none ${isSunny ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`absolute inset-0 transition-opacity duration-[2000ms] bg-gradient-to-b from-blue-700 via-sky-500 to-sky-200 pointer-events-none ${!isSunny ? 'opacity-100' : 'opacity-0'}`} />
        
        {/* Sun */}
        <div 
          onClick={handleSunClick}
          className={`absolute top-20 left-32 pointer-events-auto cursor-pointer group transition-all duration-500 z-10 ${sunPulse ? 'scale-125' : 'hover:scale-110'}`}
          style={{ opacity: sunOpacity }}
        >
          <div className={`w-32 h-32 bg-yellow-400 rounded-full shadow-[0_0_120px_rgba(251,191,36,0.9)] transition-all duration-500 ${sunPulse ? 'shadow-[0_0_180px_rgba(251,191,36,1)]' : 'group-hover:shadow-[0_0_150px_rgba(251,191,36,1)]'}`} />
          {sunPulse && <div className="absolute inset-0 animate-ping bg-yellow-200 rounded-full opacity-60" />}
          <div className={`absolute inset-0 transition-opacity duration-500 ${sunPulse ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="absolute top-1/2 left-1/2 w-1 h-20 bg-yellow-100/40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-sm"
                style={{ transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-80px)` }} />
            ))}
          </div>
        </div>

        {/* Snowflakes */}
        <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-1000 ${season === Season.Winter ? 'opacity-100' : 'opacity-0'}`}>
          {snowFlakes.map(flake => (
            <div key={flake.id} className="absolute bg-white rounded-full blur-[1px]"
              style={{ left: flake.left, top: '-20px', width: flake.size, height: flake.size, opacity: flake.opacity, animation: `snow-fall ${flake.duration} linear infinite`, animationDelay: flake.delay }} />
          ))}
        </div>

        {/* Birds */}
        <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-1000 ${isSunny ? 'opacity-100' : 'opacity-0'}`}>
          {birds.map((bird) => (
            <div key={bird.id} className="absolute animate-bird"
              style={{ top: bird.top, left: '0px', animationDelay: `${bird.delay}s`, animationDuration: `${bird.duration}s`, transform: `scale(${bird.scale})` }}>
              <svg width="40" height="20" viewBox="0 0 40 20">
                <path d="M 5 10 Q 12 0 20 10 Q 28 0 35 10" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" className="animate-wing" />
              </svg>
            </div>
          ))}
        </div>

        {/* Clouds */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {clouds.map((cloud) => (
            <div key={cloud.id} className="absolute animate-cloud"
              style={{ top: cloud.top, left: '0px', animationDelay: `${cloud.delay}s`, animationDuration: `${cloud.duration}s`, opacity: cloud.opacity, transform: `scale(${cloud.scale})` }}>
              <div className="bg-white w-48 h-14 rounded-full blur-2xl" />
              <div className="bg-white w-24 h-24 rounded-full blur-2xl -mt-12 ml-12" />
            </div>
          ))}
        </div>

        {/* Main Street Map SVG */}
        <svg width={totalWidth} height="1000" viewBox={`0 0 ${totalWidth} 1000`} className="absolute inset-0">
          <defs>
            <linearGradient id="snowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={snowOpacity} />
              <stop offset="25%" stopColor="#ffffff" stopOpacity={snowOpacity * 0.8} />
              <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fogGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="100%" stopColor="white" stopOpacity={isSunny ? 0.4 : 0.6} />
            </linearGradient>
          </defs>

          {/* Mountains */}
          <g opacity="0.4">
            <path d={mountainRangeVast} fill={!isSunny ? "#cbd5e1" : "#94a3b8"} className="transition-all duration-2000" />
            <path d={mountainRangeVast} fill="url(#snowGrad)" />
          </g>
          <g opacity="0.6">
            <path d={mountainRangeFar} fill={!isSunny ? "#94a3b8" : "#64748b"} className="transition-all duration-2000" />
            <path d={mountainRangeFar} fill="url(#snowGrad)" />
          </g>
          <g opacity="0.9">
            <path d={mountainRangeClose} fill={!isSunny ? "#475569" : "#334155"} className="transition-all duration-2000" />
            <path d={mountainRangeClose} fill="url(#snowGrad)" />
          </g>

          {/* Ground & Fog */}
          <rect x="0" y="520" width={totalWidth} height="130" fill="url(#fogGrad)" />
          <rect x="0" y="630" width={totalWidth} height="20" fill={!isSunny ? "#94a3b8" : "#cbd5e1"} className="transition-all duration-2000" />
          <rect x="0" y="650" width={totalWidth} height="150" fill={groundColor} className="transition-all duration-2000" />
          
          <text x="60" y="750" fill="white" opacity="0.15" style={{ fontSize: '8px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.25em' }}>
            Modelled after St john's, NL
          </text>
          
          {Array.from({length: 12}).map((_, i) => (
             <rect key={i} x={i * 200 + 100} y="720" width="80" height="4" fill="white" opacity={0.2} />
          ))}

          {/* Contact Billboard */}
          <Billboard x={2350} y={650} onClick={onBillboardClick} />

          {/* Fillers (Houses) */}
          {fillers.map((f, i) => (
            <JellyBeanHouse key={i} x={f.x} color={f.color} />
          ))}
          
          {/* Main Locations */}
          {regions.map((region) => (
            <LandmarkBuilding
              key={region.id}
              {...region}
              icon={PORTFOLIO_CONTENT[region.id].icon}
              isSelected={selectedArea === region.id}
              isHovered={hoveredArea === region.id}
              onClick={() => onAreaClick(region.id)}
              onHover={onAreaHover}
            />
          ))}
          
          {/* Ocean */}
          <g>
            <rect x="0" y="800" width={totalWidth} height="200" fill={!isSunny ? "#0c4a6e" : "#2563eb"} className="transition-all duration-2000" />
          </g>
        </svg>
      </div>
      <style>{`
        @keyframes snow-fall {
          0% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(250px) translateX(20px); }
          50% { transform: translateY(500px) translateX(-20px); }
          75% { transform: translateY(750px) translateX(20px); }
          100% { transform: translateY(1100px) translateX(0); }
        }
        .animate-cloud { animation: cloud-move linear infinite; }
        @keyframes cloud-move {
          from { transform: translateX(-600px); }
          to { transform: translateX(calc(var(--total-width) + 600px)); }
        }
        .animate-bird { animation: bird-move linear infinite; }
        @keyframes bird-move {
          from { transform: translateX(-100px) translateY(0); }
          50% { transform: translateX(calc(var(--total-width) / 2)) translateY(-40px); }
          to { transform: translateX(calc(var(--total-width) + 100px)) translateY(0); }
        }
        .animate-wing { animation: wing-flap 0.5s ease-in-out infinite alternate; transform-origin: center; }
        @keyframes wing-flap {
          from { d: path("M 5 10 Q 12 0 20 10 Q 28 0 35 10"); }
          to { d: path("M 5 10 Q 12 20 20 10 Q 28 20 35 10"); }
        }
      `}</style>
    </div>
  );
};

export default InteractiveMap;
