import { useMemo, useState } from 'react';
import { Question, ROUTE_BRANCHES } from '../data/chapters';
import { UzbekMap } from './UzbekMap';

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
  revealed: boolean;
  lastCorrect: boolean;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
  isLast: boolean;
}

const TYPE_BADGE: Record<string, string> = {
  case: '📁 Jinoyat ishi / Vaziyat',
  choice: '📋 Test savoli',
  truefalse: '⚖️ Sud qarori',
  match: '🔗 Moslash o‘yini',
  map: '🗺️ Xarita o‘yini',
  route: '📬 Yo‘naltirish o‘yini',
};

const KEYS = ['A', 'B', 'C', 'D'];

function shuffle<T>(arr: T[], seed: string): T[] {
  const a = [...arr];
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  for (let i = a.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    const j = h % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function QuestionCard({
  question,
  index,
  total,
  revealed,
  lastCorrect,
  onAnswer,
  onNext,
  isLast,
}: QuestionCardProps) {
  /* ---- match holati ---- */
  const [pickedLeft, setPickedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);

  const rightOrder = useMemo(
    () => shuffle(question.pairs?.map((p) => p.right) ?? [], question.id),
    [question.id, question.pairs]
  );

  const resetMatch = () => {
    setPickedLeft(null);
    setMatched(new Set());
    setWrongPair([]);
    setMistakes(0);
  };

  /* savol o'zgarganda reset */
  const [lastQid, setLastQid] = useState(question.id);
  if (lastQid !== question.id) {
    setLastQid(question.id);
    resetMatch();
  }

  const pickLeft = (left: string) => {
    if (revealed || matched.has(left)) return;
    setPickedLeft(pickedLeft === left ? null : left);
    setWrongPair([]);
  };

  const pickRight = (right: string) => {
    if (revealed || !pickedLeft || matched.has(pickedLeft)) return;
    const pair = question.pairs?.find((p) => p.left === pickedLeft);
    if (!pair) return;
    if (pair.right === right) {
      const next = new Set(matched);
      next.add(pickedLeft);
      setMatched(next);
      setPickedLeft(null);
      setWrongPair([]);
      if (next.size === (question.pairs?.length ?? 0)) {
        onAnswer(true);
      }
    } else {
      setWrongPair([pickedLeft, right]);
      setMistakes((m) => m + 1);
      window.setTimeout(() => setWrongPair([]), 550);
      setPickedLeft(null);
    }
  };

  const isMatch = question.type === 'match';
  const isMap = question.type === 'map';
  const isRoute = question.type === 'route';
  const isTF = question.type === 'truefalse';

  const tfLabels: [string, string] = question.labels ?? ['To‘g‘ri', 'Buzoq'];

  return (
    <div className="card">
      <div className="q-meta">
        <span className="q-type">{TYPE_BADGE[question.type]}</span>
        <span className="q-count">
          Savol {index + 1} / {total}
        </span>
      </div>

      <div className="q-text">{question.text}</div>

      {/* ============ CASE / CHOICE / TRUEFALSE ============ */}
      {(question.type === 'case' || question.type === 'choice') && question.options && (
        <div className="options">
          {question.options.map((opt, i) => {
            let cls = 'option';
            if (revealed) {
              if (i === question.correctIndex) cls += ' correct';
              else cls += ' dim';
            }
            return (
              <button key={i} className={cls} disabled={revealed} onClick={() => onAnswer(i === question.correctIndex)}>
                <span className="key">{KEYS[i]}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      )}

      {isTF && (
        <div className="options tf-options">
          {tfLabels.map((lbl, i) => {
            let cls = 'option';
            if (revealed) {
              if (i === question.correctIndex) cls += ' correct';
              else cls += ' dim';
            }
            return (
              <button key={i} className={cls} disabled={revealed} onClick={() => onAnswer(i === question.correctIndex)}>
                <span className="key">{i === 0 ? '✓' : '✗'}</span>
                <span>{lbl}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* ============ MATCH ============ */}
      {isMatch && question.pairs && (
        <div className="match-board">
          <div className="match-hint">
            {revealed
              ? '✅ Barcha juftlar topildi!'
              : pickedLeft
                ? 'Endi o‘ng tomondan mos moddani tanla →'
                : 'Chap tomondan holatni tanla'}
            {mistakes > 0 && !revealed && <span className="match-mistakes"> · xato: {mistakes}</span>}
          </div>
          <div className="match-cols">
            <div className="match-col">
              <div className="match-col-title">Holatlar</div>
              {question.pairs.map((p) => {
                const isMatched = matched.has(p.left);
                const isPicked = pickedLeft === p.left;
                const isWrong = wrongPair[0] === p.left;
                let cls = 'match-item left';
                if (isMatched) cls += ' matched';
                if (isPicked) cls += ' picked';
                if (isWrong) cls += ' wrong-shake';
                return (
                  <button key={p.left} className={cls} disabled={isMatched || revealed} onClick={() => pickLeft(p.left)}>
                    {isMatched ? '✓ ' : ''}
                    {p.left}
                  </button>
                );
              })}
            </div>
            <div className="match-col">
              <div className="match-col-title">Moddalar</div>
              {rightOrder.map((right) => {
                const owner = question.pairs?.find((p) => p.right === right);
                const isMatched = owner ? matched.has(owner.left) : false;
                const isWrong = wrongPair[1] === right;
                let cls = 'match-item right';
                if (isMatched) cls += ' matched';
                if (isWrong) cls += ' wrong-shake';
                if (!pickedLeft && !revealed) cls += ' idle';
                return (
                  <button key={right} className={cls} disabled={isMatched || revealed || !pickedLeft} onClick={() => pickRight(right)}>
                    {right}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ============ MAP ============ */}
      {isMap && question.region && (
        <UzbekMap
          targetRegion={question.region}
          revealed={revealed}
          correct={lastCorrect}
          onSelect={(rid) => onAnswer(rid === question.region)}
        />
      )}

      {/* ============ ROUTE ============ */}
      {isRoute && (
        <div className="route-grid">
          {ROUTE_BRANCHES.map((b, i) => {
            let cls = 'route-card';
            if (revealed) {
              if (i === question.correctBranch) cls += ' correct';
              else cls += ' dim';
            }
            return (
              <button key={i} className={cls} disabled={revealed} onClick={() => onAnswer(i === question.correctBranch)}>
                <span className="route-icon">{b.icon}</span>
                <span className="route-label">{b.label}</span>
                <span className="route-sub">{b.sub}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* ============ FEEDBACK ============ */}
      {revealed && (
        <div className={`feedback ${lastCorrect ? 'ok' : 'bad'}`}>
          <div className="feedback-title">
            {lastCorrect
              ? isMatch && mistakes > 0
                ? `🎉 Barcha juftlar topildi (xatolar: ${mistakes}) · +10 XP`
                : '🎉 To‘g‘ri! +10 XP'
              : '❌ Noto‘g‘ri javob'}
          </div>
          <div className="feedback-text">{question.explanation}</div>
          <button className="btn btn-primary btn-block" onClick={onNext} style={{ marginTop: 16 }}>
            {isLast ? 'Bobni yakunlash →' : 'Keyingi savol →'}
          </button>
        </div>
      )}
    </div>
  );
}
