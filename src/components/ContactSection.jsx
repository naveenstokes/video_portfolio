import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { LinkedInIcon } from './BrandIcons'
import { SITE_CONFIG } from '../data/portfolioData'
import Reveal from './Reveal'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | submitting | sent
  const [errorMsg, setErrorMsg] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2400)
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    const name = formState.name.trim()
    const email = formState.email.trim()
    const message = formState.message.trim()

    if (!name || !email || !message) {
      setErrorMsg('Please fill in your name, email, and project details.')
      return
    }

    if (!EMAIL_REGEX.test(email)) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    setStatus('submitting')

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(SITE_CONFIG.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio Inquiry from ${name}`,
            _template: 'table',
          }),
        }
      )

      const data = await response.json().catch(() => null)
      const isSuccess = data && (data.success === true || data.success === 'true')

      if (!response.ok || !isSuccess) {
        const msg = data?.message || ''
        if (msg.toLowerCase().includes('activat')) {
          setStatus('idle')
          setErrorMsg(
            `One-time setup: open ${SITE_CONFIG.email} (check Spam too), click "Activate Form" in the email from FormSubmit, then submit again.`
          )
          return
        }
        throw new Error(msg || 'Failed to send')
      }

      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setErrorMsg(
        err?.message && err.message !== 'Failed to fetch'
          ? err.message
          : `Could not send right now. Please reach out directly at ${SITE_CONFIG.email}.`
      )
    }
  }

  const handleReset = () => {
    setFormState({ name: '', email: '', message: '' })
    setStatus('idle')
    setErrorMsg('')
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#e5b869]/[0.09] blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#111117] to-[#0a0a0e] p-6 sm:p-10 lg:p-14">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Heading, Subtitle, Direct Email & LinkedIn */}
              <div className="lg:col-span-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="h-px w-6 bg-[#e5b869]" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5b869]">
                    04 / Start a Conversation
                  </span>
                </div>

                <h2 className="font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-5xl">
                  Have a Project in{' '}
                  <span className="font-serif font-normal italic text-[#e5b869]">
                    Mind?
                  </span>
                </h2>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-[#a8a8b5] sm:text-lg">
                  Let&apos;s collaborate and bring your ideas to life.
                </p>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8d8d99]">
                  Whether you need a high-retention video edit, motion graphics,
                  or creative direction for your brand, I respond within 24
                  hours.
                </p>

                {/* Direct Contact Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                      'Project Inquiry'
                    )}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#f4f3ef] px-6 py-3.5 text-sm font-semibold text-[#070709] transition-all duration-300 hover:bg-[#e5b869] hover:shadow-[0_0_28px_rgba(229,184,105,0.35)]"
                  >
                    <Mail className="h-4 w-4" />
                    Email Me Directly
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 font-mono text-xs text-[#d0d0da] transition-all duration-300 hover:border-[#e5b869]/50 hover:text-[#e5b869]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied {SITE_CONFIG.email}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {SITE_CONFIG.email}
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn Contact Link */}
                <div className="mt-6">
                  <a
                    href={SITE_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm font-medium text-[#d0d0da] transition-all duration-300 hover:border-[#0a66c2]/50 hover:bg-[#0a66c2]/10 hover:text-[#f4f3ef]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[#7da2ff]" />
                    Connect on LinkedIn
                    <ArrowUpRight className="h-4 w-4 text-[#8d8d99] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f4f3ef]" />
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Contact Form */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-white/10 bg-[#08080b]/85 p-5 sm:p-7">
                  {status === 'sent' ? (
                    <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-400">
                        <Check className="h-6 w-6" />
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-bold text-[#f4f3ef]">
                        Message Sent
                      </h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#9e9eaa]">
                        Thanks, {formState.name.trim()}! Your message has been
                        received and I&apos;ll get back to you shortly.
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-[#d0d0da] transition-colors hover:border-[#e5b869]/60 hover:text-[#e5b869]"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9e9eaa]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              name: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#f4f3ef] placeholder-[#5e5e6b] transition-colors focus:border-[#e5b869]/70 focus:bg-white/[0.05] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9e9eaa]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#f4f3ef] placeholder-[#5e5e6b] transition-colors focus:border-[#e5b869]/70 focus:bg-white/[0.05] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9e9eaa]"
                        >
                          Project Brief
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          placeholder="Tell me about your video edit, motion project, timeline, or goals..."
                          value={formState.message}
                          onChange={(e) =>
                            setFormState((prev) => ({
                              ...prev,
                              message: e.target.value,
                            }))
                          }
                          className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[#f4f3ef] placeholder-[#5e5e6b] transition-colors focus:border-[#e5b869]/70 focus:bg-white/[0.05] focus:outline-none"
                        />
                      </div>

                      {errorMsg && (
                        <p className="text-xs font-medium text-rose-400">
                          {errorMsg}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#e5b869] px-6 py-3.5 text-sm font-semibold text-[#070709] transition-all duration-300 hover:bg-[#f4f3ef] hover:shadow-[0_0_28px_rgba(229,184,105,0.35)] disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        {status === 'submitting' ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
