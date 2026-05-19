import { useState } from 'react'

export default function ContactSection() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', animalType: '', mountStyle: '', message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')
    setTimeout(() => setFormState('success'), 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const inputStyle = {
    width: '100%', padding: '11px 14px',
    border: '1px solid var(--color-dark-border)',
    background: 'var(--color-dark-surface)',
    fontFamily: 'var(--font-body)', fontSize: '0.95rem',
    color: 'var(--color-on-dark)',
  }

  return (
    <section id="contact" data-scroll-reveal style={{ backgroundColor: 'var(--color-dark)' }}>
      <div className="max-w-[1280px] mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* Left: Info */}
          <div>
            <p data-reveal className="section-eyebrow-dark">FIND US</p>
            <h2 data-reveal className="section-heading-dark mt-2">Let's Talk About Your Mount</h2>

            <div data-reveal className="mt-8 space-y-4">
              {[
                { icon: 'phone', text: '307-354-3355', href: 'tel:3073543355' },
                { icon: 'mail', text: 'Info@wildcountry307.com', href: 'mailto:Info@wildcountry307.com' },
                { icon: 'clock', text: 'Open 7 days by appointment' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                    {item.icon === 'phone' && <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.21 12 19.79 19.79 0 0 1 1.14 3.38 2 2 0 0 1 3.11 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />}
                    {item.icon === 'mail' && <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>}
                    {item.icon === 'clock' && <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>}
                  </svg>
                  {item.href
                    ? <a href={item.href} style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark)', textDecoration: 'none', fontSize: '0.95rem' }}>{item.text}</a>
                    : <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-on-dark)', fontSize: '0.95rem' }}>{item.text}</span>
                  }
                </div>
              ))}
            </div>

            <div data-reveal className="mt-8" style={{ border: '1px solid var(--color-dark-border)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.186025957553!2d-109.70929008464947!3d40.99930137930173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87500f7767597277%3A0x657473ba9ee3f5d1!2s3%20Willow%20Creek%20Cir%2C%20Green%20River%2C%20WY%2082935!5e0!3m2!1sen!2sus!4v1679059464395!5m2!1sen!2sus"
                width="100%" height="260" style={{ border: 0, display: 'block', filter: 'grayscale(30%)' }}
                allowFullScreen={false} loading="lazy" title="Wild Country Taxidermy location"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div data-reveal>
            {formState === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'var(--color-on-dark)', marginTop: '20px' }}>
                  Got it. Expect to hear from us within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: 'name', label: 'Name', type: 'text', required: true },
                  { id: 'phone', label: 'Phone', type: 'tel', required: true },
                  { id: 'email', label: 'Email', type: 'email', required: true },
                ].map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--color-on-dark-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                      {field.label}{field.required && <span style={{ color: 'var(--color-gold)', marginLeft: '4px' }}>*</span>}
                    </label>
                    <input type={field.type} id={field.id} name={field.id} required={field.required}
                      value={(formData as any)[field.id]} onChange={handleChange}
                      className="form-input-dark" style={inputStyle} />
                  </div>
                ))}

                {[
                  { id: 'animalType', label: 'Animal Type', options: ['Deer/Elk', 'Fish', 'Mountain Lion/Bear', 'Bird', 'European Mount', 'Other'] },
                  { id: 'mountStyle', label: 'Mount Style', options: ['Shoulder', 'Life-Size', 'Replica/Skin-On', 'European', 'Habitat Display', 'Not Sure Yet'] },
                ].map((sel) => (
                  <div key={sel.id}>
                    <label htmlFor={sel.id} style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--color-on-dark-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                      {sel.label}
                    </label>
                    <select id={sel.id} name={sel.id} value={(formData as any)[sel.id]} onChange={handleChange}
                      className="form-select-dark" style={inputStyle}>
                      <option value="">Select...</option>
                      {sel.options.map(o => <option key={o} value={o.toLowerCase().replace(/\//g, '-').replace(/\s/g, '-')}>{o}</option>)}
                    </select>
                  </div>
                ))}

                <div>
                  <label htmlFor="message" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--color-on-dark-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Message / Hunt Details
                  </label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange}
                    className="form-textarea-dark resize-vertical" style={inputStyle} />
                </div>

                <button type="submit" disabled={formState === 'submitting'} className="btn-gold"
                  style={{ width: '100%', opacity: formState === 'submitting' ? 0.6 : 1, padding: '14px 28px' }}>
                  {formState === 'submitting' ? 'Sending...' : 'Send My Request'}
                </button>

                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-on-dark-muted)', textAlign: 'center', letterSpacing: '0.05em' }}>
                  Open 7 days by appointment &middot; Info@wildcountry307.com
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 py-12" aria-hidden="true">
        <span style={{ flex: 1, maxWidth: '80px', height: '1px', background: 'var(--color-gold)', opacity: 0.25 }} />
        <span style={{ width: '5px', height: '5px', background: 'var(--color-gold)', transform: 'rotate(45deg)', opacity: 0.4 }} />
        <span style={{ flex: 1, maxWidth: '80px', height: '1px', background: 'var(--color-gold)', opacity: 0.25 }} />
      </div>
    </section>
  )
}