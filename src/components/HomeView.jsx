import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  History,
  Layers,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  X
} from 'lucide-react';
import { UNITS } from '../data/concepts.js';

const PRESET_COUNTS = [5, 10, 15, 20, 25, 30, 50, 65];

function formatShortDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function HomeView({
  concepts,
  questionCounts,
  progressMap,
  totalQuestions,
  onStartQuiz,
  onOpenLastAnalysis,
  onOpenHistory
}) {
  const [selectedUnitId, setSelectedUnitId] = useState(0); // 0 = Tümü
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [selectedConceptId, setSelectedConceptId] = useState(null);
  const [questionCount, setQuestionCount] = useState(10);

  const unitMap = useMemo(() => {
    const map = {};
    for (const u of UNITS) map[u.id] = u;
    return map;
  }, []);

  const stats = useMemo(() => {
    const studiedEntries = Object.values(progressMap || {});
    const studiedCount = studiedEntries.filter((p) => p.attempts > 0).length;
    const totalSolved = studiedEntries.reduce((acc, p) => acc + (p.totalQuestions || 0), 0);
    return {
      totalConcepts: concepts.length,
      totalQuestions,
      studiedCount,
      totalSolved
    };
  }, [concepts.length, progressMap, totalQuestions]);

  const filteredConcepts = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return concepts.filter((c) => {
      if (selectedUnitId !== 0 && c.unitId !== selectedUnitId) return false;
      if (!q) return true;
      const unit = unitMap[c.unitId];
      return (
        c.term.toLocaleLowerCase('tr-TR').includes(q) ||
        c.subtitle.toLocaleLowerCase('tr-TR').includes(q) ||
        c.definition.toLocaleLowerCase('tr-TR').includes(q) ||
        (unit && unit.title.toLocaleLowerCase('tr-TR').includes(q))
      );
    });
  }, [concepts, selectedUnitId, searchQuery, unitMap]);

  const selectedConcept = useMemo(
    () => concepts.find((c) => c.id === selectedConceptId) || null,
    [concepts, selectedConceptId]
  );

  const maxAvailable = selectedConcept
    ? questionCounts[selectedConcept.id] || 65
    : 65;

  const clampedCount = Math.max(1, Math.min(questionCount, maxAvailable));

  const handleSelectConcept = (conceptId) => {
    if (selectedConceptId === conceptId) {
      setSelectedConceptId(null);
      return;
    }
    setSelectedConceptId(conceptId);
    const available = questionCounts[conceptId] || 65;
    if (questionCount > available) {
      setQuestionCount(available);
    }
  };

  const handleCountInputChange = (e) => {
    const raw = parseInt(e.target.value, 10);
    if (Number.isNaN(raw)) {
      setQuestionCount(1);
      return;
    }
    setQuestionCount(Math.max(1, Math.min(raw, maxAvailable)));
  };

  const handleStart = () => {
    if (!selectedConcept) return;
    onStartQuiz(selectedConcept.id, clampedCount);
  };

  return (
    <div className="home-view">
      {/* Üst Özet İstatistik Kartları */}
      <section className="hero-panel" aria-label="Genel özet">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <Sparkles size={14} />
            <span>TYMM 8. Sınıf · Din Kültürü ve Ahlak Bilgisi</span>
          </div>
          <h1 className="hero-title">Kavramları Öğren, Rastgele Sorularla Pekiştir</h1>
          <p className="hero-subtitle">
            İstediğin kavramı seç, açıklamasını incele, çözeceğin soru sayısını belirle ve anında
            açıklamalı geri dönütle LGS’ye hazırlan.
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon stat-icon-teal" aria-hidden="true">
              <Layers size={18} />
            </div>
            <div className="stat-body">
              <span className="stat-value">{stats.totalConcepts}</span>
              <span className="stat-label">Toplam Kavram</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-amber" aria-hidden="true">
              <BookOpen size={18} />
            </div>
            <div className="stat-body">
              <span className="stat-value">{stats.totalQuestions}</span>
              <span className="stat-label">Toplam Soru</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-emerald" aria-hidden="true">
              <CheckCircle2 size={18} />
            </div>
            <div className="stat-body">
              <span className="stat-value">
                {stats.studiedCount}
                <small>/{stats.totalConcepts}</small>
              </span>
              <span className="stat-label">Çalışılan Kavram</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon stat-icon-indigo" aria-hidden="true">
              <Target size={18} />
            </div>
            <div className="stat-body">
              <span className="stat-value">{stats.totalSolved}</span>
              <span className="stat-label">Çözülen Soru</span>
            </div>
          </div>
        </div>
      </section>

      {/* Arama ve Ünite Filtreleri */}
      <section className="filter-bar" aria-label="Filtreler">
        <div className="search-box">
          <Search size={18} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            className="search-input"
            placeholder="Kavram veya ünite ara (örn: tevekkül, zekât, istişare)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Kavram ara"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearchQuery('')}
              aria-label="Aramayı temizle"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="unit-chips" role="tablist" aria-label="Ünite filtresi">
          <button
            type="button"
            role="tab"
            aria-selected={selectedUnitId === 0}
            className={`chip ${selectedUnitId === 0 ? 'chip-active' : ''}`}
            onClick={() => setSelectedUnitId(0)}
          >
            Tümü ({concepts.length})
          </button>
          {UNITS.map((unit) => {
            const count = concepts.filter((c) => c.unitId === unit.id).length;
            const isActive = selectedUnitId === unit.id;
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`chip ${isActive ? 'chip-active' : ''}`}
                style={
                  isActive
                    ? { backgroundColor: unit.color, borderColor: unit.color, color: '#fff' }
                    : undefined
                }
                onClick={() => setSelectedUnitId(unit.id)}
              >
                <span
                  className="chip-dot"
                  style={{ backgroundColor: isActive ? '#fff' : unit.color }}
                  aria-hidden="true"
                />
                <span>
                  {unit.shortTitle}: {unit.title} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Kavram Listesi */}
      <section className="concepts-section" aria-label="Kavramlar">
        <div className="section-header">
          <h2 className="section-title">
            Kavramlar <span className="section-count">({filteredConcepts.length})</span>
          </h2>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenHistory}>
            <History size={16} />
            <span>Geçmiş Analizler</span>
          </button>
        </div>

        {filteredConcepts.length === 0 ? (
          <div className="empty-state">
            <Search size={28} aria-hidden="true" />
            <p>Arama kriterlerine uygun kavram bulunamadı.</p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setSearchQuery('');
                setSelectedUnitId(0);
              }}
            >
              <RotateCcw size={15} />
              <span>Filtreleri Sıfırla</span>
            </button>
          </div>
        ) : (
          <div className="concept-grid">
            {filteredConcepts.map((concept) => {
              const unit = unitMap[concept.unitId];
              const progress = progressMap?.[concept.id];
              const isStudied = Boolean(progress && progress.attempts > 0);
              const isExpanded = expandedId === concept.id;
              const isSelected = selectedConceptId === concept.id;
              const availableCount = questionCounts[concept.id] || 0;

              return (
                <article
                  key={concept.id}
                  className={`concept-card ${isSelected ? 'concept-card-selected' : ''} ${
                    isStudied ? 'concept-card-studied' : ''
                  }`}
                  style={{ '--unit-color': unit?.color || '#0f766e', '--unit-accent': unit?.accent || '#ccfbf1' }}
                >
                  <div className="concept-card-top">
                    <div className="concept-badges">
                      <span
                        className="unit-badge"
                        style={{ backgroundColor: unit?.accent, color: unit?.color }}
                      >
                        {unit?.shortTitle} · {unit?.title}
                      </span>
                      <span className="question-count-badge">{availableCount} soru</span>
                    </div>

                    <h3 className="concept-term">{concept.term}</h3>
                    <p className="concept-subtitle">{concept.subtitle}</p>
                  </div>

                  {/* Çalışılma Durumu Notu */}
                  {isStudied && (
                    <div className="studied-note" role="status">
                      <div className="studied-note-main">
                        <CheckCircle2 size={15} className="studied-icon" aria-hidden="true" />
                        <span>
                          <strong>Çalışıldı</strong> · {progress.attempts} kez · Son:{' '}
                          <strong>%{progress.lastAccuracy}</strong> · En iyi:{' '}
                          <strong>%{progress.bestAccuracy}</strong>
                          {progress.lastStudiedAt && (
                            <span className="studied-date">
                              {' '}
                              · {formatShortDate(progress.lastStudiedAt)}
                            </span>
                          )}
                        </span>
                      </div>
                      {progress.lastSessionId && (
                        <button
                          type="button"
                          className="text-link-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenLastAnalysis(progress.lastSessionId);
                          }}
                        >
                          Son Analizi Gör
                        </button>
                      )}
                    </div>
                  )}

                  {/* Genişletilebilir Açıklama */}
                  {isExpanded && (
                    <div className="concept-details">
                      <p className="concept-definition">{concept.definition}</p>
                      {Array.isArray(concept.keyPoints) && concept.keyPoints.length > 0 && (
                        <ul className="concept-keypoints">
                          {concept.keyPoints.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      )}
                      {concept.reference && (
                        <div className="concept-reference">{concept.reference}</div>
                      )}
                    </div>
                  )}

                  {/* Kart Aksiyonları */}
                  <div className="concept-card-actions">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setExpandedId(isExpanded ? null : concept.id)}
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      <span>{isExpanded ? 'Açıklamayı Gizle' : 'Açıklamayı Gör'}</span>
                    </button>

                    <button
                      type="button"
                      className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => handleSelectConcept(concept.id)}
                      disabled={availableCount === 0}
                    >
                      <Play size={15} />
                      <span>{isSelected ? 'Seçildi' : 'Soru Çöz'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Seçili Kavram İçin Alt/Sticky Başlatma Paneli */}
      {selectedConcept && (
        <div className="launch-dock-backdrop">
          <div className="launch-dock" role="region" aria-label="Test başlatma paneli">
            <div className="launch-dock-header">
              <div>
                <span className="launch-dock-eyebrow">Seçili Kavram</span>
                <h3 className="launch-dock-title">{selectedConcept.term}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedConceptId(null)}
                aria-label="Seçimi kapat"
              >
                <X size={18} />
              </button>
            </div>

            <div className="launch-dock-controls">
              <div className="count-selector-group">
                <span className="count-label">
                  Ekrana gelecek soru sayısı:{' '}
                  <strong>
                    {clampedCount} / {maxAvailable}
                  </strong>
                </span>
                <div className="preset-row" role="group" aria-label="Hazır soru sayıları">
                  {PRESET_COUNTS.filter((n) => n <= maxAvailable).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`preset-btn ${clampedCount === n ? 'preset-btn-active' : ''}`}
                      onClick={() => setQuestionCount(n)}
                    >
                      {n}
                    </button>
                  ))}
                  {!PRESET_COUNTS.includes(maxAvailable) && (
                    <button
                      type="button"
                      className={`preset-btn ${clampedCount === maxAvailable ? 'preset-btn-active' : ''}`}
                      onClick={() => setQuestionCount(maxAvailable)}
                    >
                      Tümü ({maxAvailable})
                    </button>
                  )}
                </div>

                <div className="slider-row">
                  <input
                    type="range"
                    min={1}
                    max={maxAvailable}
                    value={clampedCount}
                    onChange={(e) => setQuestionCount(Number(e.target.value))}
                    aria-label="Özel soru sayısı kaydırıcı"
                    className="count-slider"
                  />
                  <input
                    type="number"
                    min={1}
                    max={maxAvailable}
                    value={clampedCount}
                    onChange={handleCountInputChange}
                    aria-label="Özel soru sayısı"
                    className="count-number-input"
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-lg launch-btn"
                onClick={handleStart}
              >
                <Play size={18} />
                <span>Rastgele Sorularla Başla ({clampedCount})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
