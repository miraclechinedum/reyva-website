'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowUpRight, CheckCircle2, LoaderCircle, PlugZap } from 'lucide-react';
import { budgets, projectTypes, timelines } from '@/data/contact';

/**
 * Project enquiry form.
 *
 * There is no backend: submissions are POSTed from the browser to a hosted
 * form service (e.g. Formspree) whose PUBLIC endpoint is supplied at build time
 * via NEXT_PUBLIC_FORMSPREE_ENDPOINT. If it is missing, the form never claims
 * to have sent anything — it explains that the integration is not connected.
 */

const ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || '';
const isEndpointValid = /^https:\/\/\S+$/.test(ENDPOINT);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialValues = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  budget: '',
  timeline: '',
  details: ''
};

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const details = values.details.trim();

  if (!name) errors.name = 'Please tell us your name.';
  else if (name.length < 2) errors.name = 'Your name looks a little short.';

  if (!email) errors.email = 'We need an email address to reply to you.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address, like you@company.com.';

  if (values.company.trim().length > 120) errors.company = 'Please keep this under 120 characters.';
  if (!values.projectType) errors.projectType = 'Choose the option closest to your project.';
  if (!values.budget) errors.budget = 'Choose an estimated budget — “Not sure yet” is fine.';
  if (!values.timeline) errors.timeline = 'Choose a rough timeline — “Flexible” is fine.';

  if (!details) errors.details = 'Tell us a little about the project.';
  else if (details.length < 30) errors.details = `A few more words would help us (${details.length}/30 characters minimum).`;
  else if (details.length > 5000) errors.details = 'Please keep this under 5,000 characters.';

  return errors;
}

const fieldOrder = ['name', 'email', 'company', 'projectType', 'budget', 'timeline', 'details'];

export default function ProjectEnquiryForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const formRef = useRef(null);
  const statusRef = useRef(null);

  // Pre-select the project type from links such as /contact/?type=brand
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get('type');
    if (type && projectTypes.some(option => option.value === type)) {
      setValues(current => ({ ...current, projectType: type }));
    }
  }, []);

  const update = event => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
    if (status.state === 'error' || status.state === 'unconfigured') setStatus({ state: 'idle', message: '' });
  };

  const blur = event => {
    const { name } = event.target;
    setTouched(current => ({ ...current, [name]: true }));
    setErrors(validate(values));
  };

  const showError = name => (touched[name] ? errors[name] : undefined);

  const fieldProps = name => ({
    id: `field-${name}`,
    name,
    value: values[name],
    onChange: update,
    onBlur: blur,
    'aria-invalid': showError(name) ? true : undefined,
    'aria-describedby': showError(name) ? `error-${name}` : undefined
  });

  const focusStatus = () => window.requestAnimationFrame(() => statusRef.current?.focus());

  const submit = async event => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map(name => [name, true])));

    const firstInvalid = fieldOrder.find(name => found[name]);
    if (firstInvalid) {
      setStatus({ state: 'invalid', message: 'Please check the highlighted fields.' });
      formRef.current?.querySelector(`#field-${firstInvalid}`)?.focus();
      return;
    }

    if (!isEndpointValid) {
      setStatus({
        state: 'unconfigured',
        message:
          'Your enquiry has NOT been sent: this form is not yet connected to an inbox. The site owner needs to set NEXT_PUBLIC_FORMSPREE_ENDPOINT and rebuild before launch.'
      });
      focusStatus();
      return;
    }

    const data = new FormData(formRef.current);
    const label = (list, value) => list.find(option => option.value === value)?.label || value;
    data.set('projectType', label(projectTypes, values.projectType));
    data.set('budget', label(budgets, values.budget));
    data.set('timeline', label(timelines, values.timeline));
    data.set('_subject', `New project enquiry — ${values.name.trim()}`);

    setStatus({ state: 'sending', message: 'Sending your enquiry…' });

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });

      if (response.ok) {
        setValues(initialValues);
        setTouched({});
        setErrors({});
        setStatus({
          state: 'success',
          message: 'Thank you — your enquiry has been sent. We’ll read it properly and get back to you by email.'
        });
      } else {
        let detail = '';
        try {
          const body = await response.json();
          detail = Array.isArray(body?.errors) ? body.errors.map(error => error.message).join(' ') : '';
        } catch {
          // Non-JSON error body: fall back to the generic message.
        }
        setStatus({
          state: 'error',
          message: `Sorry — your enquiry could not be sent${detail ? `: ${detail}` : '.'} Please try again in a moment.`
        });
      }
    } catch {
      setStatus({
        state: 'error',
        message: 'Sorry — we couldn’t reach the form service. Please check your connection and try again.'
      });
    }
    focusStatus();
  };

  const sending = status.state === 'sending';
  const StatusIcon =
    status.state === 'success'
      ? CheckCircle2
      : status.state === 'sending'
        ? LoaderCircle
        : status.state === 'unconfigured'
          ? PlugZap
          : AlertTriangle;

  const renderError = name =>
    showError(name) ? (
      <span className="field-error" id={`error-${name}`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <form ref={formRef} className="project-form" onSubmit={submit} noValidate aria-describedby="form-intro">
      <div className="form-heading">
        <span>START A PROJECT</span>
        <span>WE&apos;LL TAKE IT FROM HERE ↘</span>
      </div>

      {!isEndpointValid ? (
        <div className="form-setup-notice" role="note">
          <PlugZap aria-hidden="true" strokeWidth={1.6} />
          <p>
            <strong>Form not connected yet.</strong> This enquiry form needs a hosted form endpoint before launch. Set{' '}
            <code>NEXT_PUBLIC_FORMSPREE_ENDPOINT</code> and rebuild — see README.md. Until then, nothing you enter
            here will be sent.
          </p>
        </div>
      ) : null}

      <p id="form-intro" className="form-intro">
        Fields marked <i aria-hidden="true">*</i>
        <span className="visually-hidden">with an asterisk</span> are required.
      </p>

      <div className="form-row">
        <div className={`field ${showError('name') ? 'has-error' : ''}`}>
          <label htmlFor="field-name">
            Full name <i aria-hidden="true">*</i>
          </label>
          <input type="text" autoComplete="name" placeholder="What should we call you?" required {...fieldProps('name')} />
          {renderError('name')}
        </div>
        <div className={`field ${showError('email') ? 'has-error' : ''}`}>
          <label htmlFor="field-email">
            Email address <i aria-hidden="true">*</i>
          </label>
          <input type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" required {...fieldProps('email')} />
          {renderError('email')}
        </div>
      </div>

      <div className={`field ${showError('company') ? 'has-error' : ''}`}>
        <label htmlFor="field-company">
          Company / organisation <span className="optional">OPTIONAL</span>
        </label>
        <input type="text" autoComplete="organization" placeholder="Where do you do your thing?" {...fieldProps('company')} />
        {renderError('company')}
      </div>

      <fieldset className={`field choice-field ${showError('projectType') ? 'has-error' : ''}`} aria-describedby={showError('projectType') ? 'error-projectType' : undefined}>
        <legend>
          What do you need a hand with? <i aria-hidden="true">*</i>
        </legend>
        <div className="choice-grid">
          {projectTypes.map(option => (
            <label key={option.value} className="choice">
              <input
                type="radio"
                name="projectType"
                value={option.value}
                checked={values.projectType === option.value}
                onChange={update}
                onBlur={blur}
                required
                id={option.value === projectTypes[0].value ? 'field-projectType' : undefined}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {renderError('projectType')}
      </fieldset>

      <div className="form-row">
        <div className={`field ${showError('budget') ? 'has-error' : ''}`}>
          <label htmlFor="field-budget">
            Estimated budget <i aria-hidden="true">*</i>
          </label>
          <select required {...fieldProps('budget')}>
            <option value="">Choose a range</option>
            {budgets.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {renderError('budget')}
        </div>
        <div className={`field ${showError('timeline') ? 'has-error' : ''}`}>
          <label htmlFor="field-timeline">
            Project timeline <i aria-hidden="true">*</i>
          </label>
          <select required {...fieldProps('timeline')}>
            <option value="">When would you like to start?</option>
            {timelines.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {renderError('timeline')}
        </div>
      </div>

      <div className={`field ${showError('details') ? 'has-error' : ''}`}>
        <label htmlFor="field-details">
          Tell us a little about it <i aria-hidden="true">*</i>
        </label>
        <textarea rows={5} placeholder="The idea, the challenge, the ambition — whatever you know so far." required {...fieldProps('details')} />
        <span className="field-count" aria-hidden="true">
          {values.details.trim().length} / 5000
        </span>
        {renderError('details')}
      </div>

      {/* Honeypot for spam bots (Formspree ignores submissions where it is filled). */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="field-gotcha">Leave this field empty</label>
        <input type="text" id="field-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-bottom">
        <p>By sending this, you&apos;re happy for us to contact you about your enquiry. We won&apos;t use your details for anything else.</p>
        <button className="button button-lime" type="submit" disabled={sending} aria-disabled={sending}>
          <span className="link-label">{sending ? 'Sending…' : 'Send your enquiry'}</span>
          {sending ? (
            <LoaderCircle className="link-icon spin" aria-hidden="true" strokeWidth={1.6} />
          ) : (
            <ArrowUpRight className="link-icon" aria-hidden="true" strokeWidth={1.6} />
          )}
        </button>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        className={`form-status status-${status.state}`}
        role={status.state === 'error' || status.state === 'unconfigured' ? 'alert' : 'status'}
        aria-live="polite"
      >
        {status.message ? (
          <>
            <StatusIcon className={status.state === 'sending' ? 'spin' : ''} aria-hidden="true" strokeWidth={1.6} />
            <span>{status.message}</span>
          </>
        ) : null}
      </div>
    </form>
  );
}
