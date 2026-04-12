// ============================================================
// Home - Controlador principal do jogo RPG
// Gerencia estados: título -> jogo -> resultado
// ============================================================

import { useState, useCallback, useMemo } from 'react';
import TitleScreen from '@/components/TitleScreen';
import GameCanvas from '@/components/GameCanvas';
import GameHUD from '@/components/GameHUD';
import ChallengeModal from '@/components/ChallengeModal';
import ResultScreen from '@/components/ResultScreen';
import { type Phase, getRandomizedPhases } from '@/lib/gameData';

type GameState = 'title' | 'playing' | 'challenge' | 'result';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('title');
  const [playerName, setPlayerName] = useState('');
  const [currentPhase, setCurrentPhase] = useState(0);
  const [completedPhases, setCompletedPhases] = useState<number[]>([]);
  const [phaseScores, setPhaseScores] = useState<number[]>([]);
  const [totalScore, setTotalScore] = useState(0);
  const [activeChallenge, setActiveChallenge] = useState<Phase | null>(null);
  const [randomizedPhases, setRandomizedPhases] = useState<Phase[]>([]);

  // Memoize randomized phases to avoid re-randomizing on every render
  const phasesForGame = useMemo(() => {
    if (randomizedPhases.length === 0) {
      return getRandomizedPhases();
    }
    return randomizedPhases;
  }, [randomizedPhases]);

  const handleStart = (name: string) => {
    setPlayerName(name);
    setGameState('playing');
    setCurrentPhase(0);
    setCompletedPhases([]);
    setPhaseScores([]);
    setTotalScore(0);
    setRandomizedPhases(getRandomizedPhases());
  };

  const handleStationInteract = useCallback(() => {
    // Get the current phase from randomized phases
    const phase = phasesForGame[currentPhase];
    setActiveChallenge(phase);
    setGameState('challenge');
  }, [currentPhase, phasesForGame]);

  const handleChallengeComplete = (score: number) => {
    const newPhaseScores = [...phaseScores, score];
    const newTotalScore = totalScore + score;
    const newCompleted = [...completedPhases, currentPhase];
    const nextPhase = currentPhase + 1;

    setPhaseScores(newPhaseScores);
    setTotalScore(newTotalScore);
    setCompletedPhases(newCompleted);
    setActiveChallenge(null);

    if (nextPhase >= 8) {
      setGameState('result');
    } else {
      setCurrentPhase(nextPhase);
      setGameState('playing');
    }
  };

  const handleChallengeClose = () => {
    setActiveChallenge(null);
    setGameState('playing');
  };

  const handleRestart = () => {
    setGameState('title');
    setPlayerName('');
    setCurrentPhase(0);
    setCompletedPhases([]);
    setPhaseScores([]);
    setTotalScore(0);
    setActiveChallenge(null);
  };

  if (gameState === 'title') {
    return <TitleScreen onStart={handleStart} />;
  }

  if (gameState === 'result') {
    return (
      <ResultScreen
        totalScore={totalScore}
        playerName={playerName}
        phaseScores={phaseScores}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#1a1a2e]">
      {/* Game canvas */}
      <GameCanvas
        onStationInteract={handleStationInteract}
        completedPhases={completedPhases}
        currentPhase={currentPhase}
        gameStarted={gameState === 'playing'}
        phases={phasesForGame}
      />

      {/* HUD overlay */}
      <GameHUD
        currentPhase={currentPhase}
        completedPhases={completedPhases}
        totalScore={totalScore}
        playerName={playerName}
      />

      {/* Challenge modal */}
      {gameState === 'challenge' && activeChallenge && (
        <ChallengeModal
          phase={activeChallenge}
          onComplete={handleChallengeComplete}
          onClose={handleChallengeClose}
        />
      )}
    </div>
  );
}
