import { useEffect, useRef, useState } from 'react';
import { readVisit } from '../lib/visit';
import { BUDGETS, TIMELINES } from '../data/site';

/**
 * The home page's contact section: a sentence the visitor finishes.
 *
 *   "Hi Zenova, I'm [name] from [company]. I'd like help with [chips].
 *    Budget is around [chips]. I'd like to start [chips]. Reach me at [email]."
 *
 * Name, company and email are typed into blanks inside the sentence; everything
 * else is a tap on a chip. The sentence is also what we send: it becomes the
 * `message` of the payload the contact page posts to /api/contact (api/contact.ts
 * emails it through Resend), so nothing server-side changes. Success is shown
 * only once the endpoint confirms it; if the request fails the brief stays on
 * screen with a link that opens it as an email instead.
 *
 * Budget and timing are the visitor's own answers. They are not prices we publish.
 *
 * Used on the home page and on /contact. On /contact, `prefill` reads
 * ?service=<slug> and ?plan=<id> (links from the service pages), so nobody has to
 * retype what they just clicked.
 */

export interface ServiceOption {
  slug: string;
  title: string;
}

const NOT_SURE = 'Not sure yet';
const SEND_TIMEOUT_MS = 15_000;

type Group = 'service' | 'name' | 'email';
type Errors = Partial<Record<Group, string>>;

function BtnLayers({ children }: { children: string }) {
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__chip" aria-hidden="true">
        {/* Paper plane: this is the send button, so it says so. */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="m22 2-7 20-4-9-9-4Z M22 2 11 13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </>
  );
  return (
    <>
      <span className="btn__layer btn__layer--base">{inner}</span>
      <span className="btn__layer btn__layer--fill" aria-hidden="true">
        {inner}
      </span>
      <span className="btn__spinner" aria-hidden="true" />
    </>
  );
}

/** A blank in the sentence. Sized to what is in it, so the line reads as prose. */
function Blank({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  autoComplete,
  bad,
  describedBy,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  bad?: boolean;
  describedBy?: string;
}) {
  return (
    <input
      id={id}
      className={'cs-blank' + (bad ? ' cs-blank--bad' : '')}
      type={type}
      aria-label={label}
      aria-invalid={bad || undefined}
      aria-describedby={describedBy}
      autoComplete={autoComplete}
      placeholder={placeholder}
      value={value}
      size={Math.min(Math.max(value.length, placeholder.length, 4), 30)}
      maxLength={type === 'email' ? 200 : 120}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function Chips({
  label,
  options,
  isOn,
  onToggle,
  firstId,
  bad,
}: {
  label: string;
  options: string[];
  isOn: (o: string) => boolean;
  onToggle: (o: string) => void;
  /** id for the first chip, so a validation error has something to focus. */
  firstId?: string;
  bad?: boolean;
}) {
  return (
    <div className={'cs-chips' + (bad ? ' cs-chips--bad' : '')} role="group" aria-label={label}>
      {options.map((o, i) => (
        <button
          key={o}
          id={i === 0 ? firstId : undefined}
          type="button"
          className="cs-chip"
          aria-pressed={isOn(o)}
          onClick={() => onToggle(o)}
        >
          <span className="cs-chip__tick" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path
                d="m5 12.5 4.5 4.5L19 7.5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {o}
        </button>
      ))}
    </div>
  );
}

export default function ContactBuilder({
  to,
  endpoint,
  services,
  prefill = false,
  plans = {},
}: {
  to: string;
  /** Where to POST the brief. Empty falls back to a mailto hand-off. */
  endpoint: string;
  services: ServiceOption[];
  /** Pre-fill from ?service= and ?plan= in the URL. */
  prefill?: boolean;
  /** scope option id → "Growth site (Web Development)" */
  plans?: Record<string, string>;
}) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [note, setNote] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  /** The scope option they came from, as written into the note. */
  const [plan, setPlan] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // Honeypot, and when the section appeared. Bots fill the one and submit
  // instantly; the endpoint drops both.
  const trap = useRef<HTMLInputElement>(null);
  const shownAt = useRef(Date.now());

  // After mount, so the server and first client render match.
  useEffect(() => {
    if (!prefill) return;
    const q = new URLSearchParams(window.location.search);
    const match = services.find((s) => s.slug === q.get('service'));
    if (match) setPicked([match.title]);
    const chosen = plans[q.get('plan') ?? ''];
    if (chosen) {
      setPlan(chosen);
      setNote(`Scope option: ${chosen}`);
      setNoteOpen(true);
    }
  }, [prefill, services, plans]);

  const serviceOptions = [...services.map((s) => s.title), NOT_SURE];

  const toggleService = (o: string) => {
    setErrors((e) => ({ ...e, service: undefined }));
    setPicked((cur) => {
      if (o === NOT_SURE) return cur.includes(o) ? [] : [o];
      const rest = cur.filter((x) => x !== NOT_SURE);
      return rest.includes(o) ? rest.filter((x) => x !== o) : [...rest, o];
    });
  };
  // Budget and timing are single choices that can be un-picked with a second tap.
  const pickOne = (set: (v: string) => void, cur: string) => (o: string) => set(cur === o ? '' : o);

  const service = picked.join(', ');
  const first = name.trim().split(/\s+/)[0];

  /** The sentence the visitor built, as plain text for the email. */
  const message = [
    `Hi Zenova, I'm ${name.trim()}${company.trim() ? ' from ' + company.trim() : ''}.`,
    `I'd like help with: ${service}.`,
    budget ? `Budget: ${budget}.` : null,
    timeline ? `Start: ${timeline}.` : null,
    `Reach me at ${email.trim()}.`,
    note.trim() ? '\n' + note.trim() : null,
  ]
    .filter((l) => l !== null)
    .join('\n');

  function validate(): Errors {
    const found: Errors = {};
    if (!picked.length) found.service = 'Pick at least one, or "Not sure yet".';
    if (!name.trim()) found.name = 'Tell us your name.';
    if (!email.trim()) found.email = 'We need an address to reply to.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) found.email = 'That address does not look right.';
    return found;
  }

  function mailtoHref() {
    return (
      'mailto:' +
      to +
      '?subject=' +
      encodeURIComponent('New project enquiry from ' + name.trim()) +
      '&body=' +
      encodeURIComponent(message)
    );
  }

  async function send() {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          service,
          // Theirs to delete from the note, and then we do not send it either.
          plan: plan && note.includes(plan) ? plan : '',
          budget,
          timeline,
          message,
          page: window.location.href,
          visit: readVisit(),
          website: trap.current?.value ?? '',
          elapsedMs: Date.now() - shownAt.current,
        }),
        signal: abort.signal,
      });
      const reply = await res.json();
      if (!res.ok || !reply?.ok) throw new Error('rejected');
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  }

  function submit() {
    if (status === 'sending') return;
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      // Document order: the service chips come first, then name, then email.
      const target = found.service ? 'cs-service' : found.name ? 'cs-name' : 'cs-email';
      document.getElementById(target)?.focus();
      return;
    }
    setStatus('sending');
    if (endpoint) {
      void send();
    } else {
      window.location.href = mailtoHref();
      setTimeout(() => setStatus('sent'), 700);
    }
  }

  function reset() {
    setName('');
    setCompany('');
    setEmail('');
    setPicked([]);
    setBudget('');
    setTimeline('');
    setNote('');
    setNoteOpen(false);
    setPlan('');
    setErrors({});
    setStatus('idle');
    shownAt.current = Date.now();
  }

  if (status === 'sent') {
    return (
      <div className="cs-sent" role="status">
        <div className="cs-sent__badge" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {endpoint ? (
          <>
            <h3 className="cs-sent__title">Sent. Thanks, {first}.</h3>
            <p className="cs-sent__body">
              We will reply to {email.trim()} within one working day.
            </p>
          </>
        ) : (
          <>
            <h3 className="cs-sent__title">Your mail app should be open.</h3>
            <p className="cs-sent__body">
              Send the email it drafted. If nothing opened, write to{' '}
              <a href={'mailto:' + to}>{to}</a>.
            </p>
          </>
        )}
        <button type="button" className="btn btn--secondary btn--sm" onClick={reset}>
          <span className="btn__layer btn__layer--base">
            <span className="btn__label">Write another</span>
          </span>
          <span className="btn__layer btn__layer--fill" aria-hidden="true">
            <span className="btn__label">Write another</span>
          </span>
        </button>
      </div>
    );
  }

  // Progress through the six blanks, for the thin bar and the "n of 6" label.
  const done = [name.trim(), company.trim(), email.trim(), picked.length ? 'x' : '', budget, timeline].filter(Boolean).length;

  return (
    <form
      className="cs-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="cs-progress" aria-hidden="true">
        <span className="cs-progress__label">{done} of 6 filled</span>
        <span className="cs-progress__track">
          <span className="cs-progress__bar" style={{ transform: `scaleX(${done / 6})` }} />
        </span>
      </div>

      <p className="cs-line">
        Hi Zenova, I’m{' '}
        <Blank
          id="cs-name"
          label="Your name"
          placeholder="your name"
          value={name}
          onChange={(v) => {
            setName(v);
            setErrors((e) => ({ ...e, name: undefined }));
          }}
          autoComplete="name"
          bad={Boolean(errors.name)}
          describedBy={errors.name ? 'cs-err-name' : undefined}
        />{' '}
        from{' '}
        <Blank
          id="cs-company"
          label="Your company (optional)"
          placeholder="company, if any"
          value={company}
          onChange={setCompany}
          autoComplete="organization"
        />
        .
      </p>

      <div className="cs-ask">
        <p className="cs-line" id="cs-q-service">
          I’d like help with
        </p>
        <Chips
          label="What you need help with"
          options={serviceOptions}
          isOn={(o) => picked.includes(o)}
          onToggle={toggleService}
          firstId="cs-service"
          bad={Boolean(errors.service)}
        />
      </div>

      <div className="cs-ask">
        <p className="cs-line">Budget is around</p>
        <Chips
          label="Your budget"
          options={BUDGETS}
          isOn={(o) => budget === o}
          onToggle={pickOne(setBudget, budget)}
        />
      </div>

      <div className="cs-ask">
        <p className="cs-line">I’d like to start</p>
        <Chips
          label="When you would like to start"
          options={TIMELINES}
          isOn={(o) => timeline === o}
          onToggle={pickOne(setTimeline, timeline)}
        />
      </div>

      <p className="cs-line">
        You can reach me at{' '}
        <Blank
          id="cs-email"
          label="Your email"
          placeholder="you@company.com"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(v) => {
            setEmail(v);
            setErrors((e) => ({ ...e, email: undefined }));
          }}
          bad={Boolean(errors.email)}
          describedBy={errors.email ? 'cs-err-email' : undefined}
        />
        .
      </p>

      {noteOpen && (
        <div className="cs-note">
          <label htmlFor="cs-note" className="cs-note__label">
            Anything else we should know?
          </label>
          <textarea
            id="cs-note"
            className="cs-note__input"
            rows={3}
            maxLength={2000}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="A link, a deadline, the problem in a sentence…"
          />
        </div>
      )}

      {/* Honeypot: off-screen rather than display:none, which some bots skip. */}
      <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cs-hp" />

      <div className="cs-errors" aria-live="polite">
        {errors.service && (
          <p id="cs-err-service">{errors.service}</p>
        )}
        {errors.name && <p id="cs-err-name">{errors.name}</p>}
        {errors.email && <p id="cs-err-email">{errors.email}</p>}
        {status === 'error' && (
          <p className="cs-alert">
            That did not go through, and your brief is still here. You can try again or{' '}
            <a href={mailtoHref()}>send it by email instead</a>.
          </p>
        )}
      </div>

      <div className="cs-actions">
        <button
          type="submit"
          className="btn btn--primary btn--chip btn--send"
          data-loading={status === 'sending' ? '' : undefined}
          aria-busy={status === 'sending' || undefined}
          disabled={status === 'sending'}
        >
          <BtnLayers>{status === 'sending' ? 'Sending…' : 'Send it'}</BtnLayers>
        </button>
        {!noteOpen && (
          <button type="button" className="cs-add" onClick={() => setNoteOpen(true)}>
            <span aria-hidden="true">+</span> Add a note
          </button>
        )}
      </div>
    </form>
  );
}
