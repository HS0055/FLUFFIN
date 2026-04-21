import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Lock, Mail, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { useAuth } from '../../lib/auth';
import { formatApiError } from '../../lib/api';

export default function AdminLogin() {
  const { user, booted, login } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState('admin@fluffin.com');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  if (booted && user) return <Navigate to="/admin" replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr('');
    try {
      await login(email, password);
      nav('/admin', { replace: true });
    } catch (ex) {
      setErr(formatApiError(ex.response?.data?.detail) || ex.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <div className="absolute -top-32 -left-20 w-[420px] h-[420px] rounded-full blur-3xl bg-pink-500/25" />
        <div className="absolute -bottom-40 -right-24 w-[500px] h-[500px] rounded-full blur-3xl bg-teal-500/20" />
      </div>

      <form
        onSubmit={onSubmit}
        data-testid="admin-login-form"
        className="relative z-10 w-full max-w-md bg-zinc-950/70 border border-pink-500/20 backdrop-blur-xl rounded-3xl p-8 shadow-2xl"
      >
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold tracking-widest uppercase">
            Admin
          </div>
          <h1 className="mt-3 text-3xl font-bold">Fluffin <span className="bg-gradient-to-r from-pink-400 to-teal-300 text-transparent bg-clip-text">Control</span></h1>
          <p className="text-sm text-zinc-400 mt-1">Sign in to generate whale-conversion ad pages.</p>
        </div>

        <label className="text-xs uppercase tracking-widest text-zinc-400">Email</label>
        <div className="relative mt-1 mb-4">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            data-testid="admin-login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="pl-10 bg-black/60 border-zinc-800 focus:border-teal-400 text-white"
            placeholder="admin@fluffin.com"
          />
        </div>

        <label className="text-xs uppercase tracking-widest text-zinc-400">Password</label>
        <div className="relative mt-1 mb-6">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            data-testid="admin-login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="pl-10 bg-black/60 border-zinc-800 focus:border-teal-400 text-white"
            placeholder="••••••••"
          />
        </div>

        {err ? (
          <div data-testid="admin-login-error" className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
            {err}
          </div>
        ) : null}

        <Button
          data-testid="admin-login-submit"
          type="submit"
          disabled={busy}
          className="w-full bg-gradient-to-r from-pink-500 to-teal-400 hover:from-pink-400 hover:to-teal-300 text-black font-bold py-6 transition-all"
        >
          {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign in'}
        </Button>
      </form>
    </div>
  );
}
