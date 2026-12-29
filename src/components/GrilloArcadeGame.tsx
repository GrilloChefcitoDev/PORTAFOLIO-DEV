import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Gamepad2,
  HelpCircle,
  Pause,
  Play,
  RefreshCw,
  Shield,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';

type PulsePhase = 'lime' | 'calm';
type GamePhase = 'idle' | 'playing' | 'paused' | 'victory' | 'gameover';

interface Obstacle {
  x: number;
  w: number;
  h: number;
  kind: 'block' | 'gate';
  pulse?: PulsePhase;
  passed?: boolean;
  hitUsed?: boolean;
}

interface Token {
  x: number;
  y: number;
  label: string;
  collected?: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

interface FloatingNote {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

const LABELS = ['▶', '3D', 'UI', 'JS', 'ART', 'SFX'];
const BEST_KEY = 'grillos-pulse-best-v2';
const GOAL_SCORE = 1000;

export function GrilloArcadeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<GamePhase>('idle');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [shields, setShields] = useState(2);
  const [stage, setStage] = useState(1);
  const [endless, setEndless] = useState(false);
  const [pulse, setPulse] = useState<PulsePhase>('lime');
  const [showHelp, setShowHelp] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(false); // Nunca audio automático
  const [reducedMotion, setReducedMotion] = useState(false);
  const [best, setBest] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    return Number(window.localStorage.getItem(BEST_KEY) || 0) || 0;
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const stateRef = useRef({
    phase: 'idle' as GamePhase,
    pulse: 'lime' as PulsePhase,
    sfx: false,
    endless: false,
    score: 0,
    combo: 1,
    shields: 2,
    invuln: 0,
    shake: 0,
    speed: 255,
    t: 0,
    playerY: 224,
    playerVy: 0,
    jumpsLeft: 2,
    coyote: 0,
    jumpBuffer: 0,
    squash: 1,
    obstacles: [] as Obstacle[],
    tokens: [] as Token[],
    sparks: [] as Spark[],
    notes: [] as FloatingNote[],
    spawnTimer: 1.15,
    tokenTimer: 0.65,
    groundY: 224,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    stateRef.current.sfx = sfxEnabled;
  }, [sfxEnabled]);

  const playTone = useCallback((freq: number, dur = 0.08, type: OscillatorType = 'triangle') => {
    if (!stateRef.current.sfx) return;
    try {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') void ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.055, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      // Ignorar errores de contexto de audio
    }
  }, []);

  const burst = useCallback((x: number, y: number, color: string, count = 10) => {
    const arr = stateRef.current.sparks;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 65 + Math.random() * 145;
      arr.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        life: 0.45 + Math.random() * 0.25,
        color,
      });
    }
  }, []);

  const addNote = useCallback((x: number, y: number, text: string, color: string) => {
    stateRef.current.notes.push({ x, y, text, color, life: 0.95 });
  }, []);

  const commitBest = useCallback((val: number) => {
    setBest((prev) => {
      const next = Math.max(prev, val);
      window.localStorage.setItem(BEST_KEY, String(next));
      return next;
    });
  }, []);

  const startNewRun = useCallback(() => {
    const s = stateRef.current;
    s.phase = 'playing';
    s.pulse = 'lime';
    s.endless = false;
    s.score = 0;
    s.combo = 1;
    s.shields = 2;
    s.invuln = 0;
    s.shake = 0;
    s.speed = reducedMotion ? 205 : 255;
    s.playerY = s.groundY;
    s.playerVy = 0;
    s.jumpsLeft = 2;
    s.coyote = 0.09;
    s.jumpBuffer = 0;
    s.squash = 1;
    s.obstacles = [];
    s.tokens = [];
    s.sparks = [];
    s.notes = [];
    s.spawnTimer = 1.15;
    s.tokenTimer = 0.55;
    setPulse('lime');
    setScore(0);
    setCombo(1);
    setShields(2);
    setStage(1);
    setEndless(false);
    setGameState('playing');
    addNote(120, 150, '¡FASE 1 · BOCETO!', '#98E61E');
    playTone(520, 0.08, 'triangle');
  }, [addNote, playTone, reducedMotion]);

  const continueEndless = useCallback(() => {
    const s = stateRef.current;
    s.endless = true;
    s.phase = 'playing';
    s.shields = Math.max(s.shields, 2);
    s.invuln = 0.8;
    setEndless(true);
    setShields(s.shields);
    setGameState('playing');
    addNote(140, 145, 'MODO INFINITO ACTIVO', '#38BDF8');
    playTone(660, 0.09, 'triangle');
  }, [addNote, playTone]);

  const executeJump = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === 'idle' || s.phase === 'gameover') {
      startNewRun();
      return;
    }
    if (s.phase === 'victory') {
      continueEndless();
      return;
    }
    if (s.phase !== 'playing') return;

    const canGroundJump = s.jumpsLeft === 2 || s.coyote > 0;
    if (canGroundJump) {
      s.playerVy = -530;
      s.jumpsLeft = 1;
      s.coyote = 0;
      s.jumpBuffer = 0;
      s.squash = 1.24;
      burst(96, s.playerY, s.pulse === 'lime' ? '#98E61E' : '#38BDF8', 6);
      playTone(430, 0.07, 'sine');
    } else if (s.jumpsLeft === 1) {
      s.playerVy = -470;
      s.jumpsLeft = 0;
      s.jumpBuffer = 0;
      s.squash = 1.22;
      burst(96, s.playerY - 12, '#FACC15', 8);
      playTone(640, 0.07, 'sine');
    } else {
      // Jump buffer: si el jugador pulsa un instante antes de tocar suelo, salta al aterrizar
      s.jumpBuffer = 0.12;
    }
  }, [burst, continueEndless, playTone, startNewRun]);

  const togglePulse = useCallback(() => {
    const s = stateRef.current;
    if (s.phase !== 'playing') return;
    const next: PulsePhase = s.pulse === 'lime' ? 'calm' : 'lime';
    s.pulse = next;
    setPulse(next);
    burst(96, s.playerY - 18, next === 'lime' ? '#98E61E' : '#38BDF8', 9);
    playTone(next === 'lime' ? 680 : 350, 0.08, 'triangle');
  }, [burst, playTone]);

  const togglePause = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === 'playing') {
      s.phase = 'paused';
      setGameState('paused');
    } else if (s.phase === 'paused') {
      s.phase = 'playing';
      setGameState('playing');
    }
  }, []);

  // Controles de teclado solo cuando el juego está activo (no secuestra scroll ni formularios)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      const ph = stateRef.current.phase;
      if (ph !== 'playing' && ph !== 'paused') return;

      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        executeJump();
      } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyE' || e.code === 'ArrowDown') {
        e.preventDefault();
        togglePulse();
      } else if (e.code === 'Escape' || e.code === 'KeyP') {
        e.preventDefault();
        togglePause();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        startNewRun();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [executeJump, startNewRun, togglePause, togglePulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 780;
    const H = 286;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    let last = performance.now();

    const drawCricket = (x: number, feetY: number, phaseColor: string, squash: number, t: number, blink: boolean) => {
      if (blink && Math.floor(t * 18) % 2 === 0) return;
      ctx.save();
      ctx.translate(x, feetY);
      ctx.scale(2 - squash, squash);

      // Sombra de piso
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 16, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Aura sutil de fase para lectura instantánea del color activo
      ctx.strokeStyle = phaseColor;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -19, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Antenas dinámicas
      const wave = reducedMotion ? 0 : Math.sin(t * 14) * 3;
      ctx.strokeStyle = phaseColor;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(4, -34);
      ctx.quadraticCurveTo(16, -48 + wave, 26, -44);
      ctx.moveTo(8, -32);
      ctx.quadraticCurveTo(20, -42 - wave, 29, -34);
      ctx.stroke();

      // Diadema de audífonos
      ctx.strokeStyle = '#2B322C';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-2, -24, 15, Math.PI * 1.05, Math.PI * 1.9);
      ctx.stroke();

      // Cabeza / torso geométrico
      ctx.fillStyle = phaseColor;
      ctx.strokeStyle = '#090C09';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-14, -34, 28, 28, 8);
      ctx.fill();
      ctx.stroke();

      // Ojo expresivo
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(2, -26);
      ctx.lineTo(12, -23);
      ctx.lineTo(10, -14);
      ctx.lineTo(1, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Auricular con triángulo Play
      ctx.fillStyle = '#121712';
      ctx.beginPath();
      ctx.roundRect(-17, -28, 12, 17, 4);
      ctx.fill();
      ctx.strokeStyle = phaseColor;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = phaseColor;
      ctx.beginPath();
      ctx.moveTo(-13, -23);
      ctx.lineTo(-8, -19.5);
      ctx.lineTo(-13, -16);
      ctx.closePath();
      ctx.fill();

      // Piernas animadas
      const stride = reducedMotion ? 0 : Math.sin(t * 20) * 6;
      ctx.strokeStyle = phaseColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-4, -6);
      ctx.lineTo(-6 + stride, 0);
      ctx.moveTo(5, -6);
      ctx.lineTo(7 - stride, 0);
      ctx.stroke();

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const s = stateRef.current;
      s.t += dt;

      const phaseColor = s.pulse === 'lime' ? '#98E61E' : '#38BDF8';

      if (s.phase === 'playing') {
        const curStage = s.score >= 700 ? 3 : s.score >= 300 ? 2 : 1;
        setStage((prev) => {
          if (curStage > prev) {
            addNote(150, 130, curStage === 2 ? '¡FASE 2 · PROTOTIPO!' : '¡FASE 3 · LANZAMIENTO!', '#FACC15');
            playTone(740, 0.12, 'triangle');
          }
          return curStage;
        });

        const maxSpd = reducedMotion ? 305 : 445;
        const targetSpd = Math.min(maxSpd, (reducedMotion ? 205 : 255) + curStage * 34 + s.score * 0.055);
        s.speed += (targetSpd - s.speed) * Math.min(1, dt * 2.5);
        s.score += dt * 15 * (1 + (s.combo - 1) * 0.35);

        if (s.invuln > 0) s.invuln = Math.max(0, s.invuln - dt);
        if (s.shake > 0) s.shake = Math.max(0, s.shake - dt * 24);
        if (s.jumpBuffer > 0) s.jumpBuffer = Math.max(0, s.jumpBuffer - dt);

        // Física vertical + Coyote Time + Jump Buffer
        const onGroundBefore = s.playerY >= s.groundY - 0.5;
        s.playerVy += 1500 * dt;
        s.playerY += s.playerVy * dt;
        if (s.playerY >= s.groundY) {
          if (!onGroundBefore) s.squash = 0.84;
          s.playerY = s.groundY;
          s.playerVy = 0;
          s.jumpsLeft = 2;
          s.coyote = 0.09;
          if (s.jumpBuffer > 0) {
            s.playerVy = -530;
            s.jumpsLeft = 1;
            s.coyote = 0;
            s.jumpBuffer = 0;
            s.squash = 1.24;
            playTone(430, 0.07, 'sine');
          }
        } else {
          s.coyote = Math.max(0, s.coyote - dt);
        }
        s.squash += (1 - s.squash) * Math.min(1, dt * 14);

        // Generación equilibrada de bloques y portales de energía
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const isGate = Math.random() < (curStage === 1 ? 0.44 : 0.48);
          if (isGate) {
            s.obstacles.push({
              x: W + 34,
              w: 22,
              h: 102,
              kind: 'gate',
              pulse: Math.random() < 0.5 ? 'lime' : 'calm',
            });
          } else {
            const h = 28 + Math.floor(Math.random() * (curStage === 1 ? 16 : 24));
            s.obstacles.push({ x: W + 34, w: 28, h, kind: 'block' });
          }
          const baseGap = curStage === 1 ? 1.55 : curStage === 2 ? 1.32 : 1.12;
          s.spawnTimer = baseGap + Math.random() * 0.42;
        }

        // Fichas coleccionables
        s.tokenTimer -= dt;
        if (s.tokenTimer <= 0) {
          s.tokens.push({
            x: W + 24,
            y: s.groundY - 46 - Math.random() * 76,
            label: LABELS[Math.floor(Math.random() * LABELS.length)],
          });
          s.tokenTimer = 1.05 + Math.random() * 0.85;
        }

        const px = 96;
        const pLeft = px - 12;
        const pRight = px + 12;
        const pTop = s.playerY - 32;
        const pBottom = s.playerY - 2;

        // Colisiones con hitbox justa y sistema de 2 escudos
        for (const ob of s.obstacles) {
          ob.x -= s.speed * dt;
          const oLeft = ob.x;
          const oRight = ob.x + ob.w;
          const oTop = s.groundY - ob.h;
          const oBottom = s.groundY;

          const hit = pRight > oLeft + 4 && pLeft < oRight - 4 && pBottom > oTop + 4 && pTop < oBottom;
          if (hit) {
            if (ob.kind === 'gate' && ob.pulse === s.pulse) {
              if (!ob.passed) {
                ob.passed = true;
                const pts = 50 * s.combo;
                s.score += pts;
                s.combo = Math.min(5, s.combo + 1);
                setCombo(s.combo);
                burst(px + 12, s.playerY - 22, phaseColor, 14);
                addNote(px + 14, s.playerY - 48, `+${pts} PULSO ×${s.combo}`, phaseColor);
                playTone(780, 0.1, 'triangle');
              }
            } else if (!ob.hitUsed && s.invuln <= 0) {
              ob.hitUsed = true;
              s.shields -= 1;
              s.combo = 1;
              setShields(s.shields);
              setCombo(1);
              if (!reducedMotion) s.shake = 7;

              const tip =
                ob.kind === 'gate'
                  ? `Usa pulso ${ob.pulse === 'lime' ? 'Lima (L)' : 'Calma (C)'}`
                  : '¡Salta los bloques!';
              addNote(px + 10, s.playerY - 52, tip, '#FB923C');
              burst(px, s.playerY - 18, '#FB923C', 14);

              if (s.shields <= 0) {
                s.phase = 'gameover';
                setGameState('gameover');
                playTone(170, 0.22, 'sawtooth');
                const finalScore = Math.floor(s.score);
                setScore(finalScore);
                commitBest(finalScore);
                break;
              } else {
                s.invuln = 1.15;
                playTone(230, 0.14, 'sawtooth');
              }
            }
          }
        }
        s.obstacles = s.obstacles.filter((ob) => ob.x + ob.w > -40);

        for (const tk of s.tokens) {
          tk.x -= s.speed * dt;
          if (!tk.collected && Math.hypot(tk.x - px, tk.y - (s.playerY - 20)) < 28) {
            tk.collected = true;
            const pts = 30 * s.combo;
            s.score += pts;
            burst(tk.x, tk.y, '#FACC15', 8);
            addNote(tk.x, tk.y - 16, `+${pts} ${tk.label}`, '#FACC15');
            playTone(880, 0.06, 'sine');
          }
        }
        s.tokens = s.tokens.filter((tk) => !tk.collected && tk.x > -30);

        // Verificar meta de victoria (1000 pts) si aún no está en modo infinito
        if (!s.endless && s.score >= GOAL_SCORE) {
          const finalScore = Math.floor(s.score);
          s.phase = 'victory';
          setScore(finalScore);
          commitBest(finalScore);
          setGameState('victory');
          burst(W / 2, 120, '#98E61E', 24);
          burst(W / 2 - 80, 140, '#38BDF8', 18);
          burst(W / 2 + 80, 140, '#FACC15', 18);
          playTone(880, 0.16, 'triangle');
        } else {
          setScore(Math.floor(s.score));
        }
      }

      // Actualizar partículas y textos flotantes incluso al celebrar victoria
      for (const sp of s.sparks) {
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += 420 * dt;
        sp.life -= dt;
      }
      s.sparks = s.sparks.filter((sp) => sp.life > 0);

      for (const nt of s.notes) {
        nt.y -= 28 * dt;
        nt.life -= dt;
      }
      s.notes = s.notes.filter((nt) => nt.life > 0);

      // --- RENDER ---
      ctx.save();
      if (s.shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * s.shake, (Math.random() - 0.5) * s.shake);
      }

      ctx.fillStyle = '#090C09';
      ctx.fillRect(0, 0, W, H);

      // Ecualizador reactivo de estudio
      const barCount = 34;
      const barW = W / barCount;
      for (let i = 0; i < barCount; i++) {
        const amp = reducedMotion
          ? 24 + (i % 5) * 9
          : 22 + Math.abs(Math.sin(s.t * 2.3 + i * 0.44)) * 44 + (s.phase === 'playing' ? s.combo * 5 : 0);
        ctx.fillStyle = s.pulse === 'lime' ? 'rgba(152, 230, 30, 0.08)' : 'rgba(56, 189, 248, 0.09)';
        ctx.fillRect(i * barW + 3, s.groundY - amp, barW - 6, amp);
      }

      // Barra sutil de progreso de meta (0 → 1000 pts)
      const pct = Math.min(1, s.score / GOAL_SCORE);
      ctx.fillStyle = 'rgba(244, 247, 242, 0.08)';
      ctx.fillRect(24, 16, W - 48, 5);
      ctx.fillStyle = phaseColor;
      ctx.fillRect(24, 16, (W - 48) * pct, 5);
      ctx.fillStyle = '#889486';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(s.endless ? 'MODO INFINITO' : `META SEÑAL: ${Math.floor(pct * 100)}% (${GOAL_SCORE} PTS)`, 24, 34);
      ctx.textAlign = 'right';
      ctx.fillText(`PULSO ACTIVO: ${s.pulse === 'lime' ? 'LIMA (L)' : 'CALMA (C)'}`, W - 24, 34);

      // Pista de suelo
      ctx.strokeStyle = phaseColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, s.groundY + 1);
      ctx.lineTo(W, s.groundY + 1);
      ctx.stroke();

      const offset = (s.t * (s.phase === 'playing' ? s.speed : 48)) % 44;
      ctx.strokeStyle = 'rgba(244, 247, 242, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = -offset; gx < W; gx += 44) {
        ctx.beginPath();
        ctx.moveTo(gx, s.groundY + 2);
        ctx.lineTo(gx - 18, H);
        ctx.stroke();
      }

      // Fichas doradas
      for (const tk of s.tokens) {
        ctx.save();
        ctx.fillStyle = 'rgba(250, 204, 21, 0.17)';
        ctx.strokeStyle = '#FACC15';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(tk.x, tk.y, 13.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FEF08A';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(tk.label, tk.x, tk.y + 0.5);
        ctx.restore();
      }

      // Obstáculos (bloques blancos para saltar / portales L o C para cruzar con pulso igual)
      for (const ob of s.obstacles) {
        if (ob.kind === 'gate') {
          const gColor = ob.pulse === 'lime' ? '#98E61E' : '#38BDF8';
          ctx.fillStyle = ob.passed
            ? 'rgba(255,255,255,0.06)'
            : ob.pulse === 'lime'
              ? 'rgba(152,230,30,0.22)'
              : 'rgba(56,189,248,0.24)';
          ctx.strokeStyle = gColor;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(ob.x, s.groundY - ob.h, ob.w, ob.h, 6);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = gColor;
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(ob.pulse === 'lime' ? 'L' : 'C', ob.x + ob.w / 2, s.groundY - ob.h - 8);
        } else {
          ctx.fillStyle = '#1C221C';
          ctx.strokeStyle = '#F4F7F2';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(ob.x, s.groundY - ob.h, ob.w, ob.h, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#F4F7F2';
          ctx.font = '700 8px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('▲', ob.x + ob.w / 2, s.groundY - ob.h + 13);
        }
      }

      // Mascota Grillo
      const drawY = s.phase === 'idle' ? s.groundY - Math.abs(Math.sin(s.t * 3.2)) * 12 : s.playerY;
      drawCricket(96, drawY, phaseColor, s.squash, s.t, s.invuln > 0);

      // Partículas
      for (const sp of s.sparks) {
        ctx.globalAlpha = Math.max(0, sp.life * 2);
        ctx.fillStyle = sp.color;
        ctx.fillRect(sp.x - 2, sp.y - 2, 4.5, 4.5);
      }
      ctx.globalAlpha = 1;

      // Textos flotantes de feedback
      for (const nt of s.notes) {
        ctx.globalAlpha = Math.min(1, nt.life * 1.4);
        ctx.fillStyle = nt.color;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(nt.text, nt.x, nt.y);
      }
      ctx.globalAlpha = 1;

      // Overlays de estado claros (Inicio / Pausa / Victoria / Derrota)
      if (s.phase === 'idle') {
        ctx.fillStyle = 'rgba(9, 12, 9, 0.72)';
        ctx.fillRect(160, 62, 460, 124);
        ctx.strokeStyle = 'rgba(152, 230, 30, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(160, 62, 460, 124);
        ctx.fillStyle = '#F4F7F2';
        ctx.font = '700 17px "Space Grotesk", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GRILLO PULSE — SEÑAL DE ESTUDIO', W / 2, 94);
        ctx.fillStyle = '#D1D9CF';
        ctx.font = '500 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('1. Salta los bloques blancos (permite doble salto ×2)', W / 2, 120);
        ctx.fillText('2. Cruza portales L (Lima) o C (Calma) con el mismo color de pulso', W / 2, 140);
        ctx.fillStyle = '#98E61E';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('META: 1000 PTS · 2 ESCUDOS · PULSA «JUGAR» PARA INICIAR', W / 2, 168);
      } else if (s.phase === 'paused') {
        ctx.fillStyle = 'rgba(9, 12, 9, 0.76)';
        ctx.fillRect(245, 84, 290, 90);
        ctx.strokeStyle = 'rgba(244, 247, 242, 0.35)';
        ctx.strokeRect(245, 84, 290, 90);
        ctx.fillStyle = '#F4F7F2';
        ctx.font = '700 18px "Space Grotesk", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PAUSA', W / 2, 122);
        ctx.fillStyle = '#BCC6BA';
        ctx.font = '500 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Pulsa «Seguir» o la tecla P para continuar', W / 2, 148);
      } else if (s.phase === 'victory') {
        ctx.fillStyle = 'rgba(9, 12, 9, 0.84)';
        ctx.fillRect(175, 64, 430, 124);
        ctx.strokeStyle = '#98E61E';
        ctx.lineWidth = 2;
        ctx.strokeRect(175, 64, 430, 124);
        ctx.fillStyle = '#98E61E';
        ctx.font = '700 20px "Space Grotesk", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('¡VICTORIA! SEÑAL TRANSMITIDA', W / 2, 100);
        ctx.fillStyle = '#F4F7F2';
        ctx.font = '600 13px "JetBrains Mono", monospace';
        ctx.fillText(`PUNTOS: ${Math.floor(s.score)} · RÉCORD: ${Math.max(best, Math.floor(s.score))}`, W / 2, 128);
        ctx.fillStyle = '#BCC6BA';
        ctx.font = '500 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Puedes continuar en Modo Infinito o iniciar una nueva partida', W / 2, 158);
      } else if (s.phase === 'gameover') {
        ctx.fillStyle = 'rgba(9, 12, 9, 0.84)';
        ctx.fillRect(195, 68, 390, 114);
        ctx.strokeStyle = '#FB923C';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(195, 68, 390, 114);
        ctx.fillStyle = '#F4F7F2';
        ctx.font = '700 19px "Space Grotesk", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ESCUDO AGOTADO — FIN DE PARTIDA', W / 2, 102);
        ctx.fillStyle = '#98E61E';
        ctx.font = '600 13px "JetBrains Mono", monospace';
        ctx.fillText(`PUNTOS: ${Math.floor(s.score)} · RÉCORD: ${Math.max(best, Math.floor(s.score))}`, W / 2, 130);
        ctx.fillStyle = '#BCC6BA';
        ctx.font = '500 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Pulsa «Reintentar» o toca el lienzo para volver a jugar', W / 2, 158);
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [addNote, best, burst, commitBest, playTone, reducedMotion]);

  return (
    <section className="section" id="arcade" aria-labelledby="arcade-heading">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="kicker">04 / LABORATORIO INTERACTIVO · MINIJUEGO ORIGINAL (OPCIONAL)</p>
            <h2 id="arcade-heading" className="section-title">
              Grillo Pulse — Mecánica interactiva en Canvas 2D
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
            <span className="arcade-stat">
              FASE <strong>{endless ? '∞' : `${stage}/3`}</strong>
            </span>
            <span className="arcade-stat" aria-label={`Escudos restantes: ${shields}`}>
              <Shield size={13} aria-hidden="true" />
              <strong>{shields}/2</strong>
            </span>
            <span className="arcade-stat">
              PUNTOS <strong>{score}</strong>
            </span>
            <span className="arcade-stat">
              COMBO <strong>×{combo}</strong>
            </span>
            <span className="arcade-stat">
              <Trophy size={13} aria-hidden="true" />
              <strong>{best}</strong>
            </span>
          </div>
        </div>

        <div className="arcade-shell reveal">
          {/* Guía visual clara y fiel a los controles reales */}
          {showHelp && (
            <div className="arcade-guide" aria-label="Cómo jugar Grillo Pulse">
              <div className="guide-item">
                <span className="guide-swatch swatch-block">▲</span>
                <div>
                  <strong>Bloques blancos → Saltar</strong>
                  <span>
                    <code>Espacio</code> / <code>↑</code> / <code>W</code> o botón <b>Saltar</b> (doble salto ×2).
                  </span>
                </div>
              </div>

              <div className="guide-item">
                <span className="guide-swatch swatch-portal">L / C</span>
                <div>
                  <strong>Portales de energía → Igualar color</strong>
                  <span>
                    <code>Shift</code> / <code>E</code> / <code>↓</code> o botón <b>Cambiar pulso</b>: cruza{' '}
                    <b>L</b> en Lima y <b>C</b> en Calma (+50 y Combo).
                  </span>
                </div>
              </div>

              <div className="guide-item">
                <span className="guide-swatch swatch-token">▶</span>
                <div>
                  <strong>Objetivo → 1000 pts (Victoria)</strong>
                  <span>
                    Recoge fichas doradas (+30), tienes <b>2 escudos</b>. En móvil/mouse: toca izquierda para saltar o
                    derecha para cambiar pulso.
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="arcade-stage">
            <canvas
              ref={canvasRef}
              className="arcade-canvas"
              role="img"
              aria-label="Minijuego interactivo Grillo Pulse en HTML5 Canvas 2D. Lado izquierdo salta, lado derecho cambia el pulso."
              onContextMenu={(e) => {
                e.preventDefault();
                togglePulse();
              }}
              onPointerDown={(e) => {
                if (stateRef.current.phase !== 'playing') {
                  executeJump();
                  return;
                }
                const rect = e.currentTarget.getBoundingClientRect();
                const isRightHalf = e.clientX - rect.left > rect.width * 0.62;
                if (isRightHalf) togglePulse();
                else executeJump();
              }}
            />
          </div>

          <div className="arcade-bar">
            <div className="arcade-controls-primary">
              {gameState === 'idle' || gameState === 'gameover' ? (
                <button type="button" className="btn btn-primary" onClick={startNewRun}>
                  <Gamepad2 size={16} aria-hidden="true" />
                  {gameState === 'gameover' ? 'Reintentar' : 'Jugar Minijuego'}
                </button>
              ) : gameState === 'victory' ? (
                <>
                  <button type="button" className="btn btn-primary" onClick={continueEndless}>
                    <Sparkles size={16} aria-hidden="true" />
                    Seguir en Modo Infinito
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={startNewRun}>
                    <RefreshCw size={15} aria-hidden="true" />
                    Jugar de nuevo
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      executeJump();
                    }}
                    onClick={(e) => {
                      if (e.detail === 0) executeJump();
                    }}
                  >
                    <Sparkles size={15} aria-hidden="true" />
                    Saltar (×2)
                  </button>
                  <button
                    type="button"
                    className={`btn ${pulse === 'lime' ? 'btn-pulse-lime' : 'btn-pulse-calm'}`}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      togglePulse();
                    }}
                    onClick={(e) => {
                      if (e.detail === 0) togglePulse();
                    }}
                  >
                    <Zap size={15} aria-hidden="true" />
                    Cambiar pulso: {pulse === 'lime' ? 'Lima (L)' : 'Calma (C)'}
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={togglePause}>
                    {gameState === 'paused' ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                    {gameState === 'paused' ? 'Seguir' : 'Pausa'}
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={startNewRun}
                    aria-label="Reiniciar minijuego"
                    title="Reiniciar (R)"
                  >
                    <RefreshCw size={15} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center' }}>
              <button
                type="button"
                className="icon-btn"
                aria-pressed={showHelp}
                onClick={() => setShowHelp((v) => !v)}
                aria-label={showHelp ? 'Ocultar instrucciones' : 'Mostrar instrucciones'}
              >
                <HelpCircle size={15} aria-hidden="true" />
                <span>Guía</span>
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-pressed={sfxEnabled}
                onClick={() => setSfxEnabled((v) => !v)}
                aria-label={sfxEnabled ? 'Silenciar efectos del minijuego' : 'Activar efectos del minijuego'}
                title="Efectos retro opcionales (apagados por defecto)"
              >
                {sfxEnabled ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
                <span>SFX</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
