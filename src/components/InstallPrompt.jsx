import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';

const DISMISS_KEY = 'lgs_dikab_install_dismissed';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showIosTip, setShowIosTip] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    if (isStandalone || dismissed) return;

    const ua = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(ua);
    const isSafari = /safari/.test(ua) && !/crios|fxios|edgios/.test(ua);

    if (isIos && isSafari) {
      setShowIosTip(true);
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowIosTip(false);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setShowIosTip(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setDeferredPrompt(null);
    setShowIosTip(false);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try {
      await deferredPrompt.userChoice;
    } catch {
      // ignore
    }
    setDeferredPrompt(null);
  };

  if (dismissed || (!deferredPrompt && !showIosTip)) {
    return null;
  }

  return (
    <div className="install-banner" role="region" aria-label="Uygulama yükleme önerisi">
      <div className="install-banner-content">
        <div className="install-banner-icon" aria-hidden="true">
          {deferredPrompt ? <Download size={18} /> : <Share size={18} />}
        </div>
        <div className="install-banner-text">
          {deferredPrompt ? (
            <>
              <strong>Çevrimdışı kullanım için yükle</strong>
              <span>Ana ekranına ekleyerek internetsiz de soru çözebilirsin.</span>
            </>
          ) : (
            <>
              <strong>iPhone’da Ana Ekrana Ekle</strong>
              <span>
                Safari’de <strong>Paylaş</strong> simgesine dokunup{' '}
                <strong>Ana Ekrana Ekle</strong> seçeneğini seç.
              </span>
            </>
          )}
        </div>
      </div>

      <div className="install-banner-actions">
        {deferredPrompt && (
          <button type="button" className="btn btn-primary btn-sm" onClick={handleInstall}>
            <Download size={15} />
            <span>Uygulama Olarak Yükle</span>
          </button>
        )}
        <button
          type="button"
          className="icon-btn"
          onClick={handleDismiss}
          aria-label="Kapat"
          title="Kapat"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
