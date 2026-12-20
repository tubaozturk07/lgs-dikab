import React, { useCallback, useEffect, useState } from 'react';
import { BookMarked, History, Home } from 'lucide-react';
import { CONCEPTS, getConceptById } from './data/concepts.js';
import { ALL_QUESTIONS } from './data/questionBank.js';
import {
  clearAllUserData,
  deleteSessionById,
  ensureSeeded,
  getAllConceptsFromDB,
  getAllProgressMap,
  getAllSessions,
  getQuestionCountsByConcept,
  getQuestionsByConcept,
  getSessionById,
  saveSessionAndUpdateProgress
} from './db/database.js';
import HomeView from './components/HomeView.jsx';
import QuizView from './components/QuizView.jsx';
import AnalysisView from './components/AnalysisView.jsx';
import HistoryView from './components/HistoryView.jsx';
import InstallPrompt from './components/InstallPrompt.jsx';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateSessionId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sess-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [view, setView] = useState('home'); // 'home' | 'quiz' | 'analysis' | 'history'
  const [concepts, setConcepts] = useState(CONCEPTS);
  const [questionCounts, setQuestionCounts] = useState({});
  const [totalQuestions, setTotalQuestions] = useState(ALL_QUESTIONS.length);
  const [progressMap, setProgressMap] = useState({});
  const [sessions, setSessions] = useState([]);

  // Active quiz state
  const [activeConcept, setActiveConcept] = useState(null);
  const [activeQuestions, setActiveQuestions] = useState([]);

  // Active analysis state
  const [activeSession, setActiveSession] = useState(null);

  const refreshUserState = useCallback(async () => {
    const [nextProgress, nextSessions] = await Promise.all([
      getAllProgressMap(),
      getAllSessions()
    ]);
    setProgressMap(nextProgress);
    setSessions(nextSessions);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        await ensureSeeded(CONCEPTS, ALL_QUESTIONS);
        const [dbConcepts, counts, progress, allSessions] = await Promise.all([
          getAllConceptsFromDB(),
          getQuestionCountsByConcept(),
          getAllProgressMap(),
          getAllSessions()
        ]);

        if (cancelled) return;

        // Preserve canonical order from CONCEPTS
        const orderMap = new Map(CONCEPTS.map((c, idx) => [c.id, idx]));
        const sortedConcepts = (dbConcepts?.length ? dbConcepts : CONCEPTS).sort(
          (a, b) => (orderMap.get(a.id) ?? 99) - (orderMap.get(b.id) ?? 99)
        );

        const total = Object.values(counts).reduce((acc, n) => acc + n, 0);
        setConcepts(sortedConcepts);
        setQuestionCounts(counts);
        setTotalQuestions(total || ALL_QUESTIONS.length);
        setProgressMap(progress);
        setSessions(allSessions);
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || 'Veritabanı başlatılırken bir hata oluştu.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleStartQuiz = useCallback(async (conceptId, requestedCount) => {
    try {
      const pool = await getQuestionsByConcept(conceptId);
      if (!pool || pool.length === 0) {
        setError('Bu kavram için veritabanında soru bulunamadı.');
        return;
      }
      const count = Math.max(1, Math.min(requestedCount, pool.length));
      const picked = shuffleArray(pool).slice(0, count);
      const concept = getConceptById(conceptId) || concepts.find((c) => c.id === conceptId);

      setActiveConcept(concept);
      setActiveQuestions(picked);
      setView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err?.message || 'Sorular yüklenemedi.');
    }
  }, [concepts]);

  const handleFinishQuiz = useCallback(
    async ({ items, durationSeconds }) => {
      const total = items.length;
      const correct = items.filter((i) => i.isCorrect).length;
      const blank = items.filter((i) => i.isBlank).length;
      const wrong = total - correct - blank;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const net = Number((correct - wrong / 3).toFixed(2));

      const session = {
        id: generateSessionId(),
        conceptId: activeConcept?.id,
        conceptTerm: activeConcept?.term,
        total,
        correct,
        wrong,
        blank,
        net,
        accuracy,
        durationSeconds,
        completedAt: new Date().toISOString(),
        items
      };

      try {
        await saveSessionAndUpdateProgress(session);
        await refreshUserState();
      } catch (err) {
        console.error('Oturum kaydedilemedi:', err);
      }

      setActiveSession(session);
      setView('analysis');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeConcept, refreshUserState]
  );

  const handleOpenLastAnalysis = useCallback(async (sessionId) => {
    try {
      const sess = await getSessionById(sessionId);
      if (sess) {
        setActiveSession(sess);
        setView('analysis');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Son analiz açılamadı:', err);
    }
  }, []);

  const handleSelectHistorySession = useCallback((session) => {
    setActiveSession(session);
    setView('analysis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDeleteSession = useCallback(
    async (id) => {
      await deleteSessionById(id);
      if (activeSession?.id === id) {
        setActiveSession(null);
      }
      await refreshUserState();
    },
    [activeSession, refreshUserState]
  );

  const handleClearAll = useCallback(async () => {
    await clearAllUserData();
    setActiveSession(null);
    await refreshUserState();
  }, [refreshUserState]);

  const goHome = useCallback(() => {
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHistory = useCallback(() => {
    setView('history');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner" aria-hidden="true" />
        <p>Kavram ve soru bankası hazırlanıyor…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <h1>Bir sorun oluştu</h1>
        <p>{error}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setError(null);
            window.location.reload();
          }}
        >
          Yeniden Dene
        </button>
      </div>
    );
  }

  const analysisConcept = activeSession
    ? getConceptById(activeSession.conceptId) ||
      concepts.find((c) => c.id === activeSession.conceptId)
    : null;

  return (
    <div className="app-shell">
      {view !== 'quiz' && (
        <header className="app-header">
          <div className="app-header-inner">
            <button type="button" className="brand-btn" onClick={goHome}>
              <span className="brand-mark" aria-hidden="true">
                <BookMarked size={20} />
              </span>
              <span className="brand-text">
                <strong>DKAB 8</strong>
                <small>TYMM · LGS</small>
              </span>
            </button>

            <nav className="header-nav" aria-label="Ana menü">
              <button
                type="button"
                className={`nav-btn ${view === 'home' ? 'nav-btn-active' : ''}`}
                onClick={goHome}
              >
                <Home size={16} />
                <span>Kavramlar</span>
              </button>
              <button
                type="button"
                className={`nav-btn ${view === 'history' ? 'nav-btn-active' : ''}`}
                onClick={goHistory}
              >
                <History size={16} />
                <span>Geçmiş</span>
                {sessions.length > 0 && <span className="nav-badge">{sessions.length}</span>}
              </button>
            </nav>
          </div>
        </header>
      )}

      <main className={`app-main ${view === 'quiz' ? 'app-main-quiz' : ''}`}>
        {view !== 'quiz' && <InstallPrompt />}

        {view === 'home' && (
          <HomeView
            concepts={concepts}
            questionCounts={questionCounts}
            progressMap={progressMap}
            totalQuestions={totalQuestions}
            onStartQuiz={handleStartQuiz}
            onOpenLastAnalysis={handleOpenLastAnalysis}
            onOpenHistory={goHistory}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            concept={activeConcept}
            questions={activeQuestions}
            onFinish={handleFinishQuiz}
            onExit={goHome}
          />
        )}

        {view === 'analysis' && (
          <AnalysisView
            session={activeSession}
            concept={analysisConcept}
            onRetry={handleStartQuiz}
            onOpenHistory={goHistory}
            onGoHome={goHome}
          />
        )}

        {view === 'history' && (
          <HistoryView
            sessions={sessions}
            concepts={concepts}
            onSelectSession={handleSelectHistorySession}
            onDeleteSession={handleDeleteSession}
            onClearAll={handleClearAll}
            onDataImported={refreshUserState}
            onBack={goHome}
          />
        )}
      </main>
    </div>
  );
}
