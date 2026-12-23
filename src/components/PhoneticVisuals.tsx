import React from 'react';
import { ArticulationKey, PhrasalVerbItem } from '../types/curriculum';

interface ArticulationSvgProps {
  type: ArticulationKey;
  side: 'left' | 'right';
}

const ARTICULATION_COPY: Record<
  ArticulationKey,
  {
    leftLabel: string;
    rightLabel: string;
    leftSub: string;
    rightSub: string;
    leftVoiced: boolean;
    rightVoiced: boolean;
  }
> = {
  L_R: {
    leftLabel: 'L (/l/)',
    rightLabel: 'R (/r/)',
    leftSub: '혀끝이 윗잇몸에 닿음',
    rightSub: '혀가 띄워진 채 뒤로 말림',
    leftVoiced: true,
    rightVoiced: true,
  },
  PB_FV: {
    leftLabel: 'P/B (/p, b/)',
    rightLabel: 'F/V (/f, v/)',
    leftSub: '두 입술이 닫혔다 터짐',
    rightSub: '윗니가 아랫입술을 살짝 깸',
    leftVoiced: false,
    rightVoiced: false,
  },
  S_SH: {
    leftLabel: 'S (/s/)',
    rightLabel: 'SH (/ʃ/)',
    leftSub: '혀끝이 앞니 뒤쪽, 입꼬리 폄',
    rightSub: '입술을 앞으로 살짝 내밈',
    leftVoiced: false,
    rightVoiced: false,
  },
  TH_SD: {
    leftLabel: 'TH (/θ, ð/)',
    rightLabel: 'S / D (/s, d/)',
    leftSub: '혀끝이 윗니와 아랫니 사이',
    rightSub: '혀끝이 치아 안쪽에 머뭄',
    leftVoiced: false,
    rightVoiced: false,
  },
  W_V: {
    leftLabel: 'W (/w/)',
    rightLabel: 'V (/v/)',
    leftSub: '입술을 둥글게 모았다 폄',
    rightSub: '윗니·아랫입술 마찰 + 진동',
    leftVoiced: true,
    rightVoiced: true,
  },
  S_Z: {
    leftLabel: 'S (/s/)',
    rightLabel: 'Z (/z/)',
    leftSub: '성대 진동 없음 (바람만)',
    rightSub: '성대 진동 있음 (울림)',
    leftVoiced: false,
    rightVoiced: true,
  },
  J_Z: {
    leftLabel: 'J (/dʒ/)',
    rightLabel: 'Z (/z/)',
    leftSub: '입술 둥글게 내민 파찰음',
    rightSub: '입꼬리 당긴 마찰음',
    leftVoiced: true,
    rightVoiced: true,
  },
};

export const ArticulationSvg: React.FC<ArticulationSvgProps> = ({ type, side }) => {
  const meta = ARTICULATION_COPY[type];
  const isLeft = side === 'left';
  const label = isLeft ? meta.leftLabel : meta.rightLabel;
  const sub = isLeft ? meta.leftSub : meta.rightSub;
  const accent = isLeft ? '#0B57D0' : '#0F766E';
  const softFill = isLeft ? '#DBEAFE' : '#CCFBF1';

  // Stylized clean side-profile oral cavity cross-section
  // x: 0 (lips left) -> 160 (throat right), y: 0 (palate top) -> 110 (jaw bottom)
  let tonguePath = 'M 118 82 Q 86 68 58 60 Q 44 58 38 56';
  let showLipRound = false;
  let showAirflow = false;
  let showVibration = false;
  let lipTouch = false;

  if (type === 'L_R') {
    if (isLeft) {
      // L: tongue tip touches alveolar ridge behind upper teeth
      tonguePath = 'M 122 86 Q 92 78 66 56 Q 52 38 46 31';
    } else {
      // R: tongue curls back without touching palate
      tonguePath = 'M 124 84 Q 98 66 78 46 Q 68 38 62 46';
      showLipRound = true;
    }
  } else if (type === 'PB_FV') {
    if (isLeft) {
      // P/B: both lips closed then burst
      tonguePath = 'M 122 84 Q 88 76 54 74';
      lipTouch = true;
      showAirflow = true;
    } else {
      // F/V: upper teeth touching lower lip
      tonguePath = 'M 122 84 Q 88 76 52 74';
      showAirflow = true;
      showVibration = true;
    }
  } else if (type === 'S_SH') {
    if (isLeft) {
      tonguePath = 'M 120 84 Q 86 64 56 42 Q 48 36 44 37';
      showAirflow = true;
    } else {
      tonguePath = 'M 122 84 Q 92 58 68 39 Q 58 35 55 40';
      showLipRound = true;
      showAirflow = true;
    }
  } else if (type === 'TH_SD') {
    if (isLeft) {
      // TH: tongue tip between teeth
      tonguePath = 'M 122 84 Q 88 68 54 52 Q 36 48 26 48';
      showAirflow = true;
    } else {
      tonguePath = 'M 122 84 Q 88 68 58 46 Q 48 39 46 38';
    }
  } else if (type === 'W_V') {
    if (isLeft) {
      tonguePath = 'M 122 82 Q 98 54 72 60 Q 56 66 48 70';
      showLipRound = true;
      showVibration = true;
    } else {
      tonguePath = 'M 122 84 Q 88 74 54 72';
      showAirflow = true;
      showVibration = true;
    }
  } else if (type === 'S_Z') {
    tonguePath = 'M 120 84 Q 86 64 56 42 Q 48 36 44 37';
    showAirflow = true;
    showVibration = !isLeft;
  } else if (type === 'J_Z') {
    if (isLeft) {
      tonguePath = 'M 122 84 Q 92 56 64 36 Q 52 30 48 35';
      showLipRound = true;
      showVibration = true;
    } else {
      tonguePath = 'M 120 84 Q 86 64 56 42 Q 48 36 44 37';
      showAirflow = true;
      showVibration = true;
    }
  }

  return (
    <div className="flex items-center gap-3 rounded-lg border border-[#E2E6EC] bg-[#F9FAFB] p-3">
      <svg
        viewBox="0 0 144 96"
        className="h-[72px] w-[108px] shrink-0"
        role="img"
        aria-label={`${label} 조음 단면도: ${sub}`}
      >
        {/* Soft background cavity */}
        <path
          d="M 24 22 Q 70 10 128 24 L 128 88 L 28 88 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.2"
        />

        {/* Hard palate roof & alveolar ridge */}
        <path
          d="M 32 30 Q 42 22 54 24 Q 88 18 124 30"
          fill="none"
          stroke="#475569"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Upper front tooth */}
        <rect
          x="33"
          y="30"
          width="6"
          height="13"
          rx="2"
          fill="#F1F5F9"
          stroke="#475569"
          strokeWidth="1.4"
        />

        {/* Lower front tooth */}
        <rect
          x={type === 'PB_FV' && !isLeft ? '37' : type === 'W_V' && !isLeft ? '37' : '35'}
          y={lipTouch ? '44' : '54'}
          width="6"
          height="12"
          rx="2"
          fill="#F1F5F9"
          stroke="#475569"
          strokeWidth="1.4"
        />

        {/* Upper & Lower lips */}
        {showLipRound ? (
          <>
            <path d="M 16 33 Q 24 26 32 31" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <path d="M 16 55 Q 24 62 32 57" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </>
        ) : lipTouch ? (
          <>
            <path d="M 21 38 Q 27 32 32 35" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
            <path d="M 21 44 Q 27 50 32 47" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </>
        ) : type === 'PB_FV' && !isLeft || type === 'W_V' && !isLeft ? (
          <>
            <path d="M 22 33 Q 28 28 32 32" fill="none" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 28 45 Q 34 42 38 48" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M 22 33 Q 28 28 32 32" fill="none" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 22 57 Q 28 62 32 58" fill="none" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}

        {/* Tongue body */}
        <path
          d={`${tonguePath} L 122 86 Z`}
          fill={softFill}
          opacity="0.7"
        />
        <path
          d={tonguePath}
          fill="none"
          stroke={accent}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Airflow indicator */}
        {showAirflow && (
          <path
            d="M 18 46 L 4 46 M 10 42 L 4 46 L 10 50"
            fill="none"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Vocal cord vibration marker */}
        {showVibration && (
          <g transform="translate(114, 70)">
            <path
              d="M 0 0 Q 3 -4 6 0 T 12 0"
              fill="none"
              stroke="#B45309"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>

      <div className="min-w-0">
        <p className="text-xs font-bold" style={{ color: accent }}>
          {label}
        </p>
        <p className="mt-1 text-xs leading-snug text-[#4B5563]">{sub}</p>
        {(type === 'S_Z' || type === 'PB_FV' || type === 'W_V' || type === 'J_Z') && (
          <p className="mt-1 text-[11px] text-[#6B7280]">
            {showVibration ? '성대 진동 있음' : '성대 진동 없음'}
          </p>
        )}
      </div>
    </div>
  );
};

interface ThVoicingDiagramProps {
  voiced: boolean;
}

export const ThVoicingDiagram: React.FC<ThVoicingDiagramProps> = ({ voiced }) => {
  const accent = voiced ? '#B45309' : '#0B57D0';
  return (
    <div className="flex items-center gap-4 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-4">
      <svg viewBox="0 0 132 76" className="h-[64px] w-[112px] shrink-0" role="img" aria-label={voiced ? '유성 TH 발음 단면' : '무성 TH 발음 단면'}>
        <rect x="26" y="14" width="6" height="14" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
        <rect x="26" y="42" width="6" height="14" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
        <path
          d="M 118 58 Q 76 42 44 35 Q 24 34 15 35"
          fill="none"
          stroke={accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 14 28 L 3 28 M 8 24 L 3 28 L 8 32"
          fill="none"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {voiced && (
          <path
            d="M 96 62 Q 100 56 104 62 T 112 62 T 120 62"
            fill="none"
            stroke="#B45309"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}
      </svg>
      <div>
        <p className="text-sm font-bold" style={{ color: accent }}>
          {voiced ? '유성음 ð — 성대가 울림' : '무성음 θ — 바람만 통과'}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
          {voiced
            ? '혀끝을 윗니·아랫니 사이에 살짝 두고, 목구멍을 "즈으" 하고 진동시켜 보세요.'
            : '혀끝 위치는 같고, 목 울림 없이 공기만 "스으" 하고 부드럽게 내보냅니다.'}
        </p>
      </div>
    </div>
  );
};

interface PhrasalVectorSvgProps {
  item: PhrasalVerbItem;
}

export const PhrasalVectorSvg: React.FC<PhrasalVectorSvgProps> = ({ item }) => {
  const dirMap: Record<
    PhrasalVerbItem['directionVector'],
    { x2: number; y2: number; label: string }
  > = {
    up: { x2: 112, y2: 16, label: '위로 ↑' },
    down: { x2: 112, y2: 88, label: '아래로 ↓' },
    over: { x2: 184, y2: 34, label: '넘어서 ↷' },
    along: { x2: 192, y2: 52, label: '나란히 →' },
    away: { x2: 196, y2: 24, label: '멀리 ↗' },
    through: { x2: 196, y2: 52, label: '관통 ⇥' },
    off: { x2: 184, y2: 22, label: '분리 ↗' },
    out: { x2: 190, y2: 72, label: '밖으로 ↘' },
    on: { x2: 112, y2: 38, label: '위에 접촉' },
    forward: { x2: 194, y2: 52, label: '앞을 향해 →' },
    'up-with': { x2: 170, y2: 20, label: '위로 함께 ↑' },
  };
  const vec = dirMap[item.directionVector];
  const isOver = item.directionVector === 'over';
  const isThrough = item.directionVector === 'through';

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E2E6EC] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
      <svg viewBox="0 0 220 104" className="h-[88px] w-[196px] shrink-0" role="img" aria-label={`${item.phrase} 방향 이미지`}>
        <defs>
          <marker id="pv-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,1 L7,4 L0,7 Z" fill="#0B57D0" />
          </marker>
        </defs>

        {/* Obstacle for over / tunnel for through */}
        {isOver && (
          <rect x="128" y="48" width="28" height="36" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
        )}
        {isThrough && (
          <rect x="122" y="34" width="38" height="36" rx="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.2" />
        )}
        {item.directionVector === 'on' && (
          <line x1="88" y1="68" x2="148" y2="68" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        )}

        {/* Core verb circle */}
        <rect x="12" y="34" width="70" height="36" rx="10" fill="#FFFFFF" stroke="#0B57D0" strokeWidth="1.8" />
        <text x="47" y="57" textAnchor="middle" fill="#111827" fontSize="14" fontWeight="700">
          {item.verbCore}
        </text>

        {/* Vector arrow */}
        {isOver ? (
          <path
            d="M 84 52 Q 142 6 184 38"
            fill="none"
            stroke="#0B57D0"
            strokeWidth="2.4"
            strokeLinecap="round"
            markerEnd="url(#pv-arrow)"
          />
        ) : (
          <line
            x1="84"
            y1="52"
            x2={vec.x2}
            y2={vec.y2}
            stroke="#0B57D0"
            strokeWidth="2.4"
            strokeLinecap="round"
            markerEnd="url(#pv-arrow)"
          />
        )}

        <text x="150" y="96" textAnchor="middle" fill="#0B57D0" fontSize="11" fontWeight="600">
          {item.particle} ({vec.label})
        </text>
      </svg>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-[#6B7280]">공간·움직임 이미지</p>
        <p className="mt-1 text-base font-bold text-[#111827]">
          {item.literalImage}
        </p>
        <p className="mt-1 text-sm font-semibold text-[#0B57D0]">
          → {item.meaning}
        </p>
      </div>
    </div>
  );
};
