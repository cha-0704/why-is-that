import { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallBanner() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Suppress completely when already running as an installed standalone app
  if (isInstalled) {
    return null;
  }

  return (
    <>
      <section className="bg-[#FAF7FE] border border-[#E7DFF5] rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-white border border-[#E6DDF5] text-[#6F63B8] flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#382D3B]">
              마음콩콩을 홈 화면에 앱으로 설치해 보세요
            </p>
            <p className="text-xs text-[#6E627C]">
              인터넷이 잠깐 끊겨도 오늘의 할 일과 행동발달 가이드를 앱처럼 바로 열 수 있어요.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (isInstallable) {
              void install();
            } else {
              setShowGuideModal(true);
            }
          }}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#6F63B8] hover:bg-[#5B4FA4] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          {isInstallable ? '앱 설치하기' : isIOS ? 'iPhone에 앱 설치' : '앱 설치 안내'}
        </button>
      </section>

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#382D3B]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="relative w-full max-w-sm bg-[#FFFDF9] border border-[#EAE0EC] rounded-3xl p-6 space-y-4 shadow-xl animate-pop-settle">
            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              aria-label="설치 안내 닫기"
              className="absolute top-4 right-4 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#7D6C80] hover:bg-[#FAF1F6]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <h3
              id="pwa-guide-title"
              className="font-display text-xl text-[#382D3B] pr-8"
            >
              홈 화면에 마음콩콩 앱 설치하기
            </h3>

            {isIOS ? (
              <ol className="space-y-2 text-sm text-[#584C5E] leading-relaxed">
                <li>1. Safari 하단의 <strong>공유(네모 위 화살표)</strong> 버튼을 눌러 주세요.</li>
                <li>2. 메뉴를 아래로 내려 <strong>홈 화면에 추가</strong>를 선택해 주세요.</li>
                <li>3. 오른쪽 위 <strong>추가</strong>를 누르면 일반 앱처럼 바로 실행돼요.</li>
              </ol>
            ) : (
              <ol className="space-y-2 text-sm text-[#584C5E] leading-relaxed">
                <li>1. 브라우저 주소창 오른쪽의 <strong>앱 설치</strong> 아이콘 또는 메뉴(⋮)를 눌러 주세요.</li>
                <li>2. <strong>홈 화면에 추가</strong> 또는 <strong>마음콩콩 설치</strong>를 선택해 주세요.</li>
                <li>3. 설치 후 바탕화면이나 홈 화면에서 오프라인으로도 사용할 수 있어요.</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full min-h-[44px] rounded-2xl bg-[#6F63B8] hover:bg-[#5B4FA4] text-white text-sm font-semibold transition-colors"
            >
              확인했어요
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineNotice() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 left-4 z-40 flex items-center gap-2 rounded-2xl bg-[#5C4B3B] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>오프라인 모드 · 저장된 데이터로 정상 사용 중이에요</span>
    </div>
  );
}
