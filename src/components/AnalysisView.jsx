import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  History,
  Home,
  Info,
  MinusCircle,
  RotateCcw,
  XCircle
} from 'lucide-react';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

const DIFFICULTY_META = {
  kolay: { label: 'Kolay', className: 'diff-kolay' },
  orta: { label: 'Orta', className: 'diff-orta' },
  zor: { label: 'Zor', className: 'diff-zor' }
};

function formatDateTime(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

function formatDuration(totalSec) {
  const sec = Math.max(0, Number(totalSec) || 0);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m === 0) return `${s} sn`;
  return `${m} dk ${s} sn`;
}

function formatNet(val) {
  const num = Number(val) || 0;
  return num.toFixed(2).replace('.', ',');
}

export default function AnalysisView({
  session,
  concept,
  onRetry,
  onOpenHistory,
  onGoHome
}) {
  const [filter, setFilter] = useState('all'); // 'all' | 'correct' | 'wrong' | 'blank'

  const items = session?.items || [];
  const accuracy = session?.accuracy ?? 0;
  const correct = session?.correct ?? 0;
  const wrong = session?.wrong ?? 0;
  const blank = session?.blank ?? 0;
  const total = session?.total ?? items.length;
  const net = typeof session?.net === 'number' ? session.net : correct - wrong / 3;

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (filter === 'correct') return item.isCorrect;
      if (filter === 'wrong') return !item.isBlank && !item.isCorrect;
      if (filter === 'blank') return item.isBlank;
      return true;
    });
  }, [items, filter]);

  // SVG ring geometry
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (Math.max(0, Math.min(100, accuracy)) / 100) * circumference;

  const ringColor =
    accuracy >= 80 ? '#059669' : accuracy >= 55 ? '#d97706' : '#dc2626';

  if (!session) {
    return (
      <div className="empty-state">
        <p>Görüntülenecek analiz bulunamadı.</p>
        <button type="button" className="btn btn-primary" onClick={onGoHome}>
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  return (
    <div className="analysis-view">
      {/* Özet Kartı */}
      <section className="analysis-summary-card" aria-label="Oturum özeti">
        <div className="analysis-summary-top">
          <div className="analysis-title-block">
            <span className="analysis-eyebrow">Oturum Analizi</span>
            <h1 className="analysis-title">{concept?.term || session.conceptTerm || 'Kavram Testi'}</h1>
            <div className="analysis-meta-row">
              <span className="analysis-meta-item">
                <Calendar size={15} aria-hidden="true" />
                {formatDateTime(session.completedAt)}
              </span>
              <span className="analysis-meta-item">
                <Clock size={15} aria-hidden="true" />
                {formatDuration(session.durationSeconds)}
              </span>
            </div>
          </div>

          <div className="ring-container" aria-label={`Başarı oranı yüzde ${accuracy}`}>
            <svg viewBox="0 0 132 132" className="progress-ring">
              <circle
                cx="66"
                cy="66"
                r={radius}
                className="progress-ring-bg"
              />
              <circle
                cx="66"
                cy="66"
                r={radius}
                className="progress-ring-value"
                style={{
                  stroke: ringColor,
                  strokeDasharray: circumference,
                  strokeDashoffset: dashOffset
                }}
              />
            </svg>
            <div className="ring-center">
              <span className="ring-percent">%{accuracy}</span>
              <span className="ring-label">Başarı</span>
            </div>
          </div>
        </div>

        <div className="analysis-metrics-grid">
          <div className="metric-box metric-correct">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span className="metric-value">{correct}</span>
            <span className="metric-label">Doğru</span>
          </div>
          <div className="metric-box metric-wrong">
            <XCircle size={18} aria-hidden="true" />
            <span className="metric-value">{wrong}</span>
            <span className="metric-label">Yanlış</span>
          </div>
          <div className="metric-box metric-blank">
            <MinusCircle size={18} aria-hidden="true" />
            <span className="metric-value">{blank}</span>
            <span className="metric-label">Boş</span>
          </div>
          <div className="metric-box metric-net">
            <Info size={18} aria-hidden="true" />
            <span className="metric-value">{formatNet(net)}</span>
            <span className="metric-label">LGS Net</span>
          </div>
        </div>

        <p className="net-info-note">
          <Info size={14} aria-hidden="true" />
          <span>
            Net hesabı LGS esasına göre yapılmıştır: <strong>3 yanlış 1 doğruyu götürür</strong>{' '}
            ({correct} − {wrong}/3 = {formatNet(net)} net, toplam {total} soru).
          </span>
        </p>

        <div className="analysis-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onRetry(session.conceptId, total)}
          >
            <RotateCcw size={16} />
            <span>Aynı Kavramla Tekrar Çöz</span>
          </button>
          <button type="button" className="btn btn-secondary" onClick={onOpenHistory}>
            <History size={16} />
            <span>Geçmiş Analizler</span>
          </button>
          <button type="button" className="btn btn-ghost" onClick={onGoHome}>
            <Home size={16} />
            <span>Ana Sayfa</span>
          </button>
        </div>
      </section>

      {/* Filtre Sekmeleri */}
      <section className="review-section" aria-label="Soru inceleme">
        <div className="filter-tabs" role="tablist" aria-label="Soru durum filtresi">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`tab-btn ${filter === 'all' ? 'tab-btn-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tümü <span>{total}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'correct'}
            className={`tab-btn ${filter === 'correct' ? 'tab-btn-active tab-correct' : ''}`}
            onClick={() => setFilter('correct')}
          >
            Doğru <span>{correct}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'wrong'}
            className={`tab-btn ${filter === 'wrong' ? 'tab-btn-active tab-wrong' : ''}`}
            onClick={() => setFilter('wrong')}
          >
            Yanlış <span>{wrong}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'blank'}
            className={`tab-btn ${filter === 'blank' ? 'tab-btn-active tab-blank' : ''}`}
            onClick={() => setFilter('blank')}
          >
            Boş <span>{blank}</span>
          </button>
        </div>

        {/* Soru Listesi */}
        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <p>Bu filtreye uygun soru bulunmuyor.</p>
          </div>
        ) : (
          <div className="review-list">
            {filteredItems.map((item) => {
              const originalIndex = items.findIndex((x) => x.id === item.id);
              const diffMeta = DIFFICULTY_META[item.difficulty] || {
                label: item.difficulty || 'Orta',
                className: 'diff-orta'
              };
              const statusClass = item.isBlank
                ? 'review-blank'
                : item.isCorrect
                  ? 'review-correct'
                  : 'review-wrong';

              return (
                <article key={item.id || originalIndex} className={`review-card ${statusClass}`}>
                  <div className="review-card-header">
                    <div className="review-card-badges">
                      <span className="meta-pill">Soru {originalIndex + 1}</span>
                      <span className={`diff-badge ${diffMeta.className}`}>{diffMeta.label}</span>
                    </div>
                    <span className={`review-status-pill ${statusClass}`}>
                      {item.isBlank ? (
                        <>
                          <MinusCircle size={14} aria-hidden="true" />
                          <span>Boş Bırakıldı</span>
                        </>
                      ) : item.isCorrect ? (
                        <>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>Doğru</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={14} aria-hidden="true" />
                          <span>Yanlış</span>
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="review-question">{item.question}</h3>

                  <div className="review-options">
                    {(item.options || []).map((opt, optIdx) => {
                      const isCorrectOpt = optIdx === item.answerIndex;
                      const isSelectedOpt = !item.isBlank && optIdx === item.selectedIndex;

                      let cls = 'review-option';
                      if (isCorrectOpt) cls += ' review-option-correct';
                      else if (isSelectedOpt) cls += ' review-option-wrong';

                      return (
                        <div key={optIdx} className={cls}>
                          <span className="option-letter">{OPTION_LETTERS[optIdx]}</span>
                          <span className="review-option-text">{opt}</span>
                          {isCorrectOpt && (
                            <span className="review-opt-tag tag-correct">Doğru Cevap</span>
                          )}
                          {isSelectedOpt && !isCorrectOpt && (
                            <span className="review-opt-tag tag-wrong">Senin Cevabın</span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="review-summary-line">
                    <span>
                      Senin cevabın:{' '}
                      <strong>
                        {item.isBlank || item.selectedIndex === null
                          ? 'Boş bırakıldı'
                          : `${OPTION_LETTERS[item.selectedIndex]} şıkkı`}
                      </strong>
                    </span>
                    <span>
                      Doğru cevap: <strong>{OPTION_LETTERS[item.answerIndex]} şıkkı</strong>
                    </span>
                  </div>

                  {item.explanation && (
                    <div className="review-explanation">
                      <strong>Açıklama:</strong> {item.explanation}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
