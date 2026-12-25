import { Page, Hero } from '../components/UI'

function LegalPage({ eyebrow, title, intro, sections }) {
  return <Page>
    <Hero eyebrow={eyebrow} title={title} text={intro} />
    <section className="sec wrap sec-depth">
      <div className="card">
        <p><strong>Publication note:</strong> This is a draft for legal and operational review. Replace any bracketed information and confirm actual data-handling practices before publishing.</p>
        {sections.map(([heading, content]) => <div key={heading}>
          <h2>{heading}</h2>
          <p>{content}</p>
        </div>)}
      </div>
    </section>
  </Page>
}

export function Privacy() {
  return <LegalPage eyebrow="Legal" title="Privacy Policy" intro="How Opercruit Global intends to handle website, client and candidate information."
    sections={[
      ['Data controller and contact', 'The legal entity responsible for this website must be confirmed: [registered legal entity name], [registered business address]. Privacy enquiries: [verified privacy contact email]. Where a client determines the purpose and means of recruitment processing, Opercruit may instead act as a service provider or processor under an agreed contract.'],
      ['Information collected', 'Depending on your interaction, information may include contact details, organisation and role details, enquiries, candidate professional history, CV data, correspondence and information needed to deliver agreed services. Website technical information and cookie usage depend on the tools actually installed.'],
      ['Why information is used', 'Information may be used to respond to enquiries, assess recruitment suitability, deliver contracted services, maintain professional records, secure the website and meet applicable legal obligations. Each processing purpose and lawful basis must be checked against actual operations and the applicable jurisdiction.'],
      ['Sources and sharing', 'Where lawful, recruitment information may be received from candidates, clients, business contacts, public professional sources and authorised platforms. It may be shared with relevant clients and approved service providers only as needed and subject to suitable agreements and safeguards.'],
      ['International transfers', 'Cross-border processing and service-provider locations must be documented. Where required, Opercruit will assess applicable transfer mechanisms and safeguards before transferring protected personal data internationally.'],
      ['Retention and security', 'Personal data should be retained only for defined business, legal and recruitment purposes, according to documented retention schedules. Appropriate organisational and technical security controls should apply. Specific periods and protections must be confirmed before publication.'],
      ['Your choices and rights', 'Depending on the relevant law, individuals may have rights to access, correct, erase, restrict or object to processing, request data portability and lodge a complaint with a supervisory authority. Requests can be directed to [verified privacy contact email].'],
      ['Updates', 'This notice should identify its effective date, actual website systems and service providers and be reviewed when the organisation changes its processing activities. Last reviewed: [date].'],
    ]} />
}

export function Cookies() {
  return <LegalPage eyebrow="Legal" title="Cookie Policy" intro="Information about cookies and similar technologies used on the website."
    sections={[
      ['Cookies and similar technologies', 'Cookies and related local storage technologies may be used to support essential functionality, remember preferences or measure website usage. The exact technologies must be verified from the deployed website.'],
      ['Essential storage', 'Technologies strictly necessary for the operation or security of the service may not require the same consent as non-essential analytics or marketing technologies, depending on applicable law.'],
      ['Analytics and marketing', 'If non-essential analytics, advertising or tracking tools are installed, list their names, purposes, providers, durations and consent mechanisms here before use. Do not claim optional cookies are off without verifying implementation.'],
      ['Your controls', 'Browser settings may allow some stored data to be blocked or deleted. Any on-site consent preferences must correspond to a working consent mechanism where required.'],
      ['Contact', 'For cookie questions, contact [verified privacy contact email]. Last reviewed: [date].'],
    ]} />
}

export function Terms() {
  return <LegalPage eyebrow="Legal" title="Website Terms of Use" intro="Terms governing access to this informational website."
    sections={[
      ['Website operator', 'This website is intended to be operated by [registered legal entity name] trading as Opercruit Global, at [registered address]. Confirm the entity and registration details before publication.'],
      ['Website information', 'The content provides general information about potential services. Descriptions, availability, scope and delivery models are subject to confirmation in a separate written agreement.'],
      ['No automatic engagement', 'Submitting an enquiry does not create a recruitment, technology-development, outsourcing or employment contract. Fees, deliverables, responsibilities and intellectual-property provisions must be agreed separately in writing.'],
      ['Intellectual property', 'The website text, branding, code, graphics and other content may be protected by applicable intellectual-property rights. Any third-party materials are subject to their own rights and licences.'],
      ['Responsible use', 'Visitors must not misuse the website, attempt unauthorised access, interfere with services or submit unlawful materials.'],
      ['External links and changes', 'Links to other websites are for convenience. Their content and privacy practices are controlled by third parties. Website information may change.'],
      ['Governing law and contact', 'The applicable governing law, legal entity, dispute terms and official contact details must be established by qualified counsel before publication. Contact: [verified business email].'],
    ]} />
}
