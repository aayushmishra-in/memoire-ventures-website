import { PageIntro } from '../components/SiteLayout'

type LegalProps = { kind: 'privacy' | 'terms' }

export default function Legal({ kind }: LegalProps) {
  const privacy = kind === 'privacy'
  return (
    <>
      <PageIntro eyebrow={privacy ? 'PRIVACY POLICY · DRAFT' : 'WEBSITE TERMS · DRAFT'} title={privacy ? 'Privacy Policy' : 'Website Terms'} description="Draft content with clearly marked fields to complete. Have qualified counsel review these documents before publication." />
      <section className="section legal-section"><div className="container legal-layout">
        <aside className="legal-notice"><span className="legal-notice-tag">DRAFT · FOR REVIEW</span><p>These draft terms are not legal advice or finalized policies. Replace every bracketed field with verified information and have qualified counsel review before publication.</p><small>Effective date: [ADD EFFECTIVE DATE]</small></aside>
        <article className="legal-content">
          <p className="legal-entity">These draft terms relate to <strong>Memoire Ventures Pvt. Ltd.</strong> (the registered legal entity using the Memoire Ventures public-facing brand). Legal identifier: [ADD LEGAL REGISTRATION NUMBER OR OTHER REQUIRED ID].</p>
          {privacy ? <>
            <section><h2>1. Who is responsible</h2><p>[ADD REGISTERED OFFICE ADDRESS] is the registered office of Memoire Ventures Pvt. Ltd. For privacy questions, contact [ADD PRIVACY CONTACT EMAIL]. Confirm the applicable privacy contact and responsible entity with qualified counsel.</p></section>
            <section><h2>2. Information this website may handle</h2><p>The live website’s collection depends on the services enabled. Before launch, list any form submissions, server logs, analytics, cookies, embedded content or other information collected, and explain the purpose for each: [ADD VERIFIED DATA CATEGORIES AND PURPOSES].</p><p>This prototype contact form is client-side only and does not transmit or store submitted values. Replace this statement if the form or site behavior changes.</p></section>
            <section><h2>3. How information is used and shared</h2><p>[DESCRIBE VERIFIED USES, SERVICE PROVIDERS, SHARING AND ANY CROSS-BORDER TRANSFERS]. Do not publish this draft until the website’s actual tools and data flows have been checked.</p></section>
            <section><h2>4. Retention and security</h2><p>[ADD VERIFIED RETENTION PERIODS, DELETION PROCESS AND SECURITY PRACTICES]. Describe organizational and technical measures accurately; do not promise absolute security.</p></section>
            <section><h2>5. Your choices and rights</h2><p>[ADD APPLICABLE PRIVACY RIGHTS, HOW TO MAKE A REQUEST AND ANY COMPLAINT OR REGULATOR CONTACT DETAILS]. The applicable rights depend on the laws that apply to your location and our activities.</p></section>
            <section><h2>6. Cookies and analytics</h2><p>[CONFIRM WHETHER COOKIES OR ANALYTICS ARE USED; IF SO, IDENTIFY THEM AND EXPLAIN USER CHOICES]. Remove this section if no such technology is used and counsel agrees.</p></section>
            <section><h2>7. Updates and contact</h2><p>We may update this policy when website practices change. Add an accurate update process and date. Privacy contact: [ADD PRIVACY CONTACT EMAIL].</p></section>
          </> : <>
            <section><h2>1. About these website terms</h2><p>These draft terms apply to use of this website, operated by Memoire Ventures Pvt. Ltd., which uses Memoire Ventures as its public-facing brand. Confirm the legal entity, jurisdiction and applicable governing law with qualified counsel before publication.</p></section>
            <section><h2>2. Website information</h2><p>Website descriptions are general information about solutions that may be offered or configured. They are not a commitment that a specific product, feature, integration or service is available at every site. Scope, deliverables and responsibilities must be agreed separately in writing.</p></section>
            <section><h2>3. Site-specific requirements</h2><p>Any monitoring solution depends on site conditions, compatibility, access, connectivity, available data and customer approvals. Monitoring and recommendations do not themselves control equipment. Safety-critical operations remain subject to approved systems, qualified personnel and customer procedures.</p></section>
            <section><h2>4. Intellectual property and acceptable use</h2><p>[ADD VERIFIED OWNERSHIP, PERMITTED USE AND RESTRICTIONS FOR WEBSITE CONTENT]. Do not reproduce or use material in a way that infringes rights or disrupts the website.</p></section>
            <section><h2>5. External services and links</h2><p>Where external sites or tools are linked or used, their terms and privacy practices may apply. Add any verified services and applicable notices before publication: [ADD EXTERNAL SERVICE DETAILS OR REMOVE].</p></section>
            <section><h2>6. Disclaimers and liability</h2><p>[ADD COUNSEL-APPROVED DISCLAIMERS, LIABILITY TERMS AND ANY REQUIRED CONSUMER OR STATUTORY NOTICES]. Nothing in these draft terms overrides rights that cannot legally be excluded or limited.</p></section>
            <section><h2>7. Governing law and contact</h2><p>Governing law and venue: [ADD GOVERNING JURISDICTION]. Contact: [ADD BUSINESS EMAIL] · [ADD REGISTERED OFFICE ADDRESS]. These details require legal review.</p></section>
          </>}
          <div className="legal-review-callout"><strong>Before publication:</strong> Replace all bracketed text, confirm website data practices and legal identifiers, and obtain review by qualified counsel in the relevant jurisdiction.</div>
        </article>
      </div></section>
    </>
  )
}
