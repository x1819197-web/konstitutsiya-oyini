interface HudProps {
  chapterIndex: number;
  chapterTitle: string;
  totalChapters: number;
  score: number;
  stars: number;
}

export function Hud({ chapterIndex, chapterTitle, totalChapters, score, stars }: HudProps) {
  return (
    <div className="hud">
      <div className="hud-chapter">
        🗺️ <strong>{chapterIndex + 1}-bob</strong> / {totalChapters} · {chapterTitle}
      </div>
      <div className="hud-stars" aria-label="Yulduzlar">
        {'★'.repeat(stars)}
        {'☆'.repeat(Math.max(0, 10 - stars))}
      </div>
      <div className="hud-score">⭐ {score} ball</div>
    </div>
  );
}
