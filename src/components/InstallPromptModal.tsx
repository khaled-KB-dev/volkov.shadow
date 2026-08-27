import React, { useState, useEffect } from 'react';
import { Download, Smartphone, Share, PlusSquare, X, Check, Sparkles, ArrowDown } from 'lucide-react';

interface InstallPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InstallPromptModal: React.FC<InstallPromptModalProps> = ({ isOpen, onClose }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>((window as any).__deferredInstallPrompt || null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [isIOS, setIsIOS] = useState<boolean>(false);

  useEffect(() => {
    // Detect iOS
    const isIosDevice = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    setIsIOS(isIosDevice);

    // Listen for beforeinstallprompt
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      (window as any).__deferredInstallPrompt = e;
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Detect if already installed (standalone mode)
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  // When modal opens and deferred prompt is ready, try to prompt directly if possible
  useEffect(() => {
    if (isOpen && deferredPrompt) {
      // Prompt directly
      try {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choice: any) => {
          if (choice.outcome === 'accepted') {
            setIsInstalled(true);
            setDeferredPrompt(null);
            (window as any).__deferredInstallPrompt = null;
            setTimeout(() => onClose(), 1500);
          }
        });
      } catch (err) {
        console.log('Direct prompt err', err);
      }
    }
  }, [isOpen, deferredPrompt]);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
        (window as any).__deferredInstallPrompt = null;
        setTimeout(() => onClose(), 1500);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 text-right animate-fadeIn">
      <div className="bg-slate-900 border-2 border-cyan-500/50 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-18 h-18 rounded-3xl overflow-hidden border-2 border-cyan-400 flex items-center justify-center mx-auto mb-3 shadow-xl shadow-cyan-500/30 bg-slate-950">
            <img 
              src="/coach.jpg" 
              alt="أيقونة تطبيق فولكوف تيم" 
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=200&q=80';
              }}
            />
          </div>
          <h3 className="text-xl font-black text-white font-heading">
            تثبيت تطبيق VOLKOV على هاتفك 📲
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            تمتع بتجربة تطبيق كامل وسريع بدون متصفح لسهولة الوصول اليومي في الجيم.
          </p>
        </div>

        {isInstalled ? (
          <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-4 text-center space-y-2">
            <Check className="w-8 h-8 text-emerald-400 mx-auto" />
            <p className="text-sm font-bold text-emerald-300">التطبيق مثبت بالفعل على جهازك!</p>
            <p className="text-xs text-slate-400">يمكنك فتحه مباشرة من الشاشة الرئيسية لهاتفك.</p>
          </div>
        ) : deferredPrompt ? (
          /* Native Chrome/Android 1-Click Install */
          <div className="space-y-4 text-center">
            <p className="text-xs text-slate-300">
              اضغط على الزر أدناه لتثبيت أيقونة التطبيق مباشرة على شاشتك الرئيسية:
            </p>
            <button
              onClick={handleInstallClick}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-base flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/30 cursor-pointer transition-all active:scale-95"
            >
              <Download className="w-5 h-5" />
              <span>تثبيت التطبيق الآن بنقرة واحدة</span>
            </button>
          </div>
        ) : isIOS ? (
          /* iOS Safari Step-by-Step Guide */
          <div className="space-y-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 text-xs text-slate-200">
            <span className="font-bold text-cyan-400 block text-center mb-2">
              طريقة التثبيت على أجهزة iPhone / iPad (سفاري):
            </span>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">1</span>
              <span>اضغط على زر المشاركة <strong>(Share / <Share className="w-3.5 h-3.5 inline mx-1 text-cyan-400" />)</strong> في شريط متصفح سفاري بالأسفل.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">2</span>
              <span>اختر <strong>«إضافة إلى الصفحة الرئيسية» (Add to Home Screen / <PlusSquare className="w-3.5 h-3.5 inline mx-1 text-cyan-400" />)</strong>.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">3</span>
              <span>اضغط على <strong>«إضافة» (Add)</strong> في أعلى الزاوية.</span>
            </div>
          </div>
        ) : (
          /* General Android / Chrome Manual Guide */
          <div className="space-y-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 text-xs text-slate-200">
            <span className="font-bold text-cyan-400 block text-center mb-2">
              طريقة التثبيت على أجهزة أندرويد والمتصفحات:
            </span>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">1</span>
              <span>اضغط على قائمة المتصفح (الثلاث نقاط <strong>⋮</strong> في أعلى أو أسفل الشاشة).</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center shrink-0">2</span>
              <span>اختر <strong>«تثبيت التطبيق»</strong> أو <strong>«إضافة إلى الشاشة الرئيسية»</strong>.</span>
            </div>
          </div>
        )}

        {/* Close Modal Button */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors cursor-pointer"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
};
