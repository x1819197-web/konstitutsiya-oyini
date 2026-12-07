import { useState } from 'react';

interface FinalScreenProps {
  score: number;
  correct: number;
  total: number;
  onRestart: () => void;
}

function getRank(pct: number): string {
  if (pct >= 90) return '🏅 Konstitutsiya eksperti';
  if (pct >= 75) return '⭐ Bilimdon — Konstitutsiya himoyachisi';
  if (pct >= 60) return '📘 Yaxshi natija — davom et!';
  return '🌱 Boshlang‘ich daraja — qayta urinib ko‘r!';
}

function todayStr(): string {
  const d = new Date();
  const months = [
    'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
    'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr',
  ];
  return `${d.getDate()}-${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function FinalScreen({ score, correct, total, onRestart }: FinalScreenProps) {
  const [name, setName] = useState('');
  const pct = Math.round((correct / total) * 100);
  const rank = getRank(pct);

  return (
    <div className="card final">
      <span className="trophy">🏆</span>
      <span className="eyebrow">🎓 Sarguzasht yakunlandi</span>
      <h1>
        Tabriklaymiz, <span className="accent">qahramon!</span>
      </h1>
      <div className="rank">{rank}</div>

      <div className="stat-grid">
        <div className="stat">
          <div className="num">
            {correct}/{total}
          </div>
          <div className="label">To‘g‘ri javob</div>
        </div>
        <div className="stat">
          <div className="num">{pct}%</div>
          <div className="label">Natija</div>
        </div>
        <div className="stat">
          <div className="num">{score}</div>
          <div className="label">Umumiy ball</div>
        </div>
      </div>

      <p className="lead" style={{ maxWidth: 560, margin: '0 auto' }}>
        Sen O‘zbekiston Konstitutsiyasining asosiy bo‘limlari: davlat printsiplari, inson
        huquqlari, jamiyat, hududiy tuzilish, hokimiyat va o‘zgartirish tartibini o‘rganding.
      </p>

      <input
        className="name-input"
        placeholder="Ismingni kiriting (dipom uchun)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={40}
      />

      <div className="final-actions">
        <button className="btn btn-primary" onClick={() => window.print()}>
          🖨 Diplomni chop etish
        </button>
        <button className="btn btn-ghost" onClick={onRestart}>
          🔄 Qaytadan o‘ynash
        </button>
      </div>

      <div className="certificate" id="certificate">
        <div className="cert-eyebrow">O‘zbekiston Respublikasi · Konstitutsiya kuni</div>
        <div className="cert-title">DIPLOM</div>
        <div className="cert-sub">«Konstitutsiya sarguzashti» o‘yinini muvaffaqiyatli yakunlagani uchun</div>
        <div className="cert-name">{name.trim() || '…………………'}</div>
        <div className="cert-body">
          O‘zbekiston Respublikasi Konstitutsiyasining asosiy bo‘limlari bo‘yicha bilimini
          namoyish etdi va «Konstitutsiya himoyachisi» unvoniga erishdi.
        </div>
        <div className="cert-score">
          Natija: {correct}/{total} to‘g‘ri javob ({pct}%) · {score} ball
        </div>
        <div className="cert-seal">⚖️</div>
        <div className="cert-footer">
          <span>Sana: {todayStr()}</span>
          <span>8-dekabr · Konstitutsiya kuni</span>
        </div>
      </div>
    </div>
  );
}
