import { Level, levelOf, levelProgressPct, nextLevel } from '../state/progress';

interface LevelBarProps {
  xp: number;
}

export function LevelBar({ xp }: LevelBarProps) {
  const cur = levelOf(xp);
  const next = nextLevel(xp);
  const pct = levelProgressPct(xp);

  return (
    <div className="level-bar card" style={{ padding: '16px 20px' }}>
      <div className="level-row">
        <div className="level-badge">
          <span className="level-num">{cur.level}</span>
          <div>
            <div className="level-title">{cur.title}</div>
            <div className="level-xp">{xp} XP</div>
          </div>
        </div>
        {next && (
          <div className="level-next">
            Keyingi daraja: <strong>{next.title}</strong> · {next.min - xp} XP qoldi
          </div>
        )}
        {!next && <div className="level-next">🎉 Eng yuqori daraja!</div>}
      </div>
      <div className="progress-track" style={{ marginTop: 12, marginBottom: 0 }}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
