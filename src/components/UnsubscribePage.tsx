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
    <main className="min-h-[80vh] border-b border-[#33211C] bg-[#0E0908] pt-32 pb-24">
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
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium tracking-wide text-[#FFA03A] transition-colors hover:border-[#FF551A] hover:text-[#FFF8F2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#33211C] bg-[#18100E] px-4 py-2 text-xs font-medium tracking-wide text-[#FFF8F2] transition-colors hover:border-[#FF551A] hover:text-[#FFA03A]"
          >
            <span>Forward: Home</span>
            <ArrowRight className="h-4 w-4 text-[#FF551A]" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 rounded-2xl border border-[#33211C] bg-[#18100E] p-8 sm:p-10">
          <p className="text-xs font-medium tracking-[0.22em] text-[#FFA03A]">
            {studioConfig.brand.wordmark.toUpperCase()}
          </p>
          <h1 className="mt-4 font-editorial text-3xl font-medium text-[#FFF8F2] sm:text-4xl">
            Manage Update Preferences
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#CBB5A8]">
            Enter your email address below to unsubscribe from {studioConfig.brand.businessName}{' '}
            updates.
          </p>

          {doneMessage ? (
            <div
              role="status"
              className="mt-8 flex items-start gap-3 rounded-xl border border-[#FF551A]/45 bg-[#0E0908] p-5 text-sm text-[#FFF8F2]"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FFA03A]" />
              <span>{doneMessage}</span>
            </div>
          ) : (
            <form onSubmit={handleUnsubscribe} noValidate className="mt-8 space-y-5">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/30 p-3.5 text-sm text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="unsubscribe-email"
                  className="block text-xs font-medium tracking-[0.12em] text-[#CBB5A8] uppercase"
                >
                  Email Address
                </label>
                <input
                  id="unsubscribe-email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#33211C] bg-[#0E0908] px-4 py-3 text-sm text-[#FFF8F2] placeholder:text-[#CBB5A8]/55 focus:border-[#FF551A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-full bg-[#FFF8F2] py-2 pr-2.5 pl-5 text-xs font-semibold tracking-wide text-[#0E0908] transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                <span>{submitting ? 'UPDATING...' : 'UNSUBSCRIBE'}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF551A] text-[#FFF8F2]">
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
