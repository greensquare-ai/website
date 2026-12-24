import { useEffect, useId, useRef, useState } from 'react';
import { offer } from '../data/offer';
import { EVENTS, trackFrameFree } from '../lib/frameFreeEvents';
import { withBase } from '../lib/paths';

/** A product choice, not a measured figure. Adjust after real traffic. */
const TIMEOUT_MS = 20000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The two lists the site can add an address to. api/subscribe.ts holds the other half. */
const LISTS = {
  frame: {
    button: offer.free.cta,
    note: offer.free.emailExchange,
    sent: offer.free.sent,
    events: { attempt: EVENTS.signupAttempt, success: EVENTS.signupSuccess, error: EVENTS.signupError },
  },
  pro: {
    button: offer.pro.cta,
    note: offer.pro.waitlist.emailExchange,
    sent: offer.pro.waitlist.sent,
    events: { attempt: EVENTS.waitlistAttempt, success: EVENTS.waitlistSuccess, error: EVENTS.waitlistError },
  },
} as const;

export interface Props {
  list?: keyof typeof LISTS;
  /** Fixed identifier for where this form sits, used in analytics. Never user input. */
  location: string;
  dark?: boolean;
  /** One sentence on what the address gets, ahead of the small print. */
  about?: string;
}

type Failure = 'timeout' | 'network' | 'busy' | 'provider';
type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  /** `held` is true when the day's emails are used up and the link goes out tomorrow. */
  | { kind: 'sent'; held: boolean }
  | { kind: 'invalid' }
  | { kind: 'failed'; reason: Failure };

const failureText: Record<Failure, string> = {
  timeout: 'The request took too long and was stopped. Your address is still here: try again.',
  network: 'That didn’t go through. Check your connection and try again.',
  busy: 'We’ve sent all the emails we can today. Try again tomorrow.',
  provider: 'We couldn’t send the email. Try again in a minute.',
};

/**
 * The site's one form. One field. It asks for a link to be emailed, and the reader is on the
 * list only once they open that link and confirm on /confirm/.
 */
export default function EmailCaptureForm({ list = 'frame', location, dark = false, about }: Props) {
  const { button, note, sent, events } = LISTS[list];
  const uid = useId().replace(/:/g, '');
  const inputId = `email-${uid}`;
  const noteId = `email-note-${uid}`;
  const statusId = `email-status-${uid}`;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const inputRef = useRef<HTMLInputElement>(null);
  const trapRef = useRef<HTMLInputElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    if (status.kind === 'sent') sentRef.current?.focus();
    if (status.kind === 'invalid' || status.kind === 'failed') inputRef.current?.focus();
  }, [status.kind]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (inFlight.current) return;
    const address = email.trim();
    if (!EMAIL_PATTERN.test(address)) {
      setStatus({ kind: 'invalid' });
      return;
    }
    inFlight.current = true;
    setStatus({ kind: 'submitting' });
    trackFrameFree(events.attempt, location);

    const fail = (reason: Failure) => {
      trackFrameFree(events.error, location);
      setStatus({ kind: 'failed', reason });
    };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: address, list, website: trapRef.current?.value ?? '' }),
        signal: controller.signal,
      });
      if (res.status === 400) {
        trackFrameFree(events.error, location);
        setStatus({ kind: 'invalid' });
      } else if (res.status === 429) {
        fail('busy');
      } else if (!res.ok) {
        fail('provider');
      } else {
        const { held } = await res.json();
        trackFrameFree(events.success, location);
        setStatus({ kind: 'sent', held: held === true });
      }
    } catch {
      fail(controller.signal.aborted ? 'timeout' : 'network');
    } finally {
      clearTimeout(timer);
      inFlight.current = false;
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="capture-ready" role="status">
        <h3 className="capture-ready__heading" tabIndex={-1} ref={sentRef}>
          {status.held ? 'Your link will arrive tomorrow' : 'Check your inbox'}
        </h3>
        <p className="capture-ready__body">
          {status.held
            ? <>We’ve sent all the emails we can today, so the link to <strong>{email.trim()}</strong> goes out within 24 hours. {sent}</>
            : <>We’ve emailed a link to <strong>{email.trim()}</strong>. {sent}</>}
        </p>
        <p className="capture-ready__meta">
          {status.held ? 'It comes' : 'Nothing after a few minutes? Look in your junk folder. The email comes'} from hello@greensquare.ai.{' '}
          <button type="button" className="capture-ready__again" onClick={() => setStatus({ kind: 'idle' })}>Use another address</button>
        </p>
      </div>
    );
  }

  const submitting = status.kind === 'submitting';
  const message =
    status.kind === 'invalid'
      ? 'Enter a full email address, such as name@company.com.'
      : status.kind === 'failed'
        ? failureText[status.reason]
        : submitting
          ? 'Sending your link…'
          : '';
  const isError = status.kind === 'invalid' || status.kind === 'failed';

  return (
    <form className="capture-form" onSubmit={handleSubmit} noValidate aria-label={button}>
      <label htmlFor={inputId} className="capture-form__label">Email address</label>
      <div className="field-row">
        <input
          ref={inputRef}
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          spellCheck={false}
          inputMode="email"
          placeholder="you@company.com"
          value={email}
          aria-invalid={isError ? true : undefined}
          aria-describedby={`${statusId} ${noteId}`}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className={dark ? 'btn btn-on-dark' : 'btn btn-primary'} type="submit" aria-disabled={submitting} disabled={submitting}>
          <span>{button}</span>
          {list === 'frame' && !submitting ? (
            <svg className="v-arrow" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          ) : null}
          {submitting ? <span className="form-spinner" aria-hidden="true" /> : null}
        </button>
      </div>
      {/* A trap for bots: people never see it, and api/subscribe.ts drops any request that fills it. */}
      <input ref={trapRef} className="capture-form__trap" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p id={statusId} className={`form-status${isError ? ' form-status--error' : ''}`} role="status" aria-live="polite">
        {message}
        {status.kind === 'failed' ? (
          <> If it keeps failing, email <a href="mailto:hello@greensquare.ai">hello@greensquare.ai</a>.</>
        ) : null}
      </p>
      <p id={noteId} className="form-note">
        {about ? `${about} ` : ''}{note} <a href={withBase('/legal/privacy/')}>Privacy policy</a>.
      </p>
    </form>
  );
}
