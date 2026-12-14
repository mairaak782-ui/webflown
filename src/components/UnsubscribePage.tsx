import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { studioConfig } from '../config/studioConfig';

interface UnsubscribePageProps {
  onBackHome: () => void;
}

export function UnsubscribePage({ onBackHome }: UnsubscribePageProps) {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramEmail = params.get('email');
    const paramToken = params.get('token');
    if (paramEmail) setEmail(paramEmail);
    if (paramToken) setToken(paramToken);
  }, []);

  const handleUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() && !token.trim()) {
      setError('Please enter the email address you wish to unsubscribe.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), token: token.trim() }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string; message?: string };

      if (!res.ok || !data.success) {
        setError(data.error || 'Unable to process unsubscribe request.');
        return;
      }

      setDoneMessage(
        data.message || `You have been unsubscribed from ${studioConfig.brand.businessName} updates.`,
      );
    } catch {
      setError('Network error while updating your preferences. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-[80vh] border-b border-[#35231D] bg-[#160D0A] pt-32 pb-24 text-[#F5EFE7]">
      <div className="mx-auto max-w-[640px] px-6 lg:px-10">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              if (window.history.length > 1) {
                window.history.back();
              } else {
                onBackHome();
              }
            }}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-4 py-2 text-xs font-medium tracking-wide text-[#D7AD83] transition-colors hover:border-[#F15A24] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#35231D] bg-[#24130F] px-4 py-2 text-xs font-medium tracking-wide text-[#FFFFFF] transition-colors hover:border-[#F15A24]"
          >
            <span>Forward: Home</span>
            <ArrowRight className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 rounded-2xl border border-[#35231D] bg-[#24130F] p-8 sm:p-10">
          <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#F15A24] uppercase">
            {studioConfig.brand.wordmark}
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#FFFFFF] sm:text-4xl">
            Manage Update Preferences
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#D7AD83]">
            Enter your email address below to unsubscribe from {studioConfig.brand.businessName}{' '}
            updates.
          </p>

          {doneMessage ? (
            <div
              role="status"
              className="mt-8 flex items-start gap-3 rounded-xl border border-[#F15A24]/45 bg-[#160D0A] p-5 text-sm text-[#FFFFFF]"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F15A24]" />
              <span>{doneMessage}</span>
            </div>
          ) : (
            <form onSubmit={handleUnsubscribe} noValidate className="mt-8 space-y-5">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-950/35 p-3.5 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="unsubscribe-email"
                  className="block font-mono text-[11px] font-medium tracking-[0.14em] text-[#D7AD83] uppercase"
                >
                  Email Address
                </label>
                <input
                  id="unsubscribe-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#35231D] bg-[#160D0A] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#D7AD83]/45 focus:border-[#F15A24] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#F15A24] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FFFFFF] transition-colors hover:bg-[#d84c1a] disabled:opacity-60"
              >
                <span>{submitting ? 'Updating...' : 'Unsubscribe'}</span>
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
