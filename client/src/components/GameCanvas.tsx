// ============================================================
// GameCanvas - Motor do RPG 2D
// Design: Mapa top-down com personagem controlável
// Controles: WASD/Setas + Clique do mouse
// ============================================================

import { useEffect, useRef, useState, useCallback } from 'react';
import { PHASES, STATION_POSITIONS, PLAYER_START, type Phase } from '@/lib/gameData';

const MAP_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663202167243/UpNpgoiwsT3JWGjbLm4xXc/rpg_map_background-8YcRsUxBeXamSaqnhHhduo.webp';
const CHAR_SHEET = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663202167243/UpNpgoiwsT3JWGjbLm4xXc/rpg_character_spritesheet-DvZtqFqetqeZXyzAbwYYHd.png';

interface GameCanvasProps {
  onStationInteract: (phase: Phase) => void;
  completedPhases: number[];
  currentPhase: number;
  gameStarted: boolean;
}

interface PlayerPos {
  x: number;
  y: number;
}

interface TargetPos {
  x: number;
  y: number;
}

export default function GameCanvas({ onStationInteract, completedPhases, currentPhase, gameStarted }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef<PlayerPos>({ x: PLAYER_START.x, y: PLAYER_START.y });
  const targetRef = useRef<TargetPos | null>(null);
  const keysRef = useRef<Set<string>>(new Set());
  const directionRef = useRef<number>(0); // 0=down, 1=left, 2=right, 3=up
  const frameRef = useRef<number>(0);
  const animTimerRef = useRef<number>(0);
  const isMovingRef = useRef<boolean>(false);
  const mapImgRef = useRef<HTMLImageElement | null>(null);
  const charImgRef = useRef<HTMLImageElement | null>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [nearStation, setNearStation] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(true);
  const rafRef = useRef<number>(0);

  // Load images
  useEffect(() => {
    let loaded = 0;
    const checkLoaded = () => {
      loaded++;
      if (loaded >= 2) setImagesLoaded(true);
    };

    const mapImg = new Image();
    mapImg.crossOrigin = 'anonymous';
    mapImg.onload = checkLoaded;
    mapImg.src = MAP_BG;
    mapImgRef.current = mapImg;

    const charImg = new Image();
    charImg.crossOrigin = 'anonymous';
    charImg.onload = checkLoaded;
    charImg.src = CHAR_SHEET;
    charImgRef.current = charImg;
  }, []);

  // Keyboard controls
  useEffect(() => {
    if (!gameStarted) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        e.preventDefault();
        keysRef.current.add(key);
        targetRef.current = null;
        setShowHint(false);
      }
      if ((key === 'e' || key === ' ') && nearStation !== null) {
        e.preventDefault();
        const stationPhaseIndex = nearStation;
        if (stationPhaseIndex === currentPhase) {
          onStationInteract(PHASES[stationPhaseIndex]);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameStarted, nearStation, currentPhase, onStationInteract]);

  // Click-to-move
  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!gameStarted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = 100 / rect.width;
    const scaleY = 100 / rect.height;
    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * scaleY;

    // Check if clicked near a station
    const stationIndex = STATION_POSITIONS.findIndex((pos, i) => {
      const dist = Math.sqrt((clickX - pos.x) ** 2 + (clickY - pos.y) ** 2);
      return dist < 8 && i === currentPhase;
    });

    // Check if player is already near the station - interact immediately
    if (stationIndex !== -1) {
      const playerDist = Math.sqrt(
        (playerRef.current.x - STATION_POSITIONS[stationIndex].x) ** 2 +
        (playerRef.current.y - STATION_POSITIONS[stationIndex].y) ** 2
      );
      if (playerDist < 12) {
        onStationInteract(PHASES[stationIndex]);
        return;
      }
      targetRef.current = { x: STATION_POSITIONS[stationIndex].x, y: STATION_POSITIONS[stationIndex].y };
    } else {
      targetRef.current = { x: clickX, y: clickY };
    }
    setShowHint(false);
  }, [gameStarted, currentPhase, onStationInteract]);

  // Game loop
  useEffect(() => {
    if (!imagesLoaded || !gameStarted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const SPEED = 0.5;
    const INTERACT_DIST = 12;

    const gameLoop = () => {
      const cw = canvas.width;
      const ch = canvas.height;

      // Update player position
      let dx = 0, dy = 0;
      const keys = keysRef.current;

      if (keys.has('w') || keys.has('arrowup')) { dy -= 1; directionRef.current = 3; }
      if (keys.has('s') || keys.has('arrowdown')) { dy += 1; directionRef.current = 0; }
      if (keys.has('a') || keys.has('arrowleft')) { dx -= 1; directionRef.current = 1; }
      if (keys.has('d') || keys.has('arrowright')) { dx += 1; directionRef.current = 2; }

      // Click-to-move
      if (dx === 0 && dy === 0 && targetRef.current) {
        const tdx = targetRef.current.x - playerRef.current.x;
        const tdy = targetRef.current.y - playerRef.current.y;
        const dist = Math.sqrt(tdx * tdx + tdy * tdy);
        if (dist > 1) {
          dx = tdx / dist;
          dy = tdy / dist;
          if (Math.abs(tdx) > Math.abs(tdy)) {
            directionRef.current = tdx > 0 ? 2 : 1;
          } else {
            directionRef.current = tdy > 0 ? 0 : 3;
          }
        } else {
          targetRef.current = null;
        }
      }

      const moving = dx !== 0 || dy !== 0;
      isMovingRef.current = moving;

      if (moving) {
        const len = Math.sqrt(dx * dx + dy * dy);
        playerRef.current.x += (dx / len) * SPEED;
        playerRef.current.y += (dy / len) * SPEED;
        playerRef.current.x = Math.max(2, Math.min(98, playerRef.current.x));
        playerRef.current.y = Math.max(2, Math.min(98, playerRef.current.y));
      }

      // Animation frame
      animTimerRef.current++;
      if (animTimerRef.current > 8) {
        animTimerRef.current = 0;
        if (moving) {
          frameRef.current = (frameRef.current + 1) % 4;
        } else {
          frameRef.current = 0;
        }
      }

      // Check proximity to stations
      let nearestStation: number | null = null;
      STATION_POSITIONS.forEach((pos, i) => {
        const dist = Math.sqrt(
          (playerRef.current.x - pos.x) ** 2 + (playerRef.current.y - pos.y) ** 2
        );
        if (dist < INTERACT_DIST && i === currentPhase) {
          nearestStation = i;
          // Auto-interact when clicking to move to station
          if (targetRef.current) {
            const targetDist = Math.sqrt(
              (targetRef.current.x - pos.x) ** 2 + (targetRef.current.y - pos.y) ** 2
            );
            if (targetDist < 6) {
              targetRef.current = null;
              onStationInteract(PHASES[i]);
            }
          }
        }
      });
      setNearStation(nearestStation);

      // === RENDER ===
      ctx.clearRect(0, 0, cw, ch);

      // Draw map background
      if (mapImgRef.current) {
        ctx.drawImage(mapImgRef.current, 0, 0, cw, ch);
      }

      // Draw stations
      const time = Date.now() / 1000;
      STATION_POSITIONS.forEach((pos, i) => {
        const phase = PHASES[i];
        const px = (pos.x / 100) * cw;
        const py = (pos.y / 100) * ch;
        const isCompleted = completedPhases.includes(i);
        const isCurrent = i === currentPhase;
        const isLocked = i > currentPhase;
        const radius = cw * 0.028;

        ctx.save();

        if (isCurrent) {
          // Pulsing glow for current station
          const pulse = Math.sin(time * 3) * 0.3 + 0.7;
          ctx.shadowColor = phase.color;
          ctx.shadowBlur = 20 * pulse;
          ctx.beginPath();
          ctx.arc(px, py, radius + 4, 0, Math.PI * 2);
          ctx.fillStyle = phase.color + '40';
          ctx.fill();
        }

        // Station circle
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        if (isCompleted) {
          ctx.fillStyle = '#4CAF50';
        } else if (isCurrent) {
          ctx.fillStyle = phase.color;
        } else {
          ctx.fillStyle = '#666666';
        }
        ctx.fill();
        ctx.strokeStyle = isCompleted ? '#2E7D32' : isCurrent ? '#fff' : '#444';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Station number/icon
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${radius * 0.9}px Fredoka`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (isCompleted) {
          ctx.fillText('✓', px, py);
        } else if (isLocked) {
          ctx.fillText('🔒', px, py);
        } else {
          ctx.fillText(String(i + 1), px, py);
        }

        // Station label
        if (isCurrent || isCompleted) {
          ctx.font = `600 ${Math.max(10, cw * 0.012)}px Nunito`;
          ctx.fillStyle = '#fff';
          ctx.strokeStyle = '#000';
          ctx.lineWidth = 3;
          ctx.strokeText(phase.title, px, py - radius - 8);
          ctx.fillText(phase.title, px, py - radius - 8);
        }

        ctx.restore();
      });

      // Draw player character
      if (charImgRef.current) {
        const px = (playerRef.current.x / 100) * cw;
        const py = (playerRef.current.y / 100) * ch;
        const charSize = cw * 0.055;

        // Shadow under player
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(px, py + charSize * 0.4, charSize * 0.3, charSize * 0.1, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fill();
        ctx.restore();

        // Draw sprite from spritesheet
        const spriteW = charImgRef.current.width / 4;
        const spriteH = charImgRef.current.height / 4;
        const sx = frameRef.current * spriteW;
        const sy = directionRef.current * spriteH;

        ctx.drawImage(
          charImgRef.current,
          sx, sy, spriteW, spriteH,
          px - charSize / 2, py - charSize / 2, charSize, charSize
        );

        // Player name tag
        ctx.save();
        ctx.font = `700 ${Math.max(9, cw * 0.011)}px Nunito`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#1a1a2e';
        ctx.lineWidth = 3;
        ctx.strokeText('Explorador', px, py - charSize / 2 - 5);
        ctx.fillText('Explorador', px, py - charSize / 2 - 5);
        ctx.restore();
      }

      // Interaction prompt
      if (nearestStation !== null) {
        const pos = STATION_POSITIONS[nearestStation];
        const px = (pos.x / 100) * cw;
        const py = (pos.y / 100) * ch;
        const boxW = cw * 0.18;
        const boxH = ch * 0.05;

        ctx.save();
        ctx.fillStyle = 'rgba(0,0,0,0.8)';
        ctx.beginPath();
        ctx.roundRect(px - boxW / 2, py + cw * 0.035, boxW, boxH, 6);
        ctx.fill();
        ctx.fillStyle = '#FFD700';
        ctx.font = `700 ${Math.max(10, cw * 0.013)}px Nunito`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Pressione E ou Clique', px, py + cw * 0.035 + boxH / 2);
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(gameLoop);
    };

    rafRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [imagesLoaded, gameStarted, completedPhases, currentPhase, onStationInteract]);

  // Resize canvas
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1a3a1a]">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-pointer"
        style={{ imageRendering: 'auto' }}
      />

      {/* Loading overlay */}
      {!imagesLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#1a1a2e]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white font-[Nunito] text-lg">Carregando mapa...</p>
          </div>
        </div>
      )}

      {/* Initial hint */}
      {showHint && gameStarted && imagesLoaded && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-6 py-3 rounded-xl font-[Nunito] text-sm animate-bounce">
          Use <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">WASD</kbd> ou <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">Setas</kbd> para mover | <kbd className="bg-white/20 px-2 py-0.5 rounded mx-1">Clique</kbd> no mapa para andar
        </div>
      )}
    </div>
  );
}
