import { useEffect, useRef, useState } from 'react';
import { chapters, totalQuestions } from './data/chapters';
import { readingSections } from './data/reading';
import {
  CORRECT_XP,
  PERFECT_BONUS_XP,
  READ_XP,
  Progress,
  allTestsDone,
  levelOf,
  loadProgress,
  saveProgress,
  totalBestCorrect,
} from './state/progress';
import { LevelBar } from './components/LevelBar';
import { QuestionCard } from './components/QuestionCard';
import { FinalScreen } from './components/FinalScreen';

type Screen = 'menu' | 'toc' | 'reading' | 'testSelect' | 'quiz' | 'result' | 'diploma';

interface QuizState {
  chapterId: number;
  questionIndex: number;
  revealed: boolean;
  lastCorrect: boolean;
  correct: number;
  gainedXp: number;
  leveledUpTo: string | null;
}

const initialQuiz: QuizState = {
  chapterId: 0,
  questionIndex: 0,
  revealed: false,
  lastCorrect: false,
  correct: 0,
  gainedXp: 0,
  leveledUpTo: null,
};

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [screen, setScreen] = useState<Screen>('menu');
  const [readingId, setReadingId] = useState(1);
  const [quiz, setQuiz] = useState<QuizState>(initialQuiz);
  const [toast, setToast] = useState<string | null>(null);
  const prevLevel = useRef(levelOf(progress.xp).level);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const applyXp = (delta: number, p: Progress): { p: Progress; leveledUpTo: string | null } => {
    const newXp = p.xp + delta;
    const before = levelOf(p.xp);
    const after = levelOf(newXp);
    return {
      p: { ...p, xp: newXp },
      leveledUpTo: after.level > before.level ? `${after.level} — ${after.title}` : null,
    };
  };

  /* ---------- Kitob ---------- */

  const openReading = (id: number) => {
    setReadingId(id);
    setScreen('reading');
  };

  const finishReading = () => {
    const section = readingSections.find((s) => s.id === readingId)!;
    if (progress.read.includes(readingId)) {
      setScreen('toc');
      return;
    }
    const base: Progress = { ...progress, read: [...progress.read, readingId] };
    const { p, leveledUpTo } = applyXp(READ_XP, base);
    setProgress(p);
    showToast(`📖 «${section.title}» o‘qildi · +${READ_XP} XP`);
    if (leveledUpTo) window.setTimeout(() => showToast(`🎉 Daraja ko‘tarildi: ${leveledUpTo}`), 3400);
    setScreen('toc');
  };

  /* ---------- Test ---------- */

  const startTest = (chapterId: number) => {
    setQuiz({ ...initialQuiz, chapterId });
    setScreen('quiz');
  };

  const answerQuestion = (isCorrect: boolean) => {
    if (quiz.revealed) return;
    setQuiz((s) => ({
      ...s,
      revealed: true,
      lastCorrect: isCorrect,
      correct: s.correct + (isCorrect ? 1 : 0),
      gainedXp: s.gainedXp + (isCorrect ? CORRECT_XP : 0),
    }));
  };

  const nextQuestion = () => {
    const chapter = chapters.find((c) => c.id === quiz.chapterId)!;
    const isLast = quiz.questionIndex === chapter.questions.length - 1;
    if (isLast) {
      // Test yakuni: mukofotlar
      let gained = quiz.gainedXp;
      let bonusText = '';
      if (quiz.correct === chapter.questions.length) {
        gained += PERFECT_BONUS_XP;
        bonusText = ` · BARCHA to‘g‘ri +${PERFECT_BONUS_XP} bonus`;
      }
      const already = progress.tested[quiz.chapterId];
      const base: Progress = {
        ...progress,
        tested: {
          ...progress.tested,
          [quiz.chapterId]: {
            correct: already ? Math.max(already.correct, quiz.correct) : quiz.correct,
            total: chapter.questions.length,
          },
        },
      };
      const { p, leveledUpTo } = applyXp(gained, base);
      setProgress(p);
      prevLevel.current = levelOf(p.xp).level;
      setQuiz((s) => ({ ...s, gainedXp: gained, leveledUpTo, revealed: false }));
      setScreen('result');
    } else {
      setQuiz((s) => ({ ...s, questionIndex: s.questionIndex + 1, revealed: false, lastCorrect: false }));
    }
  };

  const backToMenu = () => setScreen('menu');

  /* ---------- Render ---------- */

  const chapter = chapters.find((c) => c.id === quiz.chapterId);
  const section = readingSections.find((s) => s.id === readingId);

  return (
    <div className="app">
      <div className="bg-layer" aria-hidden="true" />
      <span className="orb orb-1" aria-hidden="true" />
      <span className="orb orb-2" aria-hidden="true" />
      <span className="orb orb-3" aria-hidden="true" />
      <div className="flag-stripe" aria-hidden="true" />

      {screen !== 'menu' && (
        <div className="hud">
          <button className="hud-back" onClick={backToMenu}>
            ← Menyu
          </button>
          <div className="hud-chapter">
            <strong>Lv.{levelOf(progress.xp).level}</strong> {levelOf(progress.xp).title}
          </div>
          <div className="hud-score">⭐ {progress.xp} XP</div>
        </div>
      )}

      {screen === 'menu' && (
        <>
          <div className="card start" style={{ paddingBottom: 34 }}>
            <span className="hero-emoji">⚖️</span>
            <div>
              <span className="eyebrow">🇺🇿 8-dekabr · Konstitutsiya kuni</span>
            </div>
            <h1>
              Konstitutsiya <span className="accent">kitobi & testi</span>
            </h1>
            <div className="divider">◆ ─── ◆ ─── ◆</div>
            <p className="lead">
              Avval Konstitutsiyani <strong>kitobda o‘qib chiq</strong>, so‘ng{' '}
              <strong>test topshir</strong> — har bir to‘g‘ri javob XP beradi va darajang
              ko‘tariladi!
            </p>
            <div className="start-badges">
              <span className="badge">📖 6 ta bo‘lim</span>
              <span className="badge">📝 {totalQuestions} ta savol</span>
              <span className="badge">🎮 4 xil mini-o‘yin</span>
              <span className="badge">⭐ XP & daraja</span>
              <span className="badge">🎓 Yakuniy diplom</span>
            </div>
          </div>

          <LevelBar xp={progress.xp} />

          <div className="menu-grid">
            <button className="menu-card" onClick={() => setScreen('toc')}>
              <span className="menu-icon">📖</span>
              <span className="menu-title">Kitobni o‘qish</span>
              <span className="menu-sub">
                {progress.read.length}/6 bo‘lim o‘qildi · +{READ_XP} XP har biriga
              </span>
              <span className="menu-arrow">→</span>
            </button>

            <button
              className={`menu-card ${progress.read.length === 0 ? 'locked' : ''}`}
              onClick={() => progress.read.length > 0 && setScreen('testSelect')}
              disabled={progress.read.length === 0}
            >
              <span className="menu-icon">📝</span>
              <span className="menu-title">Test topshirish</span>
              <span className="menu-sub">
                {progress.read.length === 0
                  ? '🔒 Avval kitobni o‘q'
                  : `${Object.keys(progress.tested).length}/6 test topshirildi`}
              </span>
              <span className="menu-arrow">→</span>
            </button>

            <button
              className={`menu-card ${allTestsDone(progress) ? 'gold' : ''}`}
              onClick={() => setScreen('diploma')}
              disabled={!allTestsDone(progress)}
              style={!allTestsDone(progress) ? { opacity: 0.55, cursor: 'not-allowed' } : undefined}
            >
              <span className="menu-icon">🎓</span>
              <span className="menu-title">Diplom</span>
              <span className="menu-sub">
                {allTestsDone(progress) ? 'Barcha testlar yakunlandi!' : '🔒 Barcha testlar kerak'}
              </span>
              <span className="menu-arrow">→</span>
            </button>
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <div className="q-meta">
              <span className="q-type">Natijalar</span>
            </div>
            <div className="stat-grid" style={{ marginTop: 0 }}>
              <div className="stat">
                <div className="num">{progress.read.length}/6</div>
                <div className="label">Bo‘lim o‘qildi</div>
              </div>
              <div className="stat">
                <div className="num">{Object.keys(progress.tested).length}/6</div>
                <div className="label">Test topshirildi</div>
              </div>
              <div className="stat">
                <div className="num">{totalBestCorrect(progress)}/{totalQuestions}</div>
                <div className="label">Eng yaxshi javoblar</div>
              </div>
            </div>
          </div>
        </>
      )}

      {screen === 'toc' && (
        <div className="card">
          <span className="eyebrow">📖 Konstitutsiya kitobi</span>
          <h2>Bo‘limlar</h2>
          <p className="lead" style={{ marginTop: 6, marginBottom: 18 }}>
            Har bir bo‘limni o‘qib chiqing — o‘qib bo‘lgach u test uchun ochiladi.
          </p>
          <div className="toc-list">
            {readingSections.map((s) => {
              const read = progress.read.includes(s.id);
              return (
                <button key={s.id} className="toc-item" onClick={() => openReading(s.id)}>
                  <span className="toc-icon">{s.icon}</span>
                  <span className="toc-body">
                    <span className="toc-part">{s.part}</span>
                    <span className="toc-title">{s.title}</span>
                    <span className="toc-meta">⏱ ~{s.minutes} daqiqa</span>
                  </span>
                  <span className={`toc-status ${read ? 'done' : ''}`}>
                    {read ? '✓ O‘qildi' : 'O‘qish →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {screen === 'reading' && section && (
        <div className="card reader">
          <span className="eyebrow">
            {section.icon} {section.part}
          </span>
          <h2>{section.title}</h2>
          <div className="reader-body">
            {section.blocks.map((b, i) => {
              if (b.type === 'paragraph') return <p key={i}>{b.text}</p>;
              if (b.type === 'article')
                return (
                  <div key={i} className="article-box">
                    <div className="article-label">{b.title}</div>
                    <p>{b.text}</p>
                  </div>
                );
              if (b.type === 'fact')
                return (
                  <div key={i} className="fact-box">
                    📌 {b.text}
                  </div>
                );
              return (
                <div key={i} className="list-box">
                  <div className="article-label">{b.title}</div>
                  <ul>
                    {b.items?.map((it, j) => (
                      <li key={j}>{it}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <button className="btn btn-primary btn-block" onClick={finishReading} style={{ marginTop: 22 }}>
            {progress.read.includes(section.id) ? '← Orqaga' : `✅ O‘qib bo‘ldim · +${READ_XP} XP`}
          </button>
        </div>
      )}

      {screen === 'testSelect' && (
        <div className="card">
          <span className="eyebrow">📝 Test markazi</span>
          <h2>O‘qilgan bo‘limlar bo‘yicha test</h2>
          <p className="lead" style={{ marginTop: 6, marginBottom: 18 }}>
            Har bir to‘g‘ri javob +{CORRECT_XP} XP. Barcha savollarga to‘g‘ri javob bersangiz,
            +{PERFECT_BONUS_XP} bonus!
          </p>
          <div className="toc-list">
            {chapters.map((c) => {
              const unlocked = progress.read.includes(c.id);
              const done = progress.tested[c.id];
              return (
                <button
                  key={c.id}
                  className="toc-item"
                  onClick={() => unlocked && startTest(c.id)}
                  disabled={!unlocked}
                  style={!unlocked ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
                >
                  <span className="toc-icon">{chapters[c.id - 1].icon}</span>
                  <span className="toc-body">
                    <span className="toc-part">{c.place}</span>
                    <span className="toc-title">{c.title}</span>
                    <span className="toc-meta">
                      {c.questions.length} savol
                      {done ? ` · eng yaxshi: ${done.correct}/${done.total}` : ''}
                    </span>
                  </span>
                  <span className={`toc-status ${done ? 'done' : ''}`}>
                    {!unlocked ? '🔒 O‘qilmagan' : done ? '✓ Qayta topshirish' : 'Boshlash →'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {screen === 'quiz' && chapter && (
        <QuestionCard
          key={quiz.questionIndex}
          question={chapter.questions[quiz.questionIndex]}
          index={quiz.questionIndex}
          total={chapter.questions.length}
          revealed={quiz.revealed}
          lastCorrect={quiz.lastCorrect}
          onAnswer={answerQuestion}
          onNext={nextQuestion}
          isLast={quiz.questionIndex === chapter.questions.length - 1}
        />
      )}

      {screen === 'result' && chapter && (
        <div className="card chapter-end">
          <span className="big-icon">📝</span>
          <span className="eyebrow">Test yakunlandi</span>
          <h2>{chapter.title}</h2>
          <div className="stars-row">
            {'★'.repeat(quiz.correct)}
            {'☆'.repeat(chapter.questions.length - quiz.correct)}
          </div>
          <div className="stat-grid">
            <div className="stat">
              <div className="num">
                {quiz.correct}/{chapter.questions.length}
              </div>
              <div className="label">To‘g‘ri javob</div>
            </div>
            <div className="stat">
              <div className="num">+{quiz.gainedXp}</div>
              <div className="label">XP olindi</div>
            </div>
            <div className="stat">
              <div className="num">{progress.xp}</div>
              <div className="label">Umumiy XP</div>
            </div>
          </div>
          {quiz.leveledUpTo && (
            <div className="levelup-banner">🎉 Daraja ko‘tarildi: {quiz.leveledUpTo}!</div>
          )}
          <div className="final-actions">
            <button className="btn btn-primary" onClick={() => setScreen('testSelect')}>
              📝 Boshqa test
            </button>
            <button className="btn btn-ghost" onClick={backToMenu}>
              🏠 Menyu
            </button>
          </div>
        </div>
      )}

      {screen === 'diploma' && (
        <FinalScreen
          score={progress.xp}
          correct={totalBestCorrect(progress)}
          total={totalQuestions}
          onRestart={backToMenu}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
