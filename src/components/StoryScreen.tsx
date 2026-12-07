interface StoryScreenProps {
  icon: string;
  title: string;
  place: string;
  paragraphs: string[];
  buttonText: string;
  onContinue: () => void;
}

export function StoryScreen({ icon, title, place, paragraphs, buttonText, onContinue }: StoryScreenProps) {
  return (
    <div className="card story">
      <span className="eyebrow">
        {icon} {place}
      </span>
      <h2>{title}</h2>
      <div style={{ marginTop: 14 }}>
        {paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? 'story-drop' : undefined}>
            {p}
          </p>
        ))}
      </div>
      <button className="btn btn-primary btn-block" onClick={onContinue} style={{ marginTop: 24 }}>
        {buttonText} →
      </button>
    </div>
  );
}
