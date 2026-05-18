import { useState } from 'react';

export default function ContactSection() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    animalType: '',
    mountStyle: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate form submission
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" data-scroll-reveal style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div>
            <p data-reveal className="section-eyebrow">FIND US</p>
            <h2 data-reveal className="section-heading mt-2">Get in Touch</h2>

            <div data-reveal className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>307-354-3355</span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>Info@wildcountry307.com</span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>Open 7 days by appointment</span>
              </div>
            </div>

            {/* Map */}
            <div data-reveal className="mt-8" style={{ border: '1px solid var(--color-border)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.186025957553!2d-109.70929008464947!3d40.99930137930173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87500f7767597277%3A0x657473ba9ee3f5d1!2s3%20Willow%20Creek%20Cir%2C%20Green%20River%2C%20WY%2082935!5e0!3m2!1sen!2sus!4v1679059464395!5m2!1sen!2sus"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Wild Country Taxidermy location"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div data-reveal>
            {formState === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-20">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <p
                  className="mt-4"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1.1rem',
                    color: 'var(--color-success)',
                  }}
                >
                  We got it. Expect to hear from us within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block mb-1" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text)' }}>
                    Name <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input w-full px-3 py-2.5"
                    style={{
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-surface)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block mb-1" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text)' }}>
                    Phone <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input w-full px-3 py-2.5"
                    style={{
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-surface)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-1" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text)' }}>
                    Email <span style={{ color: 'var(--color-error)' }}>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input w-full px-3 py-2.5"
                    style={{
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-surface)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>

                <div>
                  <label htmlFor="animalType" className="block mb-1" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text)' }}>
                    Animal Type
                  </label>
                  <select
                    id="animalType"
                    name="animalType"
                    value={formData.animalType}
                    onChange={handleChange}
                    className="form-select w-full px-3 py-2.5"
                    style={{
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-surface)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--color-text)',
                    }}
                  >
                    <option value="">Select...</option>
                    <option value="deer-elk">Deer/Elk</option>
                    <option value="fish">Fish</option>
                    <option value="mountain-lion-bear">Mountain Lion/Bear</option>
                    <option value="bird">Bird</option>
                    <option value="european">European Mount</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mountStyle" className="block mb-1" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text)' }}>
                    Mount Style
                  </label>
                  <select
                    id="mountStyle"
                    name="mountStyle"
                    value={formData.mountStyle}
                    onChange={handleChange}
                    className="form-select w-full px-3 py-2.5"
                    style={{
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-surface)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--color-text)',
                    }}
                  >
                    <option value="">Select...</option>
                    <option value="shoulder">Shoulder</option>
                    <option value="life-size">Life-Size</option>
                    <option value="replica-skin-on">Replica/Skin-On</option>
                    <option value="european">European</option>
                    <option value="habitat">Habitat Display</option>
                    <option value="not-sure">Not Sure Yet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block mb-1" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text)' }}>
                    Message / Hunt Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea w-full px-3 py-2.5 resize-vertical"
                    style={{
                      border: '1px solid var(--color-border)',
                      background: 'var(--color-surface)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full cursor-pointer transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
                  style={{
                    backgroundColor: 'var(--color-green)',
                    color: 'var(--color-nav-text)',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.9rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    padding: '14px 28px',
                    border: 'none',
                  }}
                >
                  {formState === 'submitting' ? 'Sending...' : 'Send My Request'}
                </button>

                <p
                  className="text-center mt-4"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--color-text-muted)',
                    letterSpacing: '0.04em',
                  }}
                >
                  Open 7 days by appointment &middot; Info@wildcountry307.com
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider" aria-hidden="true">
        <span className="line" />
        <span className="diamond" />
        <span className="line" />
      </div>
    </section>
  );
}
