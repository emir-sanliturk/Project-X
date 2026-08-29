import React, { useState } from 'react';
import { firebaseAuth } from '../../services/firebase';
import { Loader2 } from 'lucide-react';
import { ProjectXLogo } from '../common/ProjectXLogo';

interface LoginViewProps {
  onLoginSuccess: () => void;
  onOpenLegalTab: (tab: 'kvkk' | 'eula' | 'ai') => void;
  onNavigateToLanding?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onOpenLegalTab,
  onNavigateToLanding,
}) => {
  // İlk açılışta direkt Kayıt Ol modunda başlar
  const [isRegisterMode, setIsRegisterMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [loadingProvider, setLoadingProvider] = useState<'credentials' | 'google' | 'apple' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Lütfen e-posta ve şifrenizi girin.');
      return;
    }

    if (isRegisterMode && !acceptedTerms) {
      setErrorMsg('Lütfen Kullanım Şartları ve Gizlilik Politikasını kabul edin.');
      return;
    }

    try {
      setLoadingProvider('credentials');
      await firebaseAuth.signInWithCredentials(email.trim(), password, isRegisterMode ? acceptedTerms : true);
      onLoginSuccess();
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Giriş başarısız oldu. Lütfen bilgilerinizi kontrol edip tekrar deneyin.');
    } finally {
      setLoadingProvider(null);
    }
  };

  const handleSocialLogin = async (provider: 'Google' | 'Apple') => {
    setErrorMsg(null);
    try {
      if (provider === 'Google') {
        setLoadingProvider('google');
        await firebaseAuth.signInWithGoogle(true);
      } else {
        setLoadingProvider('apple');
        await firebaseAuth.signInWithApple(true);
      }
      onLoginSuccess();
    } catch (err) {
      console.error(err);
      setErrorMsg(`${provider} ile giriş yapılırken bir sorun oluştu.`);
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-950 overflow-hidden font-sans text-white">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-gray-950 to-black z-0 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full filter blur-[128px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/30 rounded-full filter blur-[128px] animate-pulse pointer-events-none" />

      {/* Auth Card */}
      <div className="relative z-10 w-full max-w-md p-8 bg-gray-900/80 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl mx-4">
        {/* Brand Header */}
        <div className="mb-8">
          <ProjectXLogo
            size="lg"
            showText={true}
            showSubtitle={true}
            subtitle="Bağlantıların ve Keşiflerin Sanal Evreni"
          />
        </div>

        {/* Social Login Buttons */}
        <div className="space-y-3 mb-6">
          <button
            type="button"
            id="google-login-btn"
            onClick={() => handleSocialLogin('Google')}
            disabled={loadingProvider !== null}
            className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-center gap-3 text-sm font-semibold transition-all active:scale-95 disabled:opacity-50"
          >
            {loadingProvider === 'google' ? (
              <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.7 1 4 3.5 2.2 7.1l3.7 2.8C6.8 7.3 9.2 5 12 5z" />
                <path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h6c-.3 1.4-1 2.5-2.2 3.3l3.6 2.8c2.1-1.9 3.2-4.7 3.2-8.1z" />
                <path fill="#FBBC05" d="M5.9 14.1c-.2-.7-.4-1.4-.4-2.1s.2-1.4.4-2.1L2.2 7.1C1.4 8.6 1 10.2 1 12s.4 3.4 1.2 4.9l3.7-2.8z" />
                <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.8 0-5.2-1.9-6.1-4.5L2.2 17C4 20.5 7.7 23 12 23z" />
              </svg>
            )}
            <span>Google ile Devam Et</span>
          </button>

          <button
            type="button"
            id="apple-login-btn"
            onClick={() => handleSocialLogin('Apple')}
            disabled={loadingProvider !== null}
            className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl flex items-center justify-center gap-3 text-sm font-semibold transition-all active:scale-95 disabled:opacity-50"
          >
            {loadingProvider === 'apple' ? (
              <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
            ) : (
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.33-.79 3.84-.71 1.54.08 2.76.63 3.5 1.61-3.18 1.83-2.65 5.99.38 7.21-.76 1.84-1.78 3.19-2.8 4.06zM12.03 7.25C11.89 4.14 14.54 1.5 17.51 1.5c.2 3.12-2.73 5.98-5.48 5.75z" />
              </svg>
            )}
            <span>Apple ile Devam Et</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex py-2 items-center mb-6">
          <div className="flex-grow border-t border-gray-800" />
          <span className="flex-shrink-0 mx-3 text-[10px] text-gray-500 font-mono uppercase tracking-wider">
            veya e-posta ile
          </span>
          <div className="flex-grow border-t border-gray-800" />
        </div>

        {/* Auth Form */}
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-[11px] font-medium text-gray-400 mb-1 tracking-wider">
              E-POSTA ADRESİ
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="ornek@mail.com"
              className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-gray-400 mb-1 tracking-wider">
              ŞİFRE
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-black/40 border border-gray-800 rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          {isRegisterMode && (
            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                required
                className="mt-0.5 rounded bg-gray-900 border-gray-700 text-cyan-500 focus:ring-0 cursor-pointer accent-cyan-500"
              />
              <label htmlFor="terms" className="text-xs text-gray-400 leading-tight select-none">
                <button
                  type="button"
                  onClick={() => onOpenLegalTab('eula')}
                  className="text-cyan-400 underline hover:text-cyan-300 mr-1"
                >
                  Kullanım Şartları
                </button>
                ve
                <button
                  type="button"
                  onClick={() => onOpenLegalTab('kvkk')}
                  className="text-cyan-400 underline hover:text-cyan-300 ml-1"
                >
                  Gizlilik Politikası
                </button>
                'nı kabul ediyorum.
              </label>
            </div>
          )}

          {errorMsg && (
            <p className="text-xs text-red-400 bg-red-950/40 border border-red-500/30 p-2.5 rounded-xl text-center">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            id="auth-submit-btn"
            disabled={loadingProvider !== null}
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-cyan-500 to-purple-600 font-bold rounded-xl text-sm text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loadingProvider === 'credentials' ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <span>{isRegisterMode ? 'Hesap Oluştur ve Giriş Yap' : 'Giriş Yap'}</span>
            )}
          </button>
        </form>

        {/* Footer Toggle */}
        <div className="text-center mt-6 pt-4 border-t border-gray-800">
          {isRegisterMode ? (
            <p className="text-xs text-gray-400">
              Zaten bir hesabın var mı?
              <button
                type="button"
                onClick={() => {
                  setIsRegisterMode(false);
                  setErrorMsg(null);
                }}
                className="text-cyan-400 font-bold hover:underline ml-1"
              >
                Giriş Yap
              </button>
            </p>
          ) : (
            <p className="text-xs text-gray-400">
              Henüz hesabın yok mu?
              <button
                type="button"
                onClick={() => {
                  setIsRegisterMode(true);
                  setErrorMsg(null);
                }}
                className="text-purple-400 font-bold hover:underline ml-1"
              >
                Hemen Kayıt Ol
              </button>
            </p>
          )}

          {onNavigateToLanding && (
            <button
              type="button"
              onClick={onNavigateToLanding}
              className="mt-4 text-[10px] text-gray-500 hover:text-gray-300 font-mono block mx-auto transition-colors"
            >
              ← Lansman & Tanıtım Sayfası
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
