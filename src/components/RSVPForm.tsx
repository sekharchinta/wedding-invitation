import { useId, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2 } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { isSupabaseConfigured, submitRsvp } from '../lib/supabase';

interface FormErrors {
  fullName?: string;
  attending?: string;
  guestCount?: string;
}

export function RSVPForm() {
  const nameId = useId();
  const guestsId = useId();
  const messageId = useId();

  const [fullName, setFullName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no' | ''>('');
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    ok: boolean;
    mode: 'live' | 'demo';
    message: string;
  } | null>(null);

  const guestLimit = Math.max(1, weddingConfig.rsvp.guestLimit);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();

    if (!trimmedName) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = 'Name must be at least 2 characters.';
    }

    if (!attending) {
      nextErrors.attending = 'Please let us know whether you will be able to join us.';
    }

    if (attending === 'yes' && (guestCount < 1 || guestCount > guestLimit)) {
      nextErrors.guestCount = `Please choose between 1 and ${guestLimit} guests.`;
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    setSubmitResult(null);

    const result = await submitRsvp({
      fullName,
      attending: attending === 'yes',
      guestCount: attending === 'yes' ? guestCount : 0,
      message,
      honeypot,
    });

    setSubmitting(false);
    setSubmitResult(result);
  };

  const handleReset = () => {
    setFullName('');
    setAttending('');
    setGuestCount(1);
    setMessage('');
    setErrors({});
    setSubmitResult(null);
  };

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-gold/30 bg-ivory p-6 shadow-[0_12px_36px_-22px_rgba(73,59,50,0.2)] sm:p-10">
      {!isSupabaseConfigured && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-xl border border-gold/45 bg-beige/55 px-4 py-3.5 text-xs leading-relaxed text-body sm:text-sm"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-wine" aria-hidden="true" />
          <div>
            <span className="font-semibold text-wine">Demo Preview Mode:</span>{' '}
            Live database storage is not connected yet. Form validation works, but
            submissions are not saved until Supabase environment variables are
            configured.
          </div>
        </div>
      )}

      {submitResult?.ok ? (
        <div role="status" className="py-6 text-center">
          <span
            className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border ${
              submitResult.mode === 'live'
                ? 'border-sage/40 bg-sage/15 text-sage'
                : 'border-gold/50 bg-beige/60 text-wine'
            }`}
          >
            {submitResult.mode === 'live' ? (
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Info className="h-7 w-7" aria-hidden="true" />
            )}
          </span>
          <h3 className="mt-5 font-serif text-2xl font-medium text-wine sm:text-3xl">
            {submitResult.mode === 'live'
              ? 'RSVP Received'
              : 'Demo Preview Validated'}
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {submitResult.message}
          </p>
          <p className="mt-2 text-xs text-muted">
            Guest: <strong className="font-medium text-body">{fullName.trim()}</strong>{' '}
            •{' '}
            {attending === 'yes'
              ? `Attending (${guestCount} ${guestCount === 1 ? 'guest' : 'guests'})`
              : 'Unable to attend'}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full border border-gold/60 px-6 py-2 text-xs font-medium uppercase tracking-[0.2em] text-wine transition-colors hover:bg-beige/60"
          >
            Submit Another Response
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Honeypot field for automated spam bots */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="website_url">Leave this field empty</label>
            <input
              id="website_url"
              type="text"
              name="website_url"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Full Name */}
          <div>
            <label
              htmlFor={nameId}
              className="block text-xs font-medium uppercase tracking-[0.18em] text-body"
            >
              Full Name <span className="text-wine">*</span>
            </label>
            <input
              id={nameId}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? `${nameId}-error` : undefined}
              className="mt-2 block min-h-[46px] w-full rounded-xl border border-gold/40 bg-ivory px-4 py-2.5 text-base text-body placeholder:text-muted/65 transition-colors focus:border-wine focus:outline-none"
            />
            {errors.fullName && (
              <p
                id={`${nameId}-error`}
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-wine"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* Attendance Status */}
          <fieldset>
            <legend className="block text-xs font-medium uppercase tracking-[0.18em] text-body">
              Will you be attending? <span className="text-wine">*</span>
            </legend>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                className={`flex min-h-[50px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                  attending === 'yes'
                    ? 'border-wine bg-wine/5 text-wine'
                    : 'border-gold/35 bg-ivory text-body hover:border-gold/70'
                }`}
              >
                <input
                  type="radio"
                  name="attending"
                  value="yes"
                  checked={attending === 'yes'}
                  onChange={() => {
                    setAttending('yes');
                    if (errors.attending) {
                      setErrors((prev) => ({ ...prev, attending: undefined }));
                    }
                  }}
                  className="h-4 w-4 accent-wine"
                />
                <span>Joyfully Attending</span>
              </label>

              <label
                className={`flex min-h-[50px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                  attending === 'no'
                    ? 'border-wine bg-wine/5 text-wine'
                    : 'border-gold/35 bg-ivory text-body hover:border-gold/70'
                }`}
              >
                <input
                  type="radio"
                  name="attending"
                  value="no"
                  checked={attending === 'no'}
                  onChange={() => {
                    setAttending('no');
                    if (errors.attending) {
                      setErrors((prev) => ({ ...prev, attending: undefined }));
                    }
                  }}
                  className="h-4 w-4 accent-wine"
                />
                <span>Unable to Attend</span>
              </label>
            </div>
            {errors.attending && (
              <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-wine">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.attending}</span>
              </p>
            )}
          </fieldset>

          {/* Number of Guests (only shown when attending) */}
          {attending === 'yes' && (
            <div>
              <label
                htmlFor={guestsId}
                className="block text-xs font-medium uppercase tracking-[0.18em] text-body"
              >
                Number of Guests (including yourself)
              </label>
              <select
                id={guestsId}
                name="guestCount"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                aria-invalid={Boolean(errors.guestCount)}
                className="mt-2 block min-h-[46px] w-full rounded-xl border border-gold/40 bg-ivory px-4 py-2.5 text-base text-body transition-colors focus:border-wine focus:outline-none"
              >
                {Array.from({ length: guestLimit }, (_, idx) => idx + 1).map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
              {errors.guestCount && (
                <p role="alert" className="mt-1.5 text-xs text-wine">
                  {errors.guestCount}
                </p>
              )}
            </div>
          )}

          {/* Optional Message */}
          <div>
            <label
              htmlFor={messageId}
              className="block text-xs font-medium uppercase tracking-[0.18em] text-body"
            >
              Blessings or Note <span className="font-normal text-muted">(Optional)</span>
            </label>
            <textarea
              id={messageId}
              name="message"
              rows={3}
              maxLength={600}
              placeholder="Share warm wishes, arrival details, or dietary notes..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 block w-full rounded-xl border border-gold/40 bg-ivory px-4 py-3 text-base text-body placeholder:text-muted/65 transition-colors focus:border-wine focus:outline-none"
            />
          </div>

          {submitResult && !submitResult.ok && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-wine/35 bg-wine/5 px-4 py-3 text-sm text-wine"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{submitResult.message}</span>
            </div>
          )}

          <div className="pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-wine px-8 py-3 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-wine-dark disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>
                {submitting
                  ? 'Sending Response...'
                  : isSupabaseConfigured
                    ? 'Confirm RSVP'
                    : 'Preview RSVP Submission'}
              </span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
