const DB_NAME = 'lgs-dikab-tymm-db';
const DB_VERSION = 1;
const SEED_VERSION_KEY = 'lgs_dikab_seed_version';
export const CURRENT_SEED_VERSION = '2026.2';

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains('concepts')) {
        const conceptStore = db.createObjectStore('concepts', { keyPath: 'id' });
        conceptStore.createIndex('unitId', 'unitId', { unique: false });
      }

      if (!db.objectStoreNames.contains('questions')) {
        const questionStore = db.createObjectStore('questions', { keyPath: 'id' });
        questionStore.createIndex('conceptId', 'conceptId', { unique: false });
        questionStore.createIndex('difficulty', 'difficulty', { unique: false });
      }

      if (!db.objectStoreNames.contains('sessions')) {
        const sessionStore = db.createObjectStore('sessions', { keyPath: 'id' });
        sessionStore.createIndex('conceptId', 'conceptId', { unique: false });
        sessionStore.createIndex('completedAt', 'completedAt', { unique: false });
      }

      if (!db.objectStoreNames.contains('conceptProgress')) {
        db.createObjectStore('conceptProgress', { keyPath: 'conceptId' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function runTx(storeNames, mode, executor) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(storeNames, mode);
        let result;
        Promise.resolve(executor(tx))
          .then((val) => {
            result = val;
          })
          .catch(reject);

        tx.oncomplete = () => {
          db.close();
          resolve(result);
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
        tx.onabort = () => {
          db.close();
          reject(tx.error || new Error('IndexedDB transaction aborted'));
        };
      })
  );
}

function reqToPromise(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function ensureSeeded(concepts, questions) {
  const storedVersion = localStorage.getItem(SEED_VERSION_KEY);
  const existingCount = await runTx(['questions'], 'readonly', (tx) =>
    reqToPromise(tx.objectStore('questions').count())
  );

  if (storedVersion === CURRENT_SEED_VERSION && existingCount >= questions.length) {
    return { seeded: false, totalQuestions: existingCount };
  }

  await runTx(['concepts', 'questions'], 'readwrite', (tx) => {
    const cStore = tx.objectStore('concepts');
    const qStore = tx.objectStore('questions');
    cStore.clear();
    qStore.clear();
    concepts.forEach((c) => cStore.put(c));
    questions.forEach((q) => qStore.put(q));
  });

  localStorage.setItem(SEED_VERSION_KEY, CURRENT_SEED_VERSION);
  return { seeded: true, totalQuestions: questions.length };
}

export async function getAllConceptsFromDB() {
  return runTx(['concepts'], 'readonly', (tx) => reqToPromise(tx.objectStore('concepts').getAll()));
}

export async function getQuestionsByConcept(conceptId) {
  return runTx(['questions'], 'readonly', (tx) => {
    const index = tx.objectStore('questions').index('conceptId');
    return reqToPromise(index.getAll(conceptId));
  });
}

export async function getQuestionCountsByConcept() {
  return runTx(['questions'], 'readonly', (tx) => {
    const store = tx.objectStore('questions');
    return reqToPromise(store.getAll()).then((all) => {
      const counts = {};
      for (const q of all) {
        counts[q.conceptId] = (counts[q.conceptId] || 0) + 1;
      }
      return counts;
    });
  });
}

export async function getAllProgressMap() {
  return runTx(['conceptProgress'], 'readonly', (tx) =>
    reqToPromise(tx.objectStore('conceptProgress').getAll()).then((rows) => {
      const map = {};
      for (const row of rows) {
        map[row.conceptId] = row;
      }
      return map;
    })
  );
}

export async function saveSessionAndUpdateProgress(session) {
  return runTx(['sessions', 'conceptProgress'], 'readwrite', async (tx) => {
    const sStore = tx.objectStore('sessions');
    const pStore = tx.objectStore('conceptProgress');

    sStore.put(session);

    const existing = await reqToPromise(pStore.get(session.conceptId));
    const totalAttempts = (existing?.attempts || 0) + 1;
    const totalQuestions = (existing?.totalQuestions || 0) + session.total;
    const totalCorrect = (existing?.totalCorrect || 0) + session.correct;
    const totalWrong = (existing?.totalWrong || 0) + session.wrong;
    const totalBlank = (existing?.totalBlank || 0) + session.blank;
    const bestAccuracy = Math.max(existing?.bestAccuracy || 0, session.accuracy);

    const updated = {
      conceptId: session.conceptId,
      attempts: totalAttempts,
      totalQuestions,
      totalCorrect,
      totalWrong,
      totalBlank,
      lastAccuracy: session.accuracy,
      bestAccuracy,
      lastStudiedAt: session.completedAt,
      lastSessionId: session.id,
      lastQuestionCount: session.total
    };

    pStore.put(updated);
    return updated;
  });
}

export async function getAllSessions() {
  return runTx(['sessions'], 'readonly', (tx) =>
    reqToPromise(tx.objectStore('sessions').getAll()).then((rows) =>
      rows.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
    )
  );
}

export async function getSessionById(id) {
  return runTx(['sessions'], 'readonly', (tx) => reqToPromise(tx.objectStore('sessions').get(id)));
}

export async function deleteSessionById(id) {
  return runTx(['sessions', 'conceptProgress'], 'readwrite', async (tx) => {
    const sStore = tx.objectStore('sessions');
    const pStore = tx.objectStore('conceptProgress');
    const target = await reqToPromise(sStore.get(id));
    if (!target) return null;

    sStore.delete(id);

    const allSessions = await reqToPromise(sStore.index('conceptId').getAll(target.conceptId));
    const remaining = allSessions
      .filter((s) => s.id !== id)
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

    if (remaining.length === 0) {
      pStore.delete(target.conceptId);
    } else {
      const totalQuestions = remaining.reduce((acc, s) => acc + s.total, 0);
      const totalCorrect = remaining.reduce((acc, s) => acc + s.correct, 0);
      const totalWrong = remaining.reduce((acc, s) => acc + s.wrong, 0);
      const totalBlank = remaining.reduce((acc, s) => acc + s.blank, 0);
      const bestAccuracy = Math.max(...remaining.map((s) => s.accuracy));
      const latest = remaining[0];
      pStore.put({
        conceptId: target.conceptId,
        attempts: remaining.length,
        totalQuestions,
        totalCorrect,
        totalWrong,
        totalBlank,
        lastAccuracy: latest.accuracy,
        bestAccuracy,
        lastStudiedAt: latest.completedAt,
        lastSessionId: latest.id,
        lastQuestionCount: latest.total
      });
    }
    return true;
  });
}

export async function clearAllUserData() {
  return runTx(['sessions', 'conceptProgress'], 'readwrite', (tx) => {
    tx.objectStore('sessions').clear();
    tx.objectStore('conceptProgress').clear();
  });
}

export async function exportUserData() {
  const [sessions, progress] = await Promise.all([getAllSessions(), getAllProgressMap()]);
  return {
    app: 'lgs-dikab-tymm',
    version: CURRENT_SEED_VERSION,
    exportedAt: new Date().toISOString(),
    sessions,
    conceptProgress: Object.values(progress)
  };
}

export async function importUserData(payload) {
  if (!payload || payload.app !== 'lgs-dikab-tymm' || !Array.isArray(payload.sessions)) {
    throw new Error('Geçersiz yedek dosyası formatı.');
  }

  return runTx(['sessions', 'conceptProgress'], 'readwrite', (tx) => {
    const sStore = tx.objectStore('sessions');
    const pStore = tx.objectStore('conceptProgress');
    for (const s of payload.sessions) {
      if (s && s.id && s.conceptId && Array.isArray(s.items)) {
        sStore.put(s);
      }
    }
    if (Array.isArray(payload.conceptProgress)) {
      for (const p of payload.conceptProgress) {
        if (p && p.conceptId) {
          pStore.put(p);
        }
      }
    }
  });
}
