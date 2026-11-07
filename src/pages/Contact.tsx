import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from '../hooks/useSearchParams'
import { Icon } from '../components/Icon'
import { Eyebrow, PageIntro } from '../components/SiteLayout'

type FormValues = {
  name: string
  email: string
  organization: string
  role: string
  industry: string
  location: string
  interest: string
  message: string
}

const emptyValues: FormValues = { name: '', email: '', organization: '', role: '', industry: '', location: '', interest: '', message: '' }

export default function Contact() {
  const query = useSearchParams()
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({})
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')

  useEffect(() => {
    const interest = query.get('interest')
    if (interest) setValues((current) => ({ ...current, interest }))
  }, [query])

  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setStatus('idle')
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Partial<Record<keyof FormValues, string>> = {}
    if (!values.name.trim()) next.name = 'Enter your name.'
    if (!values.email.trim()) next.email = 'Enter your business email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Enter a valid email address.'
    if (!values.organization.trim()) next.organization = 'Enter your organization.'
    if (!values.industry) next.industry = 'Select an industry.'
    if (!values.interest) next.interest = 'Select a solution interest.'
    if (!values.message.trim()) next.message = 'Add a short message about your priorities.'
    setErrors(next)
    if (Object.keys(next).length) {
      setStatus('error')
      const first = Object.keys(next)[0]
      document.getElementById(`field-${first}`)?.focus()
      return
    }
    setStatus('success')
  }

  const fieldClass = (field: keyof FormValues) => errors[field] ? 'form-field has-error' : 'form-field'
  const fieldError = (field: keyof FormValues) => errors[field] ? <span className="field-error" id={`error-${field}`}>{errors[field]}</span> : null

  return (
    <>
      <PageIntro eyebrow="CONTACT" title="Tell us what you need to connect or understand." description="Share your organization, the need you are exploring and a little context. This local prototype form validates in your browser and does not send your information." />
      <section className="section contact-section"><div className="container contact-layout">
        <div className="contact-aside">
          <Eyebrow>START A CONVERSATION</Eyebrow><h2>Start with the need. We’ll shape the next step.</h2><p>That could be an IT system, a physical asset, an operational data question or AI oversight. Share what your team needs and we can start there.</p>
          <div className="contact-direct-list"><article><span><Icon name="support" size={19} /></span><div><small>EMAIL</small><p>[ADD EMAIL]</p></div></article><article><span><Icon name="activity" size={19} /></span><div><small>PHONE</small><p>[ADD PHONE]</p></div></article><article><span><Icon name="map" size={19} /></span><div><small>ADDRESS & SERVICE AREA</small><p>[ADD BUSINESS ADDRESS]<br />[ADD SERVICE REGIONS]</p></div></article></div>
          <div className="contact-promise"><Icon name="lock" size={18} /><p>This prototype form does not transmit or store submissions. Avoid including sensitive operational or personal information.</p></div>
        </div>
        <div className="contact-form-wrap">
          <div className="form-header"><span>01 / PROJECT INQUIRY</span><small>Required fields are marked *</small></div>
          {status === 'error' && <div className="form-alert form-alert-error" role="alert">Please review the highlighted fields and try again.</div>}
          {status === 'success' && <div className="form-alert form-alert-success" role="status"><Icon name="check" size={18} /><span>Thanks for sharing. This prototype has not transmitted or stored your details. Connect an approved form service before launch.</span></div>}
          <form className="contact-form" onSubmit={submit} noValidate>
            <div className="form-row">
              <div className={fieldClass('name')}><label htmlFor="field-name">Name <span>*</span></label><input id="field-name" name="name" autoComplete="name" value={values.name} onChange={(event) => update('name', event.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'error-name' : undefined} />{fieldError('name')}</div>
              <div className={fieldClass('email')}><label htmlFor="field-email">Business email <span>*</span></label><input id="field-email" name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => update('email', event.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'error-email' : undefined} />{fieldError('email')}</div>
            </div>
            <div className="form-row">
              <div className={fieldClass('organization')}><label htmlFor="field-organization">Organization <span>*</span></label><input id="field-organization" name="organization" autoComplete="organization" value={values.organization} onChange={(event) => update('organization', event.target.value)} aria-invalid={!!errors.organization} aria-describedby={errors.organization ? 'error-organization' : undefined} />{fieldError('organization')}</div>
              <div className="form-field"><label htmlFor="field-role">Role</label><input id="field-role" name="role" autoComplete="organization-title" value={values.role} onChange={(event) => update('role', event.target.value)} /></div>
            </div>
            <div className="form-row">
              <div className={fieldClass('industry')}><label htmlFor="field-industry">Industry <span>*</span></label><select id="field-industry" name="industry" value={values.industry} onChange={(event) => update('industry', event.target.value)} aria-invalid={!!errors.industry} aria-describedby={errors.industry ? 'error-industry' : undefined}><option value="">Choose an industry</option><option>Manufacturing</option><option>Commercial facilities</option><option>Utilities and energy</option><option>Infrastructure</option><option>Logistics and field operations</option><option>Other</option></select>{fieldError('industry')}</div>
              <div className="form-field"><label htmlFor="field-location">Site location</label><input id="field-location" name="location" autoComplete="address-level2" placeholder="City, region or country" value={values.location} onChange={(event) => update('location', event.target.value)} /></div>
            </div>
            <div className={fieldClass('interest')}><label htmlFor="field-interest">Offering pool <span>*</span></label><select id="field-interest" name="interest" value={values.interest} onChange={(event) => update('interest', event.target.value)} aria-invalid={!!errors.interest} aria-describedby={errors.interest ? 'error-interest' : undefined}><option value="">Select an area</option><option value="it-solutions">IT Solutions</option><option value="iot-solutions">IoT Solutions</option><option value="ai-infrastructure-intelligence">AI Infrastructure and Operations Intelligence</option><option value="ai-governance-risk">AI Governance and Risk</option><option value="not-sure">I’m not sure yet</option></select>{fieldError('interest')}</div>
            <div className={fieldClass('message')}><label htmlFor="field-message">What are you looking to do? <span>*</span></label><textarea id="field-message" name="message" rows={5} placeholder="Share the system, site or question you have in mind." value={values.message} onChange={(event) => update('message', event.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'error-message' : undefined} />{fieldError('message')}</div>
            <button className="button button-primary form-submit" type="submit">Send inquiry <Icon name="arrow-right" size={18} /></button>
            <p className="form-privacy-note">By using this demo form, no information is sent. The live submission and privacy process must be configured before publication.</p>
          </form>
        </div>
      </div></section>
    </>
  )
}
