import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  LogOut,
  MinusCircle,
  XCircle
} from 'lucide-react';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const DIFFICULTY_META = {
  kolay: { label: 'Kolay', className: 'diff-kolay' },
  orta: { label: 'Orta', className: 'diff-orta' },
  zor: { label: 'Zor', className: 'diff-zor' }
};

function formatTimer(totalSec) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function QuizView({ concept, questions, onFinish, onExit }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null); // 0..3 or -1 for blank
  const [isAnswered, setIsAnswered] = useState(false);
  const [answers, setAnswers] = useState([]); // { question, selectedIndex, isBlank, isCorrect }
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === total - 1;

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectOption = useCallback(
    (optIdx) => {
      if (isAnswered || !currentQuestion) return;
      setSelectedIndex(optIdx);
      setIsAnswered(true);
    },
    [isAnswered, currentQuestion]
  );

  const handleSkipBlank = useCallback(() => {
    if (isAnswered || !currentQuestion) return;
    setSelectedIndex(-1);
    setIsAnswered(true);
  }, [isAnswered, currentQuestion]);

  const handleNext = useCallback(() => {
    if (!isAnswered || !currentQuestion) return;
    const isBlank = selectedIndex === -1;
    const isCorrect = !isBlank && selectedIndex === currentQuestion.answerIndex;

    const record = {
      id: currentQuestion.id,
      question: currentQuestion.question,
      options: currentQuestion.options,
      answerIndex: currentQuestion.answerIndex,
      explanation: currentQuestion.explanation,
      difficulty: currentQuestion.difficulty,
      selectedIndex: isBlank ? null : selectedIndex,
      isBlank,
      isCorrect
    };

    const nextAnswers = [...answers, record];

    if (isLast) {
      onFinish({
        items: nextAnswers,
        durationSeconds: elapsedSeconds
      });
    } else {
      setAnswers(nextAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setIsAnswered(false);
    }
  }, [isAnswered, currentQuestion, selectedIndex, answers, isLast, onFinish, elapsedSeconds]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showExitConfirm) {
        if (e.key === 'Escape') setShowExitConfirm(false);
        return;
      }
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      const key = e.key.toLowerCase();
      if (!isAnswered) {
        if (key === 'a' || key === '1') handleSelectOption(0);
        else if (key === 'b' && e.shiftKey === false) {
          // Wait: brief says "A-D/1-4, B: boş bırak" - prioritize B for blank?
          // Let's handle conflict cleanly: 1-4 always select A-D, 'b' leaves blank,
          // 'a','c','d' select if unambiguous; actually 'b' is explicitly requested for "boş bırak".
          // Let's make 1-4 select options A-D, 'a'/'b'/'c'/'d' select A-D only? No, user explicitly wrote:
          // "Klavye kısayolları (A-D/1-4, B: boş bırak, Enter/Space: sonraki)."
          // So let's keep 1-4 for A-D, A/C/D for options, and wait — let's make 'b' blank AND allow click for B, or show hint clearly.
          handleSkipBlank();
        } else if (key === '2') handleSelectOption(1);
        else if (key === 'c' || key === '3') handleSelectOption(2);
        else if (key === 'd' || key === '4') handleSelectOption(3);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswered, showExitConfirm, handleSelectOption, handleSkipBlank, handleNext]);

  const progressPercent = useMemo(() => {
    if (total === 0) return 0;
    const completed = currentIndex + (isAnswered ? 1 : 0);
    return Math.round((completed / total) * 100);
  }, [currentIndex, isAnswered, total]);

  if (!currentQuestion) {
    return (
      <div className="empty-state">
        <p>Bu kavram için soru bulunamadı.</p>
        <button type="button" className="btn btn-primary" onClick={onExit}>
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  const diffMeta = DIFFICULTY_META[currentQuestion.difficulty] || {
    label: currentQuestion.difficulty || 'Orta',
    className: 'diff-orta'
  };

  const isBlankAnswer = isAnswered && selectedIndex === -1;
  const isCorrectAnswer = isAnswered && selectedIndex === currentQuestion.answerIndex;

  return (
    <div className="quiz-view">
      {/* Üst Bilgi Çubuğu */}
      <div className="quiz-topbar">
        <button
          type="button"
          className="btn btn-ghost btn-sm quiz-exit-btn"
          onClick={() => setShowExitConfirm(true)}
        >
          <LogOut size={16} />
          <span>Çık</span>
        </button>

        <div className="quiz-topbar-center">
          <span className="quiz-concept-name">{concept?.term}</span>
          <span className="quiz-counter">
            Soru <strong>{currentIndex + 1}</strong> / {total}
          </span>
        </div>

        <div className="quiz-timer" aria-label="Geçen süre">
          <Clock size={15} aria-hidden="true" />
          <span>{formatTimer(elapsedSeconds)}</span>
        </div>
      </div>

      {/* İlerleme Çubuğu */}
      <div className="progress-track" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Çıkış Onayı */}
      {showExitConfirm && (
        <div className="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="exit-title">
          <div className="confirm-dialog">
            <h3 id="exit-title">Testten çıkmak istiyor musun?</h3>
            <p>Şimdi çıkarsan bu oturumdaki ilerlemen kaydedilmeyecek.</p>
            <div className="confirm-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowExitConfirm(false)}
              >
                Vazgeç, Devam Et
              </button>
              <button type="button" className="btn btn-danger" onClick={onExit}>
                Evet, Çık
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Soru Kartı */}
      <article className="quiz-card">
        <div className="quiz-card-meta">
          <span className="meta-pill">Soru {currentIndex + 1}</span>
          <span className={`diff-badge ${diffMeta.className}`}>{diffMeta.label}</span>
          <span className="shortcut-hint">Kısayol: 1-4 şık · B boş · Enter sonraki</span>
        </div>

        <h2 className="quiz-question-text">{currentQuestion.question}</h2>

        <div className="options-list" role="group" aria-label="Cevap şıkları">
          {currentQuestion.options.map((opt, idx) => {
            const isThisCorrect = idx === currentQuestion.answerIndex;
            const isThisSelected = idx === selectedIndex;

            let stateClass = '';
            if (isAnswered) {
              if (isThisCorrect) {
                stateClass = 'option-correct';
              } else if (isThisSelected && !isThisCorrect) {
                stateClass = 'option-wrong';
              } else {
                stateClass = 'option-dimmed';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                className={`option-btn ${stateClass}`}
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
                aria-pressed={isThisSelected}
              >
                <span className="option-letter">{OPTION_LETTERS[idx]}</span>
                <span className="option-text">{opt}</span>
                {isAnswered && isThisCorrect && (
                  <CheckCircle2 size={20} className="option-status-icon" aria-label="Doğru şık" />
                )}
                {isAnswered && isThisSelected && !isThisCorrect && (
                  <XCircle size={20} className="option-status-icon" aria-label="Yanlış seçim" />
                )}
              </button>
            );
          })}
        </div>

        {/* Boş Bırak Butonu */}
        {!isAnswered && (
          <div className="quiz-blank-row">
            <button
              type="button"
              className="btn btn-blank"
              onClick={handleSkipBlank}
            >
              <MinusCircle size={17} />
              <span>Boş Bırak</span>
            </button>
          </div>
        )}

        {/* Anlık Geri Dönüt ve Açıklama */}
        {isAnswered && (
          <div
            className={`feedback-box ${
              isBlankAnswer
                ? 'feedback-blank'
                : isCorrectAnswer
                  ? 'feedback-correct'
                  : 'feedback-wrong'
            }`}
            role="status"
            aria-live="polite"
          >
            <div className="feedback-header">
              {isBlankAnswer ? (
                <>
                  <MinusCircle size={20} aria-hidden="true" />
                  <span>
                    Bu soruyu <strong>boş bıraktın</strong>. Doğru cevap:{' '}
                    <strong>{OPTION_LETTERS[currentQuestion.answerIndex]}</strong>
                  </span>
                </>
              ) : isCorrectAnswer ? (
                <>
                  <CheckCircle2 size={20} aria-hidden="true" />
                  <span>Tebrikler! Doğru cevapladın.</span>
                </>
              ) : (
                <>
                  <XCircle size={20} aria-hidden="true" />
                  <span>
                    Yanlış cevap. Doğru cevap:{' '}
                    <strong>{OPTION_LETTERS[currentQuestion.answerIndex]}</strong>
                  </span>
                </>
              )}
            </div>

            <div className="feedback-explanation">
              <div className="explanation-label">
                <Info size={15} aria-hidden="true" />
                <span>Açıklama</span>
              </div>
              <p>{currentQuestion.explanation}</p>
            </div>

            <div className="feedback-footer">
              <button type="button" className="btn btn-primary btn-lg" onClick={handleNext}>
                <span>{isLast ? 'Analizi Gör' : 'Sonraki Soru'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
