import { useState } from 'react'
import { Mail, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', business: '', message: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors((er) => ({ ...er, [e.target.name]: false }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = true
    if (!form.email.trim()) newErrors.email = true
    if (!form.message.trim()) newErrors.message = true
    if (Object.keys(newErrors).length) { setErrors(newErrors); return }

    setLoading(true)

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // ⚠️ IMPORTANT: Replace this placeholder with your actual access key from web3forms.com
          access_key: "c0afb34a-c77e-48e0-94e8-4d1f372a6917",
          name: form.name,
          email: form.email,
          business: form.business,
          message: form.message,
          subject: "New Consultation Request - Nexifyr",
          from_name: "Nexifyr Website",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSuccess(true)
        setForm({ name: '', email: '', business: '', message: '' })
        setTimeout(() => setSuccess(false), 5000)
      } else {
        console.error("Form submission error:", result);
        alert("Something went wrong. Please try emailing us directly at nexifyrad@gmail.com");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Something went wrong. Please try emailing us directly at nexifyrad@gmail.com");
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact section" id="contact">
      <div className="contact-bg" aria-hidden="true">
        <div className="blob blob-4" />
      </div>
      <div className="container">
        <div className="contact-grid">

          {/* -- Info side -- */}
          <div className="contact-info reveal">
            <h2 className="section-title">
              Let's Grow Your Brand <span className="gradient-text">Together</span>
            </h2>
            <p className="section-body">
              Reach out for a free consultation and a content plan built around your business goals.
            </p>

            <div className="contact-details">
              <a href="mailto:nexifyrad@gmail.com" className="contact-link" id="contact-email">
                <Mail className="lucide-icon" size={20} strokeWidth={1.5} />
                <span>nexifyrad@gmail.com</span>
              </a>
            </div>

            {/* Platform tags (now clickable for socials) */}
            <div className="contact-platforms">
              <a href="https://www.instagram.com/nexifyr?utm_source=qr&igsh=MWNrZzI5ZDN4ampwZw==" target="_blank" rel="noopener noreferrer" className="platform-tag" style={{ textDecoration: 'none' }}>Instagram</a>
              <a href="https://www.facebook.com/Nexifyr" target="_blank" rel="noopener noreferrer" className="platform-tag" style={{ textDecoration: 'none' }}>Facebook</a>
              <span className="platform-tag">Meta Ads</span>
              <span className="platform-tag">Content</span>
            </div>
          </div>

          {/* ── Form side ── */}
          <div className="contact-form-wrap reveal">
            <form className="contact-form glass-card" id="contact-form" onSubmit={handleSubmit} noValidate>
              <h3 className="form-title">Get Your Free Consultation</h3>

              <div className="form-group">
                <label htmlFor="form-name">Your Name</label>
                <input
                  type="text" id="form-name" name="name"
                  placeholder="Enter your name" value={form.name}
                  onChange={handleChange}
                  className={errors.name ? 'input-error' : ''}
                />
              </div>
              <div className="form-group">
                <label htmlFor="form-email">Email Address</label>
                <input
                  type="email" id="form-email" name="email"
                  placeholder="you@company.com" value={form.email}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                />
              </div>
              <div className="form-group">
                <label htmlFor="form-business">Business / Brand Name</label>
                <input
                  type="text" id="form-business" name="business"
                  placeholder="Your Brand" value={form.business}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="form-message">What are your goals?</label>
                <textarea
                  id="form-message" name="message" rows="4"
                  placeholder="Tell us about your business and what you'd like to achieve..."
                  value={form.message} onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                id="form-submit-btn"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>

              {success && (
                <div className="form-success" id="form-success">
                  <CheckCircle2 className="lucide-icon" size={20} strokeWidth={1.5} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '6px' }} />
                  Thanks! We'll be in touch within 24 hours.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
