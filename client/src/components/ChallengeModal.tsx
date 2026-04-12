// ============================================================
// ChallengeModal - Modal de desafio MMC/MDC
// Design: Glassmorphism com animações suaves
// ============================================================

import { useState, useEffect } from 'react';
import { type Phase } from '@/lib/gameData';
import { motion, AnimatePresence } from 'framer-motion';

interface ChallengeModalProps {
  phase: Phase | null;
  onComplete: (score: number) => void;
  onClose: () => void;
}

export default function ChallengeModal({ phase, onComplete, onClose }: ChallengeModalProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [phaseScore, setPhaseScore] = useState(1.25);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    setSelectedOption(null);
    setAttempts(0);
    setShowResult(false);
    setIsCorrect(false);
    setPhaseScore(1.25);
    setShowExplanation(false);
  }, [phase]);

  if (!phase) return null;

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);

    if (index === phase.correctIndex) {
      setIsCorrect(true);
      setShowResult(true);
      setTimeout(() => {
        setShowExplanation(true);
      }, 800);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      const newScore = Math.max(0.50, 1.25 - (newAttempts * 0.25));
      setPhaseScore(newScore);

      if (newAttempts >= 3) {
        setShowResult(true);
        setIsCorrect(false);
        setTimeout(() => {
          setShowExplanation(true);
        }, 800);
      } else {
        // Shake animation then reset
        setTimeout(() => {
          setSelectedOption(null);
        }, 600);
      }
    }
  };

  const handleContinue = () => {
    onComplete(phaseScore);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
      >
        <motion.div
          initial={{ scale: 0.8, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 30 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,245,255,0.95) 100%)',
          }}
        >
          {/* Header */}
          <div
            className="px-6 py-4 flex items-center gap-3"
            style={{ background: `linear-gradient(135deg, ${phase.color}, ${phase.color}dd)` }}
          >
            <span className="text-3xl">{phase.icon}</span>
            <div>
              <h2 className="text-white font-[Fredoka] text-xl font-bold">
                Fase {phase.id}: {phase.title}
              </h2>
              <span className="text-white/80 font-[Nunito] text-sm">
                Conceito: {phase.concept} | Tentativas restantes: {3 - attempts}
              </span>
            </div>
            <div className="ml-auto bg-white/20 px-3 py-1 rounded-full">
              <span className="text-white font-[Fredoka] font-bold">{phaseScore.toFixed(2)} pts</span>
            </div>
          </div>

          {/* Story */}
          <div className="px-6 py-4">
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg mb-4">
              <p className="font-[Nunito] text-gray-700 text-sm leading-relaxed">
                {phase.story}
              </p>
            </div>

            {/* Question */}
            <h3 className="font-[Fredoka] text-lg font-bold text-gray-800 mb-4">
              {phase.question}
            </h3>

            {/* Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {phase.options.map((option, i) => {
                let btnStyle = 'bg-white border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700';
                if (showResult && i === phase.correctIndex) {
                  btnStyle = 'bg-green-100 border-2 border-green-500 text-green-800';
                } else if (selectedOption === i && !isCorrect && !showResult) {
                  btnStyle = 'bg-red-100 border-2 border-red-400 text-red-700 animate-[shake_0.5s_ease-in-out]';
                } else if (selectedOption === i && showResult && !isCorrect) {
                  btnStyle = 'bg-red-100 border-2 border-red-400 text-red-700';
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={showResult}
                    className={`${btnStyle} px-4 py-3 rounded-xl font-[Nunito] font-bold text-base transition-all duration-200 ${!showResult ? 'active:scale-95' : ''}`}
                  >
                    <span className="mr-2 opacity-50">{String.fromCharCode(65 + i)})</span>
                    {option}
                  </button>
                );
              })}
            </div>

            {/* Result feedback */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl mb-4 ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}
              >
                <p className={`font-[Fredoka] text-lg font-bold ${isCorrect ? 'text-green-700' : 'text-orange-700'}`}>
                  {isCorrect ? '🎉 Parabéns! Resposta correta!' : '😅 Não foi dessa vez! Veja a explicação:'}
                </p>
                <p className="font-[Nunito] text-sm mt-1 text-gray-600">
                  Pontuação desta fase: <strong>{phaseScore.toFixed(2)}</strong> de 1.25
                </p>
              </motion.div>
            )}

            {/* Explanation */}
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-4"
              >
                <h4 className="font-[Fredoka] text-blue-800 font-bold mb-2">Explicação:</h4>
                <pre className="font-[Nunito] text-sm text-blue-700 whitespace-pre-wrap">
                  {phase.explanation}
                </pre>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          {showExplanation && (
            <div className="px-6 pb-5">
              <button
                onClick={handleContinue}
                className="w-full py-3 rounded-xl font-[Fredoka] font-bold text-lg text-white transition-all hover:scale-[1.02] active:scale-95"
                style={{ background: `linear-gradient(135deg, ${phase.color}, ${phase.color}cc)` }}
              >
                {phase.id < 8 ? 'Continuar Expedição →' : 'Ver Resultado Final →'}
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
