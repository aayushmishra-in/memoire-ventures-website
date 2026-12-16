import type { IconName } from './components/Icon'

export const contactEmail = 'contact@memoireventures.com'
export const contactMailto = `mailto:${contactEmail}`

export type Offer = {
  title: string
  summary: string
  customerNeed: string
  scope: string[]
  outputs: string[]
  note?: string
  phase?: 'Launch focus' | 'Planned expansion' | 'Validate demand'
}

export type Pool = {
  number: string
  slug: string
  shortTitle: string
  title: string
  eyebrow: string
  icon: IconName
  summary: string
  intro: string
  offers: Offer[]
  boundary: string
}

export const pools: Pool[] = [
  {
    number: '01', slug: 'it-solutions', shortTitle: 'IT Solutions', title: 'IT Solutions',
    eyebrow: 'SUPPORT THE TECHNOLOGY FOUNDATION', icon: 'network',
    summary: 'Plan, connect and support the business systems that keep work moving.',
    intro: 'Technology should fit the way people work. Memoire can help assess current systems, shape a practical plan and coordinate implementation around the customer’s requirements and existing environment.',
    boundary: 'Some delivery areas, including cybersecurity, cloud operations and specialist infrastructure work, may require qualified specialists or approved partners. Scope, access and responsibilities are agreed before work begins.',
    offers: [
      { title: 'IT Strategy and Technology Roadmaps', summary: 'Review business priorities, current systems and operating constraints, then set out practical next steps.', customerNeed: 'A clear view of what to improve first and how changes relate to business needs.', scope: ['Current applications, infrastructure and workflows', 'Dependencies, constraints and priority gaps', 'Options for phased improvements'], outputs: ['Discovery findings', 'A prioritized roadmap with assumptions', 'Implementation options for review'] },
      { title: 'Custom Software and Business Applications', summary: 'Design and develop software around a defined workflow or information need.', customerNeed: 'A process that does not fit available tools or relies on disconnected manual steps.', scope: ['User needs and process requirements', 'Data sources and role-based access', 'Application design, development and handover'], outputs: ['Agreed application scope', 'Configured or purpose-built software', 'Documentation and support options'] },
      { title: 'ERP and Systems Integration', summary: 'Connect business applications so agreed information can move between them with less re-entry.', customerNeed: 'Duplicate records, fragmented handoffs or inconsistent views across teams.', scope: ['Existing ERP and business applications', 'Available APIs, exports or integration methods', 'Data mapping, permissions and error handling'], outputs: ['Integration design', 'Configured data flows where compatible', 'Test notes and operating guidance'] },
      { title: 'Networking and Cybersecurity Services', summary: 'Plan network and security improvements with the customer’s IT owners and qualified specialists.', customerNeed: 'A need to review connectivity, access or security responsibilities before deployment.', scope: ['Network layout and access requirements', 'Identity, device and segmentation considerations', 'Security controls appropriate to the approved scope'], outputs: ['Findings and recommendations', 'Implementation coordination', 'Agreed configuration and handover records'], note: 'Security assessments and regulated work are performed only by appropriately qualified and authorized personnel.' },
      { title: 'Cloud and Infrastructure Services', summary: 'Support planning, migration or operation of suitable cloud and computing environments.', customerNeed: 'Infrastructure that needs a clearer deployment, hosting or continuity plan.', scope: ['Current environment and application needs', 'Cloud, on-premise or hybrid options', 'Availability, cost, access and data location needs'], outputs: ['Architecture options', 'Migration or setup plan', 'Implementation and operations support as scoped'] },
      { title: 'IT Service Management', summary: 'Make IT support requests, ownership and recurring service work easier to organize.', customerNeed: 'Unclear request routes, recurring incidents or limited visibility of service work.', scope: ['Request types and support roles', 'Priority and escalation paths', 'Service records and reporting needs'], outputs: ['Support workflow design', 'Configured service tools where suitable', 'Operating guides and review cadence'] },
      { title: 'Workflow Automation', summary: 'Connect systems and automate suitable repetitive steps after the process is understood.', customerNeed: 'Repeated data entry, document handling or routine handoffs that take staff time.', scope: ['Process steps and exception cases', 'Rules, approvals and system interfaces', 'Human review points and failure handling'], outputs: ['Process map', 'Configured automation and notifications', 'Testing and ownership guidance'], note: 'Automation is limited to approved workflows. People retain review for consequential decisions.' },
      { title: 'Compliance Tracking and Document Management', summary: 'Organize obligations, records, reminders and evidence in an agreed workflow.', customerNeed: 'Documents or due dates that are difficult to find, assign or review consistently.', scope: ['Customer-defined obligations and records', 'Owners, review dates and permissions', 'Document structure and retention needs'], outputs: ['Tracking structure', 'Reminder and review workflow', 'Searchable records and status reporting'], note: 'This supports record organization; it does not replace legal advice or certify compliance.' },
      { title: 'Implementation and Managed Support', summary: 'Coordinate delivery, installation readiness, handover and ongoing assistance.', customerNeed: 'A defined implementation that needs clear ownership from plan through support.', scope: ['Milestones, site access and dependencies', 'Installation and acceptance responsibilities', 'Support hours, issue routing and change control'], outputs: ['Delivery plan', 'Commissioning and handover records', 'Support arrangements defined for the project'] },
    ],
  },
  {
    number: '02', slug: 'iot-solutions', shortTitle: 'IoT Solutions', title: 'IoT Solutions',
    eyebrow: 'CONNECT PHYSICAL OPERATIONS', icon: 'activity',
    summary: 'Connect equipment and utilities so teams can see status, patterns and exceptions.',
    intro: 'IoT monitoring links compatible sensors, meters, gateways and existing systems to agreed views of site operations. The first focus is industrial energy and critical assets, with related areas added as demand and delivery capacity are validated.',
    boundary: 'Measurements depend on equipment interfaces, sensor choice, installation conditions, connectivity and customer permissions. Monitoring, alerts and recommendations do not directly control machinery or safety systems.',
    offers: [
      { title: 'Energy and Electrical Monitoring', summary: 'Review energy use and selected electrical conditions across a facility or critical equipment.', customerNeed: 'Understand consumption patterns, demand changes or electrical events that merit investigation.', scope: ['Facility or equipment energy meters', 'Voltage, current, power, demand or fault signals where compatible', 'Solar generation data where the system exposes it'], outputs: ['Meters or integrations where required', 'Gateway and dashboard configuration', 'Agreed alerts, trends and reporting'], phase: 'Launch focus' },
      { title: 'Machine and Asset Monitoring', summary: 'Bring selected equipment status and condition signals into a more consistent view.', customerNeed: 'Improve visibility between manual checks and help prioritize equipment review.', scope: ['Pumps, motors and other rotating machinery', 'Runtime, temperature, vibration or operating status where measurable', 'Available fault and maintenance information'], outputs: ['Compatible sensors or data connections', 'Asset views and event thresholds', 'Commissioning notes and support options'], phase: 'Launch focus' },
      { title: 'Generator and Backup Power Monitoring', summary: 'Track selected generator, UPS or battery information to support backup-power readiness reviews.', customerNeed: 'A clearer view of operating hours, fuel or backup-system status between inspections.', scope: ['Generator status, runtime, fuel or output where available', 'UPS and battery status where interfaces permit', 'Selected alarm signals and event history'], outputs: ['Approved meters or system interfaces', 'Status views, alerts and periodic summaries', 'Agreed data ownership and escalation route'], phase: 'Launch focus' },
      { title: 'Water Monitoring', summary: 'Make flow, consumption, tank levels and selected quality readings easier to review.', customerNeed: 'Investigate unusual use, low levels, possible leakage or gaps in utility records.', scope: ['Compatible flow meters and level sensors', 'Selected water-quality signals when suitable sensors are specified', 'Existing water-system interfaces where approved'], outputs: ['Meter or sensor plan', 'Trend views and threshold alerts', 'Reports aligned to site questions'], phase: 'Planned expansion' },
      { title: 'Building and Facility Monitoring', summary: 'Bring selected building systems and environmental readings together for facility teams.', customerNeed: 'Review building conditions or system status across rooms, plant areas or sites.', scope: ['HVAC status and operating signals', 'Temperature, humidity and selected indoor air-quality measurements', 'Water and approved fire-system status interfaces'], outputs: ['Compatible sensors and connections', 'Building-system dashboard and alerts', 'Site reporting and support options'], note: 'Fire and safety system monitoring is limited to customer-approved interfaces and does not replace the certified system or response process.', phase: 'Planned expansion' },
      { title: 'Industrial Utility Monitoring', summary: 'Review selected boiler, steam, compressed-air or gas measurements where the installation supports them.', customerNeed: 'See utility use, operating patterns or exceptions across production support systems.', scope: ['Boilers and steam flow', 'Compressed-air pressure, flow or equipment status', 'Gas flow or related system signals where compatible'], outputs: ['Instrumentation and integration requirements', 'Operating views and alerts', 'Documented assumptions for derived indicators'], phase: 'Planned expansion' },
      { title: 'Agriculture Monitoring', summary: 'Connect selected field conditions to support irrigation and resource-use review.', customerNeed: 'Bring soil, water, irrigation or local weather observations into one usable view.', scope: ['Soil and environmental sensors', 'Water flow and tank levels', 'Weather or irrigation system feeds where available'], outputs: ['Sensor and connectivity plan', 'Field or site dashboard', 'Agreed alert and reporting setup'], phase: 'Validate demand' },
      { title: 'Fleet and Fuel Monitoring', summary: 'Combine compatible vehicle and telematics data for fleet and field-operation reporting.', customerNeed: 'Review location, vehicle status or fuel information under clear operating policies.', scope: ['GPS and approved telematics devices', 'Fuel, engine status or use data where available', 'Existing fleet and job records'], outputs: ['Device or data integration plan', 'Role-based operational views', 'Reporting, retention and support arrangements'], note: 'Location and driver-related data require customer policy, access and privacy review.', phase: 'Validate demand' },
    ],
  },
  {
    number: '03', slug: 'ai-infrastructure-intelligence', shortTitle: 'AI & Operations Intelligence', title: 'AI Infrastructure and Operations Intelligence',
    eyebrow: 'UNDERSTAND WHAT IS HAPPENING', icon: 'chart',
    summary: 'Turn equipment and system data into dashboards, alerts and recommendations your team can act on.',
    intro: 'Operational information often sits across devices, industrial systems and business software. Memoire can help connect permitted sources, organize useful views and apply analytics where the data and use case are suitable.',
    boundary: 'Analysis and AI outputs can be incomplete or wrong. They support investigation and human decisions. Predictions require relevant historical data, technical validation and ongoing review. They are not a guarantee of future performance.',
    offers: [
      { title: 'Data Integration', summary: 'Connect permitted data from IoT devices, industrial systems, business IT or location sources.', customerNeed: 'Build a more consistent picture from information spread across systems.', scope: ['Source systems, devices and available interfaces', 'Data formats, permissions and refresh needs', 'Mapping and quality checks'], outputs: ['Source map and integration design', 'Agreed data pipelines or connectors', 'Data handling and ownership notes'] },
      { title: 'Operational Data Views and Dashboards', summary: 'Arrange asset, facility and process information around the questions teams need to answer.', customerNeed: 'Replace isolated readings with useful trends, summaries and operational context.', scope: ['Assets, sites, roles and measures', 'Status views, comparisons and reports', 'Definitions for selected performance indicators'], outputs: ['Configured dashboards', 'Metric definitions and report views', 'User guidance and review points'] },
      { title: 'AI and Data Analytics', summary: 'Explore patterns, changes or outliers in suitable operational datasets.', customerNeed: 'Find changes or relationships that are difficult to see in raw records.', scope: ['Available data quality and history', 'Defined questions and review criteria', 'Methods selected to fit the use case'], outputs: ['Analysis plan', 'Findings and visual summaries', 'Limitations and validation notes'] },
      { title: 'Predictive Maintenance Insights', summary: 'Use relevant history and condition signals to help teams consider possible maintenance needs.', customerNeed: 'Prioritize investigation using condition and operating history.', scope: ['Asset history and failure records', 'Condition data and operating context', 'A validation plan with maintenance staff'], outputs: ['Data readiness review', 'Candidate indicators or model assessment', 'Human review and validation workflow'], note: 'Useful predictions depend on representative data and validation at the site. No prediction accuracy is assumed.' },
      { title: 'Computer Vision and Video Analytics', summary: 'Assess whether suitable imagery can support a defined inspection or operational review.', customerNeed: 'Review visual conditions more consistently across a defined process or site area.', scope: ['Camera position, image quality and environment', 'Specific visual task and error tolerance', 'Privacy, retention and access requirements'], outputs: ['Use-case and feasibility assessment', 'Approved model or analytics configuration where suitable', 'Testing plan and operator review process'], note: 'Cameras, privacy requirements and site approvals must be reviewed before implementation.' },
      { title: 'Digital Twins', summary: 'Create a digital representation of selected assets, facilities or processes for status and relationship review.', customerNeed: 'Understand how equipment, spaces or process stages relate to each other.', scope: ['Existing drawings, asset records and source data', 'Required level of detail and update cadence', 'Operational views or scenarios to support'], outputs: ['Data and model requirements', 'Configured representation for agreed scope', 'Links to selected live or historical information'] },
      { title: 'Operations and Command Dashboards', summary: 'Bring selected status, alerts and recommendations into a view for the right operating teams.', customerNeed: 'Coordinate review when information is spread across teams or tools.', scope: ['Roles, responsibilities and alert ownership', 'Approved data sources and escalation rules', 'Human review and decision records'], outputs: ['Role-based overview', 'Alert and review workflow', 'Operating and support guidance'] },
      { title: 'Sustainability and Compliance Reporting Support', summary: 'Organize available operational data for agreed internal reporting workflows.', customerNeed: 'Improve traceability of utility and resource information used in reporting.', scope: ['Source data and reporting definitions', 'Measurement boundaries and assumptions', 'Review and evidence workflows'], outputs: ['Data map and calculation notes', 'Configured reports or exports', 'Gaps and review requirements'], note: 'Reporting support does not certify compliance or replace qualified assurance.' },
    ],
  },
  {
    number: '04', slug: 'ai-governance-risk', shortTitle: 'AI Governance & Risk', title: 'AI Governance and Risk',
    eyebrow: 'MANAGE AI USE RESPONSIBLY', icon: 'shield',
    summary: 'Know where AI is used, who owns it and what risks it carries, with the policies and records to back it up.',
    intro: 'Organizations need to know where AI is used, who owns it and what review is appropriate. Memoire can help shape inventories, workflows and evidence around the organization, the use case and the requirements that apply.',
    boundary: 'Governance support helps organize decisions and evidence. It does not provide legal advice, guarantee compliance or confer certification or regulatory approval. Qualified counsel and specialists should review applicable requirements.',
    offers: [
      { title: 'AI System Inventory', summary: 'Create a working record of AI systems, tools or agents, their purpose, owners and dependencies.', customerNeed: 'Understand what AI is in use and where it sits in business workflows.', scope: ['Systems, vendors, models and agents', 'Business purpose, owner and users', 'Data sources and key dependencies'], outputs: ['Inventory structure', 'Ownership and update workflow', 'Views for review and planning'] },
      { title: 'AI Risk Assessment', summary: 'Review an AI use case in its business context and identify issues that merit attention.', customerNeed: 'Understand the people, data, decisions and potential effects connected to an AI use.', scope: ['Purpose, users and affected groups', 'Data access and decision impact', 'Potential failure modes and existing safeguards'], outputs: ['Assessment record', 'Risk and action log', 'Recommendations for qualified review'] },
      { title: 'Policies, Controls and Approvals', summary: 'Set clear responsibilities and review steps for AI systems and changes.', customerNeed: 'Make it clear who can propose, review, approve or change an AI use case.', scope: ['Roles, thresholds and approval gates', 'Required checks before and after deployment', 'Escalation and exception routes'], outputs: ['Draft workflow and control map', 'Approval and review records', 'Templates for internal adoption'] },
      { title: 'AI Assurance and Evidence Management', summary: 'Organize evidence that agreed reviews, tests and controls have been completed.', customerNeed: 'Find the records needed to support an internal or external review.', scope: ['Policies, evaluations and control records', 'Evidence owners and freshness', 'Exceptions and open actions'], outputs: ['Evidence index', 'Review status views', 'Gaps and follow-up list'] },
      { title: 'Ongoing AI Monitoring', summary: 'Set a review cadence for material changes to systems, data, risk or permissions.', customerNeed: 'Keep governance records current as the AI use or operating context changes.', scope: ['Change events and review triggers', 'System owner responsibilities', 'Periodic reassessment and evidence updates'], outputs: ['Monitoring and review plan', 'Change log structure', 'Status and escalation views'] },
      { title: 'Agent Permissions and Human Review', summary: 'Define what an AI agent may access or do and where a person must review an action.', customerNeed: 'Set boundaries for tools, data access and sensitive actions.', scope: ['Agent identity and permitted resources', 'Action thresholds and approval needs', 'Logging, exception handling and human override'], outputs: ['Permission and review matrix', 'Proposed controls for technical teams', 'Test and operating guidance'], note: 'Actual enforcement depends on the agent platform and integrations available.' },
      { title: 'Compliance and Document Tracking', summary: 'Organize relevant requirements, policy records, evidence and review reminders.', customerNeed: 'Keep AI-related documents and assigned actions easier to find and maintain.', scope: ['Requirements selected by the organization', 'Record owners and review dates', 'Evidence access and retention needs'], outputs: ['Tracking workflow', 'Document structure and reminders', 'Progress reporting'], note: 'Applicability and interpretation should be confirmed with qualified counsel.' },
      { title: 'Governance Dashboards and Training', summary: 'Give stakeholders a view of AI oversight work and help teams understand their roles.', customerNeed: 'Share governance status and build consistent staff understanding.', scope: ['Audience, roles and governance measures', 'Training needs and approved policy material', 'Accessibility, language and delivery format'], outputs: ['Oversight dashboard or status report', 'Role-based learning materials', 'Participation and review workflow'] },
    ],
  },
]

export const industries = [
  { title: 'Manufacturing', icon: 'factory' as const, description: 'Explore monitoring for facility energy, production support utilities and selected critical assets.', uses: ['Energy and electrical trends', 'Pumps, motors, generators and machine condition signals', 'Compressed air and utility status where compatible'] },
  { title: 'Commercial facilities', icon: 'building' as const, description: 'Connect selected building systems and utility readings for facility operations teams.', uses: ['Facility energy and water use', 'HVAC and indoor environmental conditions', 'Approved system status and operational alerts'] },
  { title: 'Utilities and energy', icon: 'bolt' as const, description: 'Review possible monitoring for selected distributed assets and energy infrastructure.', uses: ['Asset status and operating signals', 'Energy, backup power or generation data', 'Site-approved remote visibility'] },
  { title: 'Infrastructure', icon: 'infrastructure' as const, description: 'Bring compatible information from distributed systems into a more accessible operating view.', uses: ['Water and environmental monitoring', 'Equipment and facility status', 'Multi-site reporting and data integration'] },
  { title: 'Logistics and field operations', icon: 'route' as const, description: 'Consider fleet and field information when tracking devices, policies and delivery scope are in place.', uses: ['Vehicle location and status data', 'Fuel and utilization reporting', 'Operational records from approved systems'] },
]

export const lifecycle = [
  { number: '01', title: 'Understand the need', text: 'Clarify the operating question, people involved, systems and site constraints.' },
  { number: '02', title: 'Design the solution', text: 'Agree scope, components, data access, responsibilities and acceptance criteria.' },
  { number: '03', title: 'Connect systems and assets', text: 'Coordinate compatible devices, integrations and commissioning with site teams.' },
  { number: '04', title: 'Put information to work', text: 'Configure useful dashboards, alerts and reports, then review them with users.' },
  { number: '05', title: 'Support and improve', text: 'Set support ownership and adjust the solution as needs and evidence develop.' },
]

export const faqs = [
  { question: 'Are all four offering pools separate products?', answer: 'They are connected capabilities. A project can start with one clear need, such as business systems, equipment monitoring, operational analysis or AI oversight, and include related work only when it is useful and agreed.' },
  { question: 'Does monitoring mean Memoire will control our equipment?', answer: 'No. Monitoring, analysis and recommendations are separate from direct control. Changes to equipment or safety-critical systems require a separately approved scope, compatible site-authorized systems and qualified personnel.' },
  { question: 'Do you use one fixed platform or hardware range?', answer: 'The appropriate sensors, devices, software and integrations depend on the site, requirements, compatibility, licensing and approvals. This site does not assume Memoire owns a proprietary IoT platform or hardware.' },
  { question: 'Can Memoire confirm that an AI system is compliant?', answer: 'No blanket compliance or certification is implied. Governance work can help organize inventories, risks, controls and evidence. Applicability and legal interpretation should be reviewed with qualified counsel.' },
]

export const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': { title: 'Memoire Ventures | IT, IoT and AI Governance for Operations', description: 'Memoire connects business IT, physical operations and AI. One accountable partner from first assessment to ongoing support.' },
  '/solutions': { title: 'Solutions | Memoire Ventures', description: 'Explore four connected offering pools spanning IT, IoT, operations intelligence and AI governance.' },
  '/solutions/it-solutions': { title: 'IT Solutions | Memoire Ventures', description: 'Technology planning, software, integration and support shaped around business needs.' },
  '/solutions/iot-solutions': { title: 'IoT Solutions | Memoire Ventures', description: 'Connect compatible equipment, utilities and systems for clearer operational monitoring.' },
  '/solutions/ai-infrastructure-intelligence': { title: 'AI Infrastructure and Operations Intelligence | Memoire Ventures', description: 'Organize operational information and use suitable analytics to support human decisions.' },
  '/solutions/ai-governance-risk': { title: 'AI Governance and Risk | Memoire Ventures', description: 'Inventory AI use, organize oversight and keep risk review and accountability visible.' },
  '/industries': { title: 'Industries | Memoire Ventures', description: 'Explore use cases for manufacturing, commercial facilities, utilities, infrastructure and field operations.' },
  '/services': { title: 'How We Work | Memoire Ventures', description: 'A practical project lifecycle from discovery and design through integration, monitoring and support.' },
  '/about': { title: 'About | Memoire Ventures', description: 'Memoire Ventures brings IT, connected operations, analytics and AI governance into one enterprise technology business.' },
  '/contact': { title: 'Contact | Memoire Ventures', description: 'Tell Memoire Ventures what your organization needs to connect, understand or manage.' },
  '/privacy': { title: 'Privacy Policy Draft | Memoire Ventures', description: 'Draft privacy policy for Memoire Ventures. Requires completion and qualified legal review before publication.' },
  '/terms': { title: 'Terms Draft | Memoire Ventures', description: 'Draft website terms for Memoire Ventures. Requires completion and qualified legal review before publication.' },
}
