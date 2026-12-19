import React, { useState, useEffect } from 'react';
import { Download, Share, PlusSquare, X, Check } from 'lucide-react';

interface InstallPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallPromptModal: React.FC<InstallPromptModalProps> = ({ isOpen, onClose }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>((window as any).__deferredInstallPrompt || null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [isIOS, setIsIOS] = useState<boolean>(false);

  useEffect(() => {
    const isIosDevice = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    setIsIOS(isIosDevice);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      (window as any).__deferredInstallPrompt = e;
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsInstalled(true);
          setDeferredPrompt(null);
          (window as any).__deferredInstallPrompt = null;
          setTimeout(() => onClose(), 1200);
        }
      } catch (err) {
        console.error('Install prompt error', err);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 text-right animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-zinc-950 border border-zinc-800 rounded-2xl max-w-md w-full p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 left-4 w-9 h-9 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label="إغلاق"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border border-zinc-700 mx-auto mb-4 bg-zinc-900">
            <img
              src="/coach.jpg"
              alt="VOLKOV.SHADOW"
              className="w-full h-full object-cover grayscale contrast-110"
            />
          </div>
          <h3 className="text-lg font-semibold text-white">تثبيت التطبيق</h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1.5 leading-relaxed">
            أضف المنصة إلى الشاشة الرئيسية لهاتفك للوصول المباشر والعمل دون اتصال.
          </p>
        </div>

        {isInstalled ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-center space-y-2">
            <Check className="w-6 h-6 text-white mx-auto" />
            <p className="text-sm font-medium text-white">التطبيق مثبت على جهازك</p>
            <p className="text-xs text-zinc-400">يمكنك فتحه مباشرة من الشاشة الرئيسية.</p>
          </div>
        ) : deferredPrompt ? (
          <div className="space-y-4 text-center">
            <p className="text-xs text-zinc-400">
              اضغط أدناه لإضافة الأيقونة مباشرة إلى الشاشة الرئيسية:
            </p>
            <button
              onClick={handleInstallClick}
              className="w-full h-11 rounded-lg bg-white text-black hover:bg-zinc-200 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>تثبيت الآن</span>
            </button>
          </div>
        ) : isIOS ? (
          <div className="space-y-3 bg-black p-4 rounded-xl border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
            <span className="font-semibold text-white block mb-2">
              خطوات التثبيت على iPhone و iPad (Safari):
            </span>
            <div className="flex items-start gap-2.5">
              <span className="font-mono-num text-zinc-500 shrink-0">01</span>
              <span>اضغط على زر المشاركة <Share className="w-3.5 h-3.5 inline mx-1 text-zinc-300" /> في أسفل المتصفح.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="font-mono-num text-zinc-500 shrink-0">02</span>
              <span>اختر «إضافة إلى الصفحة الرئيسية» <PlusSquare className="w-3.5 h-3.5 inline mx-1 text-zinc-300" />.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="font-mono-num text-zinc-500 shrink-0">03</span>
              <span>اضغط «إضافة» في أعلى الشاشة لتثبيت الأيقونة.</span>
            </div>
          </div>
        ) : (
          <div className="space-y-3 bg-black p-4 rounded-xl border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
            <span className="font-semibold text-white block mb-2">
              خطوات التثبيت على Android والمتصفحات:
            </span>
            <div className="flex items-start gap-2.5">
              <span className="font-mono-num text-zinc-500 shrink-0">01</span>
              <span>افتح قائمة المتصفح (الثلاث نقاط في أعلى الشاشة).</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="font-mono-num text-zinc-500 shrink-0">02</span>
              <span>اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</span>
            </div>
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-5 w-full h-10 rounded-lg border border-zinc-800 hover:border-zinc-600 text-zinc-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
        >
          إغلاق
        </button>
      </div>
    </div>
  );
};
