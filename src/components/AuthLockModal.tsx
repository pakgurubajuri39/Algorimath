import React, { useState } from 'react';
import { Lock, KeyRound, ShieldAlert } from 'lucide-react';

interface AuthLockModalProps {
  isAuthenticated: boolean;
  onAuthenticate: (password: string) => boolean | Promise<boolean>;
  authError: string | null;
}

export const AuthLockModal: React.FC<AuthLockModalProps> = ({
  isAuthenticated,
  onAuthenticate,
  authError,
}) => {
  const [inputPassword, setInputPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  if (isAuthenticated) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setSubmitting(true);
    try {
      const ok = await onAuthenticate(inputPassword.trim());
      if (!ok) {
        setLocalError(
          'Akses Ditolak. Silakan masukkan password keamanan yang benar untuk menggunakan Algorimath Generator Engine.'
        );
      }
    } catch {
      setLocalError(
        'Akses Ditolak. Silakan masukkan password keamanan yang benar untuk menggunakan Algorimath Generator Engine.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="auth-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in duration-150"
    >
      <div
        id="auth-modal-card"
        className="w-full max-w-md bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden"
      >
        <div className="bg-[#0056B3] px-5 py-4 text-white flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded border border-white/20 text-white">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold tracking-tight">Otentikasi Keamanan Sistem</h2>
            <p className="text-[11px] text-blue-100 font-medium">Algorimath Generator Engine</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <p className="text-xs text-gray-600 leading-relaxed">
            Sistem ini dilindungi protokol otorisasi pendidik. Masukkan kata sandi keamanan untuk mengakses modul lembar kerja berjenjang dan placement test.
          </p>

          {(localError || authError) && (
            <div
              id="auth-error-banner"
              className="p-3 bg-red-50 border border-red-200 rounded text-xs text-red-800 flex items-start gap-2"
            >
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div className="font-medium leading-relaxed">{localError || authError}</div>
            </div>
          )}

          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              Password Keamanan
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="auth-password-input"
                type="password"
                value={inputPassword}
                onChange={(e) => setInputPassword(e.target.value)}
                placeholder="Masukkan kata sandi..."
                required
                className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-[#0056B3] focus:bg-white transition"
              />
            </div>
          </div>

          <button
            id="auth-submit-btn"
            type="submit"
            disabled={submitting || !inputPassword}
            className="w-full py-2 px-4 bg-[#0056B3] hover:bg-[#004494] disabled:bg-gray-300 text-white text-xs font-semibold rounded shadow-xs transition flex items-center justify-center gap-2"
          >
            {submitting ? 'Memverifikasi...' : 'Buka Akses Generator'}
          </button>
        </form>

        <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-200 text-center text-[11px] text-gray-500 font-medium">
          @Copyright by. Pak GuruAI
        </div>
      </div>
    </div>
  );
};
