import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  Download,
  History,
  Trash2,
  Upload
} from 'lucide-react';
import { exportUserData, importUserData } from '../db/database.js';

function formatDateTime(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'short',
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

export default function HistoryView({
  sessions,
  concepts,
  onSelectSession,
  onDeleteSession,
  onClearAll,
  onDataImported,
  onBack
}) {
  const fileInputRef = useRef(null);
  const [statusMsg, setStatusMsg] = useState(null); // { type: 'success'|'error', text }
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const conceptMap = useMemo(() => {
    const map = {};
    for (const c of concepts) map[c.id] = c;
    return map;
  }, [concepts]);

  const showToast = (type, text) => {
    setStatusMsg({ type, text });
    window.setTimeout(() => {
      setStatusMsg((curr) => (curr?.text === text ? null : curr));
    }, 4000);
  };

  const handleExport = async () => {
    try {
      const payload = await exportUserData();
      const json = JSON.stringify(payload, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dateStr = new Date().toISOString().slice(0, 10);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dkab-lgs-yedek-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('success', 'Yedek dosyası başarıyla indirildi.');
    } catch (err) {
      showToast('error', `Yedekleme başarısız: ${err.message}`);
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      await importUserData(parsed);
      await onDataImported();
      showToast('success', `${parsed.sessions.length} oturum başarıyla geri yüklendi.`);
    } catch (err) {
      showToast('error', `Geri yükleme başarısız: ${err.message}`);
    }
  };

  return (
    <div className="history-view">
      <div className="history-header">
        <div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Ana Sayfa</span>
          </button>
          <h1 className="history-title">Geçmiş Çalışma Analizleri</h1>
          <p className="history-subtitle">
            Toplam <strong>{sessions.length}</strong> kayıtlı oturum (tümü cihazında yerel olarak
            saklanır).
          </p>
        </div>

        <div className="history-toolbar">
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleExport}>
            <Download size={15} />
            <span>JSON Yedekle</span>
          </button>

          <button type="button" className="btn btn-secondary btn-sm" onClick={handleImportClick}>
            <Upload size={15} />
            <span>JSON Geri Yükle</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="visually-hidden"
            aria-label="Yedek JSON dosyası seç"
          />

          {sessions.length > 0 && (
            <button
              type="button"
              className="btn btn-danger-outline btn-sm"
              onClick={() => setConfirmClearAll(true)}
            >
              <Trash2 size={15} />
              <span>Tüm Geçmişi Temizle</span>
            </button>
          )}
        </div>
      </div>

      {statusMsg && (
        <div
          className={`status-banner ${
            statusMsg.type === 'error' ? 'status-banner-error' : 'status-banner-success'
          }`}
          role="status"
        >
          {statusMsg.text}
        </div>
      )}

      {/* Tümünü Sil Onayı */}
      {confirmClearAll && (
        <div className="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="clear-all-title">
          <div className="confirm-dialog">
            <h3 id="clear-all-title">Tüm çalışma geçmişi silinsin mi?</h3>
            <p>
              Bu işlem kayıtlı {sessions.length} oturumu ve tüm kavram ilerleme notlarını kalıcı
              olarak silecek. Dilersen önce <strong>JSON Yedekle</strong> ile kopyasını alabilirsin.
            </p>
            <div className="confirm-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmClearAll(false)}
              >
                Vazgeç
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={async () => {
                  setConfirmClearAll(false);
                  await onClearAll();
                  showToast('success', 'Tüm çalışma geçmişi temizlendi.');
                }}
              >
                Evet, Tümünü Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tekil Silme Onayı */}
      {confirmDeleteId && (
        <div className="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="delete-one-title">
          <div className="confirm-dialog">
            <h3 id="delete-one-title">Bu oturum silinsin mi?</h3>
            <p>Seçtiğin çalışma kaydı kalıcı olarak silinecek ve kavram özeti güncellenecek.</p>
            <div className="confirm-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setConfirmDeleteId(null)}
              >
                Vazgeç
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={async () => {
                  const id = confirmDeleteId;
                  setConfirmDeleteId(null);
                  await onDeleteSession(id);
                  showToast('success', 'Oturum silindi.');
                }}
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      )}

      {sessions.length === 0 ? (
        <div className="empty-state">
          <History size={32} aria-hidden="true" />
          <p>Henüz tamamlanmış bir çalışma oturumun yok.</p>
          <button type="button" className="btn btn-primary" onClick={onBack}>
            İlk Testine Başla
          </button>
        </div>
      ) : (
        <div className="history-list">
          {sessions.map((session) => {
            const concept = conceptMap[session.conceptId];
            const net =
              typeof session.net === 'number'
                ? session.net
                : session.correct - session.wrong / 3;
            const accClass =
              session.accuracy >= 80
                ? 'acc-high'
                : session.accuracy >= 55
                  ? 'acc-mid'
                  : 'acc-low';

            return (
              <article key={session.id} className="history-card">
                <div
                  className="history-card-clickable"
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectSession(session)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectSession(session);
                    }
                  }}
                >
                  <div className={`history-score-badge ${accClass}`}>
                    <span>%{session.accuracy}</span>
                  </div>

                  <div className="history-card-info">
                    <h3 className="history-card-title">
                      {concept?.term || session.conceptTerm || session.conceptId}
                    </h3>
                    <div className="history-card-meta">
                      <span>
                        <Calendar size={13} aria-hidden="true" />
                        {formatDateTime(session.completedAt)}
                      </span>
                      <span>
                        <Clock size={13} aria-hidden="true" />
                        {formatDuration(session.durationSeconds)}
                      </span>
                    </div>
                    <div className="history-pills">
                      <span className="pill pill-correct">{session.correct} Doğru</span>
                      <span className="pill pill-wrong">{session.wrong} Yanlış</span>
                      <span className="pill pill-blank">{session.blank} Boş</span>
                      <span className="pill pill-net">{formatNet(net)} Net</span>
                    </div>
                  </div>

                  <div className="history-card-arrow" aria-hidden="true">
                    <ChevronRight size={20} />
                  </div>
                </div>

                <div className="history-card-footer">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm history-delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setConfirmDeleteId(session.id);
                    }}
                    aria-label="Oturumu sil"
                  >
                    <Trash2 size={14} />
                    <span>Sil</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
