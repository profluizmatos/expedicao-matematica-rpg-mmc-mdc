// ============================================================
// GameHUD - Interface do jogador (progresso, pontuação, mini-mapa)
// Design: Overlay semi-transparente com glassmorphism
// ============================================================

import { PHASES } from '@/lib/gameData';

interface GameHUDProps {
  currentPhase: number;
  completedPhases: number[];
  totalScore: number;
  playerName: string;
}

export default function GameHUD({ currentPhase, completedPhases, totalScore, playerName }: GameHUDProps) {
  const progress = (completedPhases.length / 8) * 100;

  return (
    <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
      {/* Top bar */}
      <div className="flex items-center justify-between p-3 mx-3 mt-3 rounded-xl pointer-events-auto"
        style={{ background: 'rgba(15,15,35,0.85)', backdropFilter: 'blur(10px)' }}>

        {/* Player info */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-[Fredoka] font-bold text-sm shadow-lg">
            {playerName.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-white font-[Fredoka] text-sm font-bold leading-tight">{playerName}</p>
            <p className="text-blue-300 font-[Nunito] text-xs">Explorador</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex-1 mx-4 max-w-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-white/70 font-[Nunito] text-xs">Progresso</span>
            <span className="text-yellow-400 font-[Fredoka] text-xs font-bold">{completedPhases.length}/8</span>
          </div>
          <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #4CAF50, #8BC34A, #CDDC39)',
              }}
            />
          </div>
        </div>

        {/* Score */}
        <div className="text-right">
          <p className="text-yellow-400 font-[Fredoka] text-lg font-bold leading-tight">{totalScore.toFixed(2)}</p>
          <p className="text-white/50 font-[Nunito] text-xs">pontos</p>
        </div>
      </div>

      {/* Phase indicators */}
      <div className="flex justify-center gap-1.5 mt-2">
        {PHASES.map((phase, i) => (
          <div
            key={i}
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-[Fredoka] font-bold transition-all duration-300 ${
              completedPhases.includes(i)
                ? 'bg-green-500 text-white scale-90'
                : i === currentPhase
                ? 'text-white ring-2 ring-white ring-offset-1 ring-offset-transparent scale-110'
                : 'bg-gray-600/50 text-gray-400 scale-90'
            }`}
            style={i === currentPhase ? { backgroundColor: phase.color } : completedPhases.includes(i) ? {} : {}}
            title={phase.title}
          >
            {completedPhases.includes(i) ? '✓' : i + 1}
          </div>
        ))}
      </div>

      {/* Current objective */}
      {currentPhase < 8 && (
        <div className="flex justify-center mt-2">
          <div className="bg-black/70 px-4 py-1.5 rounded-full pointer-events-auto">
            <p className="text-white font-[Nunito] text-xs">
              <span className="text-yellow-400 mr-1">Objetivo:</span>
              Vá até a estação <strong className="text-white">{PHASES[currentPhase].title}</strong>
              <span className="ml-1">{PHASES[currentPhase].icon}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
