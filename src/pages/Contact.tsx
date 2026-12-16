import { ButtonLink, PageIntro } from '../components/SiteLayout'
import { Icon } from '../components/Icon'
import { contactEmail, contactMailto, pools } from '../data'

export default function Contact() {
  const interest = new URLSearchParams(window.location.search).get('interest')
  const solution = pools.find((pool) => pool.slug === interest)
  const href = solution
    ? contactMailto + '?subject=' + encodeURIComponent('Inquiry about ' + solution.shortTitle)
    : contactMailto

  return (
    <>
      <PageIntro
        eyebrow="CONTACT"
        title="Tell us what you need to connect or understand."
        description="Email us with your organization, what you’re looking to do, and a little context."
      />
      <section className="section contact-section" aria-label="Contact email">
        <div className="container">
          <ButtonLink href={href} className="contact-email-link">
            {contactEmail} <Icon name="arrow-right" size={18} />
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
