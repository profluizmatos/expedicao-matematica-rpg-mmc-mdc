// ============================================================
// ResultScreen - Tela final com pontuação e código de conclusão
// Design: Celebração com confetti e animações
// ============================================================

import { motion } from 'framer-motion';
import { generateCompletionCode, getPerformanceMessage } from '@/lib/gameData';

interface ResultScreenProps {
  totalScore: number;
  playerName: string;
  phaseScores: number[];
  onRestart: () => void;
}

export default function ResultScreen({ totalScore, playerName, phaseScores, onRestart }: ResultScreenProps) {
  const code = generateCompletionCode(totalScore);
  const message = getPerformanceMessage(totalScore);
  const percentage = (totalScore / 10) * 100;

  const getGradeColor = () => {
    if (totalScore >= 9) return '#4CAF50';
    if (totalScore >= 7) return '#2196F3';
    if (totalScore >= 5) return '#FF9800';
    return '#F44336';
  };

  const getGradeEmoji = () => {
    if (totalScore >= 9) return '🏆';
    if (totalScore >= 7) return '⭐';
    if (totalScore >= 5) return '👍';
    return '💪';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="w-full max-w-lg"
      >
        {/* Trophy/Grade */}
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="text-center mb-6"
        >
          <span className="text-7xl">{getGradeEmoji()}</span>
          <h1 className="font-[Fredoka] text-3xl font-bold text-white mt-3">
            Expedição Concluída!
          </h1>
          <p className="font-[Nunito] text-white/60 mt-1">{playerName}</p>
        </motion.div>

        {/* Score card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-4 border border-white/10"
        >
          {/* Big score */}
          <div className="text-center mb-4">
            <div className="inline-flex items-baseline gap-1">
              <span className="font-[Fredoka] text-6xl font-bold" style={{ color: getGradeColor() }}>
                {totalScore.toFixed(2)}
              </span>
              <span className="font-[Nunito] text-white/40 text-xl">/10</span>
            </div>
            <div className="w-full h-3 bg-white/10 rounded-full mt-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ delay: 0.6, duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ backgroundColor: getGradeColor() }}
              />
            </div>
            <p className="font-[Nunito] text-white/70 text-sm mt-3">{message}</p>
          </div>

          {/* Phase breakdown */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {phaseScores.map((score, i) => (
              <div key={i} className="text-center bg-white/5 rounded-lg p-2">
                <p className="font-[Nunito] text-white/40 text-xs">Fase {i + 1}</p>
                <p className={`font-[Fredoka] font-bold text-sm ${score >= 1.25 ? 'text-green-400' : score >= 0.75 ? 'text-yellow-400' : 'text-orange-400'}`}>
                  {score.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Completion code */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30 rounded-2xl p-5 mb-4 text-center"
        >
          <p className="font-[Nunito] text-yellow-300/80 text-sm mb-2">
            Código de Conclusão (anote ou tire foto):
          </p>
          <p className="font-[Fredoka] text-2xl font-bold text-yellow-400 tracking-wider select-all">
            {code}
          </p>
          <p className="font-[Nunito] text-white/40 text-xs mt-2">
            Apresente este código ao professor para registrar sua nota.
          </p>
        </motion.div>

        {/* Restart button */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={onRestart}
          className="w-full py-3 rounded-xl font-[Fredoka] font-bold text-lg text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-all active:scale-95"
        >
          🔄 Jogar Novamente
        </motion.button>
      </motion.div>
    </div>
  );
}
