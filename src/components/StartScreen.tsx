interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="card start">
      <span className="eyebrow">🇺🇿 8-dekabr · Konstitutsiya kuni</span>
      <h1>
        Konstitutsiya <span className="accent">sarguzashti</span>
      </h1>
      <p className="lead">
        O‘zbekiston Respublikasi Konstitutsiyasini o‘rgatuvchi interaktiv sarguzasht o‘yini.
        6 ta bob, 42 ta savol, hikoya va yakuniy diplom — bilimingni sinab ko‘r!
      </p>
      <div className="start-badges">
        <span className="badge">📖 2023-yil tahriri</span>
        <span className="badge">🎯 6 ta daraja</span>
        <span className="badge">⭐ 42 ta savol</span>
        <span className="badge">🎓 Yakuniy diplom</span>
        <span className="badge">👩‍🎓 7–11 sinf uchun</span>
      </div>
      <button className="btn btn-primary" onClick={onStart}>
        ▶ Sarguzashtni boshlash
      </button>
      <p className="lead" style={{ fontSize: '0.9rem', marginTop: 18 }}>
        Savolga javob berganingda to‘g‘ri yoki noto‘g‘ri bo‘lishidan qat’i nazar, izoh
        ko‘rsatiladi — asosiy maqsad: o‘rganish.
      </p>
    </div>
  );
}
