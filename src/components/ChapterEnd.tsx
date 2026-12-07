interface ChapterEndProps {
  icon: string;
  title: string;
  outro: string[];
  correct: number;
  total: number;
  score: number;
  isLast: boolean;
  onNext: () => void;
}

export function ChapterEnd({ icon, title, outro, correct, total, score, isLast, onNext }: ChapterEndProps) {
  const stars = correct;
  return (
    <div className="card chapter-end">
      <span className="big-icon">{icon}</span>
      <span className="eyebrow">✅ Bob yakunlandi</span>
      <h2>{title}</h2>
      <div className="stars-row">
        {'★'.repeat(stars)}
        {'☆'.repeat(total - stars)}
      </div>
      <div className="stat-grid">
        <div className="stat">
          <div className="num">
            {correct}/{total}
          </div>
          <div className="label">To‘g‘ri javob</div>
        </div>
        <div className="stat">
          <div className="num">{correct * 10}</div>
          <div className="label">Ball bu bobda</div>
        </div>
        <div className="stat">
          <div className="num">{score}</div>
          <div className="label">Umumiy ball</div>
        </div>
      </div>
      <div className="story" style={{ textAlign: 'left' }}>
        {outro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <button className="btn btn-primary btn-block" onClick={onNext} style={{ marginTop: 22 }}>
        {isLast ? '🏆 Yakuniy natijani ko‘rish →' : 'Davom et →'}
      </button>
    </div>
  );
}
