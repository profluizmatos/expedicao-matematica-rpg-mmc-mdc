// ============================================================
// TitleScreen - Tela de título do jogo
// Design: Imagem de fundo com overlay e botão de início
// ============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';

const TITLE_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663202167243/UpNpgoiwsT3JWGjbLm4xXc/rpg_title_screen-dRCQ3e9772izp68qorGpRc.webp';

interface TitleScreenProps {
  onStart: (name: string) => void;
}

export default function TitleScreen({ onStart }: TitleScreenProps) {
  const [name, setName] = useState('');
  const [showInput, setShowInput] = useState(false);

  const handleStart = () => {
    if (!showInput) {
      setShowInput(true);
      return;
    }
    if (name.trim().length > 0) {
      onStart(name.trim());
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${TITLE_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-[#1a1a2e]/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full pb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="font-[Fredoka] text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-2">
            Expedição Matemática
          </h1>
          <p className="font-[Fredoka] text-xl md:text-2xl text-yellow-400 drop-shadow-md">
            O Enigma das Engrenagens
          </p>
          <p className="font-[Nunito] text-white/60 text-sm mt-2">
            MMC e MDC - 7º Ano do Ensino Fundamental
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full max-w-sm"
        >
          {showInput && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-4"
            >
              <label className="block text-white/80 font-[Nunito] text-sm mb-2 text-center">
                Digite seu nome, Explorador:
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                placeholder="Seu nome aqui..."
                autoFocus
                maxLength={30}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border-2 border-white/20 text-white font-[Nunito] text-center text-lg placeholder:text-white/30 focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </motion.div>
          )}

          <button
            onClick={handleStart}
            disabled={showInput && name.trim().length === 0}
            className="w-full py-4 rounded-xl font-[Fredoka] font-bold text-xl text-white transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #FF6B35, #F7C948)',
              boxShadow: '0 4px 20px rgba(255,107,53,0.4)',
            }}
          >
            {showInput ? '🚀 Iniciar Expedição' : '🎮 Jogar'}
          </button>

          <div className="mt-6 text-center">
            <p className="text-white/40 font-[Nunito] text-xs">
              Use WASD ou Setas para mover | E ou Clique para interagir
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
