import { useState } from 'react';

interface UzbekMapProps {
  targetRegion: string;
  onSelect: (regionId: string) => void;
  revealed: boolean;
  correct: boolean;
}

/** Yaxshilangan soddalashtirilgan O'zbekiston xaritasi — 14 hudud */
const REGIONS: { id: string; label: string; x: number; y: number; w: number; h: number; short: string }[] = [
  { id: 'qoraqalpoq', label: 'Qoraqalpog‘iston Respublikasi', short: 'Qoraqalpoq‘iston', x: 2, y: 10, w: 26, h: 58 },
  { id: 'xorazm', label: 'Xorazm viloyati', short: 'Xorazm', x: 14, y: 62, w: 13, h: 20 },
  { id: 'buxoro', label: 'Buxoro viloyati', short: 'Buxoro', x: 27, y: 52, w: 15, h: 30 },
  { id: 'navoiy', label: 'Navoiy viloyati', short: 'Navoiy', x: 28, y: 18, w: 17, h: 28 },
  { id: 'samarqand', label: 'Samarqand viloyati', short: 'Samarqand', x: 43, y: 46, w: 13, h: 20 },
  { id: 'jizzax', label: 'Jizzax viloyati', short: 'Jizzax', x: 45, y: 22, w: 12, h: 18 },
  { id: 'sirdaryo', label: 'Sirdaryo viloyati', short: 'Sirdaryo', x: 56, y: 24, w: 10, h: 15 },
  { id: 'toshkent_vil', label: 'Toshkent viloyati', short: 'Toshkent vil.', x: 65, y: 16, w: 13, h: 17 },
  { id: 'toshkent_sh', label: 'Toshkent shahri (poytaxt)', short: 'Toshkent sh.', x: 69, y: 22, w: 7, h: 7 },
  { id: 'namangan', label: 'Namangan viloyati', short: 'Namangan', x: 72, y: 34, w: 10, h: 13 },
  { id: 'andijon', label: 'Andijon viloyati', short: 'Andijon', x: 84, y: 34, w: 10, h: 15 },
  { id: 'fargona', label: "Farg'ona viloyati", short: "Farg'ona", x: 74, y: 48, w: 13, h: 17 },
  { id: 'qashqadaryo', label: 'Qashqadaryo viloyati', short: 'Qashqadaryo', x: 44, y: 68, w: 16, h: 24 },
  { id: 'surxondaryo', label: 'Surxondaryo viloyati', short: 'Surxondaryo', x: 59, y: 70, w: 15, h: 26 },
];

export function UzbekMap({ targetRegion, onSelect, revealed, correct }: UzbekMapProps) {
  const [hover, setHover] = useState<string | null>(null);
  const target = REGIONS.find((r) => r.id === targetRegion);

  return (
    <div className="map-wrap">
      <div className="map-board" role="group" aria-label="O‘zbekiston xaritasi">
        {/* Xarita fon chizig'i */}
        <svg className="map-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M4 18 Q8 8 22 6 Q40 4 52 10 Q66 6 78 12 Q92 16 96 30 Q98 44 92 54 Q96 66 88 76 Q80 90 64 92 Q50 96 38 90 Q24 92 14 82 Q4 70 6 54 Q2 38 4 18 Z"
            fill="rgba(0,153,181,0.08)"
            stroke="rgba(111,224,255,0.4)"
            strokeWidth="0.6"
            strokeDasharray="2 1.5"
          />
        </svg>

        {REGIONS.map((r) => {
          let cls = 'map-region';
          if (revealed && r.id === targetRegion) cls += correct ? ' hit' : ' miss';
          if (revealed && !correct && r.id === hover) cls += ' was-hover';
          return (
            <button
              key={r.id}
              className={cls}
              style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}
              onClick={() => !revealed && onSelect(r.id)}
              onMouseEnter={() => setHover(r.id)}
              onMouseLeave={() => setHover(null)}
              disabled={revealed}
              title={r.label}
            >
              <span className="map-region-label">{r.short}</span>
            </button>
          );
        })}
      </div>

      {revealed && target && (
        <div className={`map-verdict ${correct ? 'ok' : 'bad'}`}>
          {correct ? '✅ To‘g‘ri!' : `❌ Noto‘g‘ri — to‘g‘ri javob: ${target.label}`}
        </div>
      )}
    </div>
  );
}
