import { Bike } from '../types';

interface BikeIllustrationProps {
  bike: Bike;
  colorHex?: string;
  secondaryHex?: string;
  variant?: 'studio' | 'blueprint' | 'dimensions';
  className?: string;
}

/**
 * Renders crisp, mechanically grounded local SVG silhouettes tailored to each
 * motorcycle category (Sport, Street, Adventure, Cruiser, Retro) with real-time
 * colorway paint and technical blueprint/dimension gallery views.
 */
export function BikeIllustration({
  bike,
  colorHex,
  secondaryHex,
  variant = 'studio',
  className = '',
}: BikeIllustrationProps) {
  const paint = colorHex || bike.colors[0]?.hex || '#C8281E';
  const accent = secondaryHex || bike.colors[0]?.secondaryHex || '#1F242D';
  const isSpoked = bike.specs.wheelType === 'Spoked';
  const idPrefix = `bike-${bike.id}-${variant}-${paint.replace('#', '')}`;

  const renderSpokes = (cx: number, cy: number, r: number, strokeColor: string) => {
    if (isSpoked) {
      const lines = [];
      for (let i = 0; i < 16; i++) {
        const angle = (i * Math.PI) / 8;
        lines.push(
          <line
            key={i}
            x1={cx + Math.cos(angle) * 10}
            y1={cy + Math.sin(angle) * 10}
            x2={cx + Math.cos(angle) * r}
            y2={cy + Math.sin(angle) * r}
            stroke={strokeColor}
            strokeWidth="1.2"
            opacity="0.7"
          />
        );
      }
      return lines;
    }
    const spokes = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      const offset = 0.08;
      spokes.push(
        <g key={i}>
          <line
            x1={cx + Math.cos(angle - offset) * 12}
            y1={cy + Math.sin(angle - offset) * 12}
            x2={cx + Math.cos(angle - 0.14) * r}
            y2={cy + Math.sin(angle - 0.14) * r}
            stroke={strokeColor}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <line
            x1={cx + Math.cos(angle + offset) * 12}
            y1={cy + Math.sin(angle + offset) * 12}
            x2={cx + Math.cos(angle + 0.14) * r}
            y2={cy + Math.sin(angle + 0.14) * r}
            stroke={strokeColor}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </g>
      );
    }
    return spokes;
  };

  // Distinct chassis coordinates by category
  const config = (() => {
    switch (bike.category) {
      case 'Sport':
        return {
          rearX: 162,
          rearY: 248,
          frontX: 438,
          frontY: 248,
          wheelR: 56,
          forkAngle: -22,
        };
      case 'Adventure':
        return {
          rearX: 158,
          rearY: 246,
          frontX: 452,
          frontY: 240,
          wheelR: 60,
          frontWheelR: 66,
          forkAngle: -20,
        };
      case 'Cruiser':
        return {
          rearX: 148,
          rearY: 254,
          frontX: 456,
          frontY: 250,
          wheelR: 54,
          frontWheelR: 58,
          forkAngle: -32,
        };
      case 'Retro':
        return {
          rearX: 164,
          rearY: 248,
          frontX: 434,
          frontY: 248,
          wheelR: 56,
          forkAngle: -23,
        };
      case 'Street':
      default:
        return {
          rearX: 160,
          rearY: 248,
          frontX: 436,
          frontY: 248,
          wheelR: 56,
          forkAngle: -21,
        };
    }
  })();

  const frontR = config.frontWheelR ?? config.wheelR;
  const rearR = config.wheelR;

  const isBlueprint = variant === 'blueprint';
  const isDimensions = variant === 'dimensions';

  const bodyFill = isBlueprint ? 'none' : `url(#${idPrefix}-paint)`;
  const bodyStroke = isBlueprint ? '#F04438' : '#181C23';
  const darkMetal = isBlueprint ? '#94A3B8' : '#1E232B';
  const lightMetal = isBlueprint ? '#CBD5E1' : '#8E98A6';
  const tyreFill = isBlueprint ? 'none' : '#16191F';
  const tyreStroke = isBlueprint ? '#94A3B8' : '#0E1014';

  const renderSilhouette = () => {
    switch (bike.category) {
      case 'Sport':
        return (
          <g>
            {/* Swingarm */}
            <path
              d={`M ${config.rearX} ${config.rearY} L 270 232 L 285 245 L ${config.rearX} ${config.rearY + 6} Z`}
              fill={isBlueprint ? 'none' : '#252B36'}
              stroke={bodyStroke}
              strokeWidth={isBlueprint ? 1.4 : 1.5}
            />
            {/* Upswept Exhaust */}
            <path
              d="M 270 264 L 222 256 L 146 218 L 154 205 L 236 242 L 274 252 Z"
              fill={isBlueprint ? 'none' : `url(#${idPrefix}-metal)`}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* Engine block */}
            <path
              d="M 262 214 L 348 214 L 358 262 L 268 264 Z"
              fill={darkMetal}
              stroke={isBlueprint ? '#94A3B8' : '#0F1218'}
              strokeWidth={1.4}
            />
            {/* Forks */}
            <line
              x1={386}
              y1={146}
              x2={config.frontX}
              y2={config.frontY}
              stroke={isBlueprint ? '#94A3B8' : '#C89D46'}
              strokeWidth={isBlueprint ? 2.5 : 10}
              strokeLinecap="round"
            />
            {/* Front Fender */}
            <path
              d={`M ${config.frontX - 42} ${config.frontY - 38} Q ${config.frontX - 10} ${config.frontY - 64} ${config.frontX + 28} ${config.frontY - 46} L ${config.frontX + 18} ${config.frontY - 38} Q ${config.frontX - 12} ${config.frontY - 52} ${config.frontX - 38} ${config.frontY - 30} Z`}
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* Frame spar */}
            <path
              d="M 244 198 L 382 162 L 392 178 L 264 218 Z"
              fill={isBlueprint ? 'none' : '#1E222A'}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Sharp Tail */}
            <path
              d="M 232 184 L 154 146 L 136 144 L 178 168 L 214 190 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Fuel Tank */}
            <path
              d="M 236 184 Q 290 128 358 148 L 384 166 L 344 198 L 256 196 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.5}
            />
            {/* Full Fairing */}
            <path
              d="M 268 196 L 348 188 L 378 162 L 434 152 L 456 172 L 418 206 L 394 252 L 336 266 L 264 260 L 296 226 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.5}
            />
            {/* Fairing Vent & Accent Stripe */}
            <path
              d="M 332 198 L 396 178 L 388 188 L 326 212 Z"
              fill={isBlueprint ? 'none' : accent}
              opacity={isBlueprint ? 0.5 : 0.9}
            />
            {/* Windscreen */}
            <path
              d="M 380 148 Q 408 118 446 150 L 424 156 Q 396 138 380 148 Z"
              fill={isBlueprint ? 'none' : 'rgba(180,200,220,0.35)'}
              stroke={isBlueprint ? '#CBD5E1' : '#334155'}
              strokeWidth={1.3}
            />
            {/* Seat */}
            <path
              d="M 206 186 Q 238 178 264 190 L 254 200 L 204 196 Z"
              fill={isBlueprint ? 'none' : '#14171D'}
              stroke={bodyStroke}
              strokeWidth={1.2}
            />
          </g>
        );

      case 'Adventure':
        return (
          <g>
            {/* Swingarm */}
            <path
              d={`M ${config.rearX} ${config.rearY} L 274 234 L 284 246 L ${config.rearX} ${config.rearY + 8} Z`}
              fill={isBlueprint ? 'none' : '#262B34'}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* High Exhaust */}
            <path
              d="M 278 258 L 240 248 L 138 190 L 146 176 L 248 232 L 286 246 Z"
              fill={isBlueprint ? 'none' : `url(#${idPrefix}-metal)`}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Pannier Rack */}
            <path
              d="M 128 164 L 210 164 L 204 196 L 132 196 Z"
              fill="none"
              stroke={lightMetal}
              strokeWidth={2.5}
            />
            {/* Bash plate */}
            <path
              d="M 282 268 L 368 268 L 382 246 L 352 248 L 336 258 L 286 256 Z"
              fill={isBlueprint ? 'none' : '#B8C0CA'}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Engine */}
            <path
              d="M 268 198 L 354 196 L 360 256 L 276 256 Z"
              fill={darkMetal}
              stroke={isBlueprint ? '#94A3B8' : '#11151B'}
              strokeWidth={1.4}
            />
            {/* Crash bars */}
            <path
              d="M 358 176 L 392 198 L 380 238 L 344 232"
              fill="none"
              stroke={lightMetal}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Long-travel Forks */}
            <line
              x1={392}
              y1={120}
              x2={config.frontX}
              y2={config.frontY}
              stroke={isBlueprint ? '#94A3B8' : '#A9B2BC'}
              strokeWidth={isBlueprint ? 2.5 : 10}
              strokeLinecap="round"
            />
            {/* High Beak Fender */}
            <path
              d="M 392 162 Q 438 158 478 172 L 456 178 Q 422 170 388 174 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Tall Adventure Tank */}
            <path
              d="M 258 178 Q 294 114 358 128 L 394 152 L 368 198 L 272 192 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.5}
            />
            {/* Side Shroud */}
            <path
              d="M 224 182 L 266 178 L 276 218 L 214 212 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Tall Windscreen & Rally Tower */}
            <path
              d="M 394 128 L 414 78 L 430 82 L 418 134 Z"
              fill={isBlueprint ? 'none' : 'rgba(195,212,226,0.38)'}
              stroke={isBlueprint ? '#CBD5E1' : '#334155'}
              strokeWidth={1.4}
            />
            {/* Round/Rally Headlamp */}
            <rect
              x="408"
              y="124"
              width="20"
              height="24"
              rx="4"
              fill={darkMetal}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* Handlebars + Handguards */}
            <path d="M 378 118 L 364 102 L 348 102" fill="none" stroke={darkMetal} strokeWidth={4} strokeLinecap="round" />
            <rect x="342" y="96" width="14" height="10" rx="2" fill={accent} />
            {/* Touring Seat */}
            <path
              d="M 184 166 Q 232 162 268 176 L 266 188 L 182 182 Z"
              fill={isBlueprint ? 'none' : '#16191F'}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
          </g>
        );

      case 'Cruiser':
        return (
          <g>
            {/* Long Low Swingarm */}
            <path
              d={`M ${config.rearX} ${config.rearY} L 268 242 L 274 256 L ${config.rearX} ${config.rearY + 6} Z`}
              fill={darkMetal}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Twin Shotgun Exhausts */}
            <path
              d="M 332 252 L 320 272 L 154 272 L 154 260 L 314 260 L 322 246 Z"
              fill={isBlueprint ? 'none' : `url(#${idPrefix}-metal)`}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            <path
              d="M 288 238 L 274 256 L 156 254 L 156 244 L 268 244 L 280 230 Z"
              fill={isBlueprint ? 'none' : `url(#${idPrefix}-metal)`}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* V-Twin Engine */}
            <g fill={darkMetal} stroke={isBlueprint ? '#94A3B8' : '#0F1218'} strokeWidth={1.4}>
              <path d="M 278 214 L 308 192 L 330 220 L 296 250 Z" />
              <path d="M 314 218 L 352 192 L 368 220 L 334 256 Z" />
              <ellipse cx="308" cy="248" rx="34" ry="18" />
            </g>
            {/* Raked Forks */}
            <line
              x1={388}
              y1={144}
              x2={config.frontX}
              y2={config.frontY}
              stroke={isBlueprint ? '#94A3B8' : '#252B36'}
              strokeWidth={isBlueprint ? 2.5 : 10}
              strokeLinecap="round"
            />
            {/* Long Rear Fender */}
            <path
              d={`M ${config.rearX - 58} ${config.rearY - 2} Q ${config.rearX} ${config.rearY - 72} ${config.rearX + 60} ${config.rearY - 12} L ${config.rearX + 44} ${config.rearY - 10} Q ${config.rearX} ${config.rearY - 56} ${config.rearX - 44} ${config.rearY + 2} Z`}
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.5}
            />
            {/* Teardrop Cruiser Tank */}
            <path
              d="M 256 202 Q 304 148 378 164 L 386 184 L 270 214 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.5}
            />
            {/* Low Solo Saddle */}
            <path
              d="M 186 204 Q 228 218 264 198 L 266 212 Q 224 230 182 214 Z"
              fill={isBlueprint ? 'none' : '#15181E'}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* Headlamp */}
            <ellipse cx="412" cy="158" rx="14" ry="18" fill={darkMetal} stroke={bodyStroke} strokeWidth={1.4} />
            {/* Swept Cruiser Bars */}
            <path
              d="M 384 142 L 352 126 L 320 130"
              fill="none"
              stroke={lightMetal}
              strokeWidth={4.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );

      case 'Retro':
        return (
          <g>
            {/* Twin Rear Shocks */}
            <line
              x1={config.rearX + 12}
              y1={config.rearY - 4}
              x2={212}
              y2={188}
              stroke={lightMetal}
              strokeWidth={5}
            />
            {/* Swingarm */}
            <line
              x1={config.rearX}
              y1={config.rearY}
              x2={276}
              y2={244}
              stroke={darkMetal}
              strokeWidth={8}
              strokeLinecap="round"
            />
            {/* Peashooter Exhaust */}
            <path
              d="M 332 238 L 326 262 L 154 258 L 152 246 L 318 248 L 322 230 Z"
              fill={isBlueprint ? 'none' : `url(#${idPrefix}-metal)`}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* Air-cooled Finned Engine */}
            <g fill={darkMetal} stroke={isBlueprint ? '#94A3B8' : '#0F1218'} strokeWidth={1.3}>
              <rect x="278" y="198" width="66" height="58" rx="12" />
              <line x1="286" y1="208" x2="336" y2="208" stroke={lightMetal} strokeWidth={1.8} />
              <line x1="286" y1="216" x2="336" y2="216" stroke={lightMetal} strokeWidth={1.8} />
              <line x1="286" y1="224" x2="336" y2="224" stroke={lightMetal} strokeWidth={1.8} />
              <line x1="286" y1="232" x2="336" y2="232" stroke={lightMetal} strokeWidth={1.8} />
            </g>
            {/* Side Panel */}
            <path d="M 222 192 L 266 192 L 268 228 L 228 226 Z" fill={bodyFill} stroke={bodyStroke} strokeWidth={1.4} />
            {/* Telescopic Forks */}
            <line
              x1={382}
              y1={146}
              x2={config.frontX}
              y2={config.frontY}
              stroke={isBlueprint ? '#94A3B8' : '#B4BCC6'}
              strokeWidth={isBlueprint ? 2.5 : 8}
              strokeLinecap="round"
            />
            {/* Classic Rounded Metal Fenders */}
            <path
              d={`M ${config.rearX - 48} ${config.rearY - 36} Q ${config.rearX} ${config.rearY - 68} ${config.rearX + 42} ${config.rearY - 40}`}
              fill="none"
              stroke={isBlueprint ? '#F04438' : '#4B5563'}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <path
              d={`M ${config.frontX - 38} ${config.frontY - 44} Q ${config.frontX} ${config.frontY - 68} ${config.frontX + 36} ${config.frontY - 42}`}
              fill="none"
              stroke={isBlueprint ? '#F04438' : '#4B5563'}
              strokeWidth={6}
              strokeLinecap="round"
            />
            {/* Sculpted Classic Tank */}
            <path
              d="M 256 178 Q 282 142 358 148 Q 378 152 374 176 L 352 192 L 262 192 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.5}
            />
            {/* Flat Ribbed Bench Seat */}
            <path
              d="M 164 174 L 262 174 L 262 190 L 166 188 Z"
              fill={isBlueprint ? 'none' : '#181B21'}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* Seat ribs */}
            {!isBlueprint &&
              [182, 198, 214, 230, 246].map((x) => (
                <line key={x} x1={x} y1={176} x2={x} y2={188} stroke="#2E333D" strokeWidth={1.5} />
              ))}
            {/* Round Headlamp */}
            <circle cx="408" cy="158" r="17" fill={darkMetal} stroke={bodyStroke} strokeWidth={1.5} />
            <circle cx="420" cy="158" r="7" fill={isBlueprint ? 'none' : '#E2E8F0'} opacity={0.85} />
            {/* Classic Handlebars */}
            <path
              d="M 374 140 L 362 126 L 344 128"
              fill="none"
              stroke={darkMetal}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
          </g>
        );

      case 'Street':
      default:
        return (
          <g>
            {/* Swingarm */}
            <path
              d={`M ${config.rearX} ${config.rearY} L 270 232 L 284 246 L ${config.rearX} ${config.rearY + 6} Z`}
              fill={darkMetal}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Stubby Sport Exhaust */}
            <path
              d="M 278 262 L 222 254 L 168 228 L 176 214 L 236 240 L 284 252 Z"
              fill={isBlueprint ? 'none' : `url(#${idPrefix}-metal)`}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Exposed Engine */}
            <path
              d="M 268 206 L 352 204 L 360 258 L 276 260 Z"
              fill={darkMetal}
              stroke={isBlueprint ? '#94A3B8' : '#0F1218'}
              strokeWidth={1.4}
            />
            {/* Steel Trellis Frame */}
            <path
              d="M 256 196 L 372 162 M 268 214 L 364 176 M 290 186 L 314 210 M 326 174 L 348 198"
              fill="none"
              stroke={accent}
              strokeWidth={3.4}
              strokeLinecap="round"
            />
            {/* USD Forks */}
            <line
              x1={386}
              y1={144}
              x2={config.frontX}
              y2={config.frontY}
              stroke={isBlueprint ? '#94A3B8' : '#334155'}
              strokeWidth={isBlueprint ? 2.5 : 10}
              strokeLinecap="round"
            />
            {/* Muscular Tank & Sharp Shrouds */}
            <path
              d="M 244 182 Q 296 126 356 146 L 402 184 L 370 212 L 330 192 L 260 194 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.5}
            />
            {/* Minimal Tail */}
            <path
              d="M 224 184 L 154 148 L 136 148 L 174 174 L 210 190 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            {/* Belly Pan */}
            <path
              d="M 278 262 L 356 266 L 374 250 L 340 250 L 288 252 Z"
              fill={bodyFill}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
            {/* Aggressive Streetfighter Headlight */}
            <path
              d="M 402 146 L 434 160 L 420 182 L 396 172 Z"
              fill={darkMetal}
              stroke={bodyStroke}
              strokeWidth={1.4}
            />
            <line x1="422" y1="158" x2="430" y2="170" stroke={isBlueprint ? '#F04438' : '#F8FAFC'} strokeWidth={2.5} />
            {/* Wide Bars */}
            <path d="M 380 138 L 368 122 L 350 120" fill="none" stroke={darkMetal} strokeWidth={4} strokeLinecap="round" />
            {/* Seat */}
            <path
              d="M 200 180 L 262 186 L 254 198 L 198 192 Z"
              fill={isBlueprint ? 'none' : '#15181F'}
              stroke={bodyStroke}
              strokeWidth={1.3}
            />
          </g>
        );
    }
  };

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${
        isBlueprint
          ? 'bg-[#0F131A] text-slate-200'
          : isDimensions
          ? 'bg-[#F4F5F7] dark:bg-[#14171E]'
          : 'bg-[#ECEEF1] dark:bg-[#161920]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 600 360"
        className="w-full h-full"
        role="img"
        aria-label={`${bike.brand} ${bike.name} in ${colorHex ? 'selected colorway' : bike.colors[0].name}`}
      >
        <defs>
          <linearGradient id={`${idPrefix}-paint`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={paint} stopOpacity="1" />
            <stop offset="55%" stopColor={paint} stopOpacity="0.92" />
            <stop offset="100%" stopColor="#111318" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-metal`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D1D5DB" />
            <stop offset="50%" stopColor="#8E96A4" />
            <stop offset="100%" stopColor="#4B5563" />
          </linearGradient>
          <radialGradient id={`${idPrefix}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Blueprint grid background */}
        {(isBlueprint || isDimensions) && (
          <g opacity={isBlueprint ? 0.14 : 0.35}>
            {Array.from({ length: 15 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 42}
                y1={0}
                x2={i * 42}
                y2={360}
                stroke={isBlueprint ? '#94A3B8' : '#CBD5E1'}
                strokeWidth="0.8"
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1={0}
                y1={i * 38}
                x2={600}
                y2={i * 38}
                stroke={isBlueprint ? '#94A3B8' : '#CBD5E1'}
                strokeWidth="0.8"
              />
            ))}
          </g>
        )}

        {/* Ground contact shadow */}
        {!isBlueprint && (
          <ellipse cx="300" cy="306" rx="205" ry="12" fill={`url(#${idPrefix}-shadow)`} />
        )}

        {/* Wheels */}
        <g>
          {/* Rear Wheel */}
          <circle cx={config.rearX} cy={config.rearY} r={rearR} fill="none" stroke={tyreStroke} strokeWidth={18} />
          <circle cx={config.rearX} cy={config.rearY} r={rearR - 9} fill={tyreFill} opacity={isBlueprint ? 0 : 0.08} />
          <circle cx={config.rearX} cy={config.rearY} r={rearR - 11} fill="none" stroke={lightMetal} strokeWidth={2.5} />
          {renderSpokes(config.rearX, config.rearY, rearR - 12, lightMetal)}
          {/* Rear brake disc */}
          <circle
            cx={config.rearX}
            cy={config.rearY}
            r={22}
            fill="none"
            stroke={lightMetal}
            strokeWidth={3}
            strokeDasharray="4 2"
          />
          <circle cx={config.rearX} cy={config.rearY} r={8} fill={darkMetal} />

          {/* Front Wheel */}
          <circle cx={config.frontX} cy={config.frontY} r={frontR} fill="none" stroke={tyreStroke} strokeWidth={16} />
          <circle cx={config.frontX} cy={config.frontY} r={frontR - 10} fill="none" stroke={lightMetal} strokeWidth={2.5} />
          {renderSpokes(config.frontX, config.frontY, frontR - 11, lightMetal)}
          {/* Front brake disc */}
          <circle
            cx={config.frontX}
            cy={config.frontY}
            r={27}
            fill="none"
            stroke={lightMetal}
            strokeWidth={3.5}
            strokeDasharray="5 2"
          />
          <circle cx={config.frontX} cy={config.frontY} r={9} fill={darkMetal} />
        </g>

        {/* Category-specific motorcycle chassis */}
        {renderSilhouette()}

        {/* Dimension / Blueprint callouts */}
        {isDimensions && (
          <g fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#4B5563">
            {/* Wheelbase measurement line */}
            <line x1={config.rearX} y1={326} x2={config.frontX} y2={326} stroke="#C8281E" strokeWidth="1.2" />
            <line x1={config.rearX} y1={318} x2={config.rearX} y2={334} stroke="#C8281E" strokeWidth="1.2" />
            <line x1={config.frontX} y1={318} x2={config.frontX} y2={334} stroke="#C8281E" strokeWidth="1.2" />
            <text x={(config.rearX + config.frontX) / 2} y={342} textAnchor="middle" fill="#C8281E" fontWeight="600">
              WHEELBASE {bike.specs.wheelbaseMm} mm
            </text>

            {/* Seat height callout */}
            <line x1="88" y1="184" x2="88" y2="306" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="80" y1="184" x2="178" y2="184" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" />
            <text x="78" y="248" textAnchor="end" fontWeight="600">
              {bike.specs.seatHeightMm} mm
            </text>
            <text x="78" y="261" textAnchor="end" fontSize="9">
              SEAT HT.
            </text>

            {/* Ground clearance callout */}
            <line x1="322" y1="268" x2="322" y2="306" stroke="#475569" strokeWidth="1" />
            <text x="330" y="294" fontSize="10" fontWeight="600">
              {bike.specs.groundClearanceMm} mm CLR
            </text>
          </g>
        )}

        {isBlueprint && (
          <g fontFamily="IBM Plex Mono, monospace" fontSize="10.5" fill="#CBD5E1">
            <text x="24" y="30" fill="#F04438" fontWeight="600">
              {bike.brand.toUpperCase()} {bike.name.toUpperCase()} · {bike.specs.engineCc} CC
            </text>
            <text x="24" y="48">
              {bike.specs.maxPower} · {bike.specs.maxTorque}
            </text>
            <text x="576" y="336" textAnchor="end" opacity="0.8">
              KERB {bike.specs.kerbWeightKg} KG · TANK {bike.specs.fuelCapacityL} L
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
