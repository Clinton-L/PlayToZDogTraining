import { useEffect, useState } from 'react'
import { ValidationError, useForm } from '@formspree/react'
import { trackAnalyticsEvent } from '../analytics'

const helpOptions = [
  'Puppy Preparation',
  'Puppy Training',
  'Basic Obedience',
  'Manners For Every Day Life',
  'Scent Work',
  'Navigating Adolescent Chaos',
  'Other',
]

function ContactForm() {
  const [state, handleSubmit] = useForm('xkjbqnor')
  const [helpWith, setHelpWith] = useState('')
  const [preferredContact, setPreferredContact] = useState('')

  useEffect(() => {
    if (state.succeeded) {
      trackAnalyticsEvent('contact_form_submit', { preferred_contact: preferredContact })
    }
  }, [preferredContact, state.succeeded])

  if (state.succeeded) {
    return (
      <div className="contact-form-success" role="status" aria-live="polite">
        <h2>Thanks for reaching out!</h2>
        <p>Your enquiry has been sent. I&apos;ll be in touch soon.</p>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input type="hidden" name="_subject" value="New enquiry from Play to Z Dog Training" />
      <label className="contact-honeypot" aria-hidden="true">
        Leave this field empty
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="contact-field">
        Name
        <input type="text" name="name" autoComplete="name" required />
        <ValidationError field="name" errors={state.errors} className="contact-field-error" />
      </label>

      <label className="contact-field">
        Email
        <input type="email" name="email" autoComplete="email" required />
        <ValidationError field="email" errors={state.errors} className="contact-field-error" />
      </label>

      <label className="contact-field">
        Suburb
        <input type="text" name="suburb" autoComplete="address-level2" required />
        <ValidationError field="suburb" errors={state.errors} className="contact-field-error" />
      </label>

      <label className="contact-field">
        Phone number <span className="contact-field-hint">(optional)</span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          required={preferredContact === 'Phone'}
        />
        <ValidationError field="phone" errors={state.errors} className="contact-field-error" />
      </label>

      <label className="contact-field">
        Tell me about your dog
        <span className="contact-field-hint">Their name, age, breed, and anything else you&apos;d like me to know.</span>
        <textarea name="dog_details" rows={4} required />
        <ValidationError field="dog_details" errors={state.errors} className="contact-field-error" />
      </label>

      <fieldset className="contact-choice-group">
        <legend>What would you like help with?</legend>
        <div className="contact-choice-list">
          {helpOptions.map((option, index) => (
            <label className="contact-choice" key={option}>
              <input
                type="radio"
                name="help_with"
                value={option}
                required={index === 0}
                checked={helpWith === option}
                onChange={() => setHelpWith(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {helpWith === 'Other' && (
          <label className="contact-field contact-other-field">
            Tell me what you&apos;d like help with
            <input type="text" name="help_with_other" required />
            <ValidationError field="help_with_other" errors={state.errors} className="contact-field-error" />
          </label>
        )}
        <ValidationError field="help_with" errors={state.errors} className="contact-field-error" />
      </fieldset>

      <label className="contact-field">
        Tell me a little more about what you&apos;re looking for
        <textarea name="looking_for" rows={5} required />
        <ValidationError field="looking_for" errors={state.errors} className="contact-field-error" />
      </label>

      <fieldset className="contact-choice-group">
        <legend>Preferred contact method</legend>
        <div className="contact-choice-list contact-choice-list-inline">
          {['Email', 'Phone'].map((method, index) => (
            <label className="contact-choice" key={method}>
              <input
                type="radio"
                name="preferred_contact"
                value={method}
                required={index === 0}
                checked={preferredContact === method}
                onChange={() => setPreferredContact(method)}
              />
              <span>{method}</span>
            </label>
          ))}
        </div>
        <ValidationError field="preferred_contact" errors={state.errors} className="contact-field-error" />
      </fieldset>

      <ValidationError errors={state.errors} className="contact-form-error" role="alert" />
      <button className="button button-primary contact-submit" type="submit" disabled={state.submitting}>
        {state.submitting ? 'Sending...' : 'Send enquiry'}
      </button>
    </form>
  )
}

function ContactPage() {
  return (
    <section className="inner-page content-width contact-page" aria-labelledby="contact-title">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" /> CONTACT</p>
        <h1 id="contact-title">Good things start<br />with <em>a hello.</em></h1>
        <p className="page-lede">
          Based in Werribee, Play to Z offers in-home dog training to local families and surrounding areas.
          Get in touch to ask a question or check whether your location is covered.
        </p>
      </div>
      <div className="contact-layout">
        <div className="contact-note">
          <nav className="contact-quick-links" aria-label="Contact methods">
            <a
              href="tel:+61401363375"
              aria-label="Call 0401 363 375"
              onClick={() => trackAnalyticsEvent('contact_method_click', { method: 'phone' })}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.91a16 16 0 0 0 6 6l1.28-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69a2 2 0 0 1 1.73 2.04Z" />
              </svg>
            </a>
            <a
              href="mailto:kelsey@playtozdogtraining.com.au"
              aria-label="Email kelsey@playtozdogtraining.com.au"
              onClick={() => trackAnalyticsEvent('contact_method_click', { method: 'email' })}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/play.to.z.dogtraining/"
              aria-label="Visit Play to Z on Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61594495531864"
              aria-label="Visit Play to Z on Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14C16.5 3.05 15.5 3 14.33 3c-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.83V21h3.37Z" />
              </svg>
            </a>
          </nav>
          <h2>Tell me a little about your dog.</h2>
          <p>
            Thinking about training?
            Tell me a little about you and your dog and I'll get back to you soon.
          </p>
          <div className="contact-details">
            <div className="contact-row">
              <span className="contact-label">PHONE</span>
              <a href="tel:+61401363375" onClick={() => trackAnalyticsEvent('contact_method_click', { method: 'phone' })}>
                0401 363 375
              </a>
            </div>
            <div className="contact-row">
              <span className="contact-label">EMAIL</span>
              <a
                href="mailto:kelsey@playtozdogtraining.com.au"
                onClick={() => trackAnalyticsEvent('contact_method_click', { method: 'email' })}
              >
                kelsey@playtozdogtraining.com.au
              </a>
            </div>
            <div className="contact-row">
              <span className="contact-label">FOLLOW ALONG</span>
              <div className="social-links">
                <a href="https://www.instagram.com/play.to.z.dogtraining/" target="_blank" rel="noreferrer">
                  Instagram <span>@play.to.z.dogtraining</span> <span aria-hidden="true">↗</span>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61594495531864" target="_blank" rel="noreferrer">
                  Facebook <span>@playtozdogtraining</span> <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-form-column">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default ContactPage