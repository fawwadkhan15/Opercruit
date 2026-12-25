import { Users, Search, Filter, ClipboardList, Crown, Compass, Layers, TrendingUp, Headphones, Building2, FileText, Database, Settings, Workflow, Cpu, HeartPulse, Landmark, ShoppingCart, Briefcase, Store, Factory, Target, Eye, Gem, ShieldCheck, Zap, Globe, BarChart3 } from 'lucide-react'

// Set one of these to make the contact form deliver real messages.
export const CONTACT_EMAIL = 'hello@opercruit.example'   // used for the "open in email app" fallback
export const FORM_ENDPOINT = ''                           // e.g. a Formspree/your API URL (JSON POST)

export const rpo = [
  [Users, 'Recruitment Process Outsourcing', 'Flexible recruitment delivery tailored to hiring needs across industries and international markets.'],
  [Search, 'Talent Research & Sourcing', 'Targeted candidate identification, talent mapping, research and verified shortlists.'],
  [Filter, 'Candidate Qualification', 'Structured screening aligned with each client’s agreed role requirements.'],
  [ClipboardList, 'Recruitment Operations', 'Candidate pipeline coordination, CRM updates, scheduling and progress reporting.'],
  [Crown, 'Executive & Specialist Search Support', 'Research-driven support for complex, senior and niche recruitment assignments.'],
  [Compass, 'Recruitment Strategy Support', 'Market intelligence, sourcing plans and recruiting workflow recommendations.'],
  [Layers, '180° & 360° Recruitment Support', 'Resourcing, client development and end-to-end agency desk assistance.'],
  [TrendingUp, 'Flexible Delivery Capacity', 'Project-based, dedicated or ongoing support that adapts to changing workloads.'],
]
export const bpo = [
  [Headphones, 'Customer & Client Support', 'Structured communication and administrative coordination for service teams.'],
  [Building2, 'Back-Office Operations', 'Reliable support for recurring operational and processing tasks.'],
  [FileText, 'Administrative Assistance', 'Organised documentation, scheduling, data processing and workflow support.'],
  [Database, 'CRM & Data Management', 'Record maintenance, research, verification, enrichment and reporting support.'],
  [Settings, 'Operations Consulting', 'Process mapping, handovers, workflow documentation and quality improvement.'],
  [Workflow, 'Business Development Support', 'Prospect research, lead identification and pipeline administration.'],
  [Cpu, 'Dedicated Offshore Teams', 'Remote delivery capacity aligned with your business systems and working hours.'],
]
export const technology = [
  [Cpu, 'Web Development', 'Responsive business websites, landing pages and digital experiences tailored to your goals.'],
  [Layers, 'Web & Mobile Applications', 'Application design and development for internal teams and customer-facing products.'],
  [Database, 'Custom Software & Integrations', 'Workflow-specific tools, API integrations, reporting systems and software enhancements.'],
  [Workflow, 'AI & Intelligent Automation', 'Practical automation that reduces repetitive work and improves operational visibility.'],
  [Settings, 'IT Consulting & Digital Transformation', 'Technical discovery, process analysis, systems planning and improvement roadmaps.'],
  [ShieldCheck, 'Website & Application Support', 'Ongoing maintenance, testing and support options agreed for each project.'],
]
export const industries = [
  ['staffing', Users, 'Staffing & Recruitment', 'RPO, offshore recruiting and business development support for agencies and staffing firms.'],
  ['technology', Cpu, 'Information Technology', 'Research and recruitment support for technology, software and digital roles.'],
  ['legal', Briefcase, 'Legal Services', 'Talent intelligence and recruitment support for law firms and legal teams.'],
  ['accounting', Landmark, 'Accounting & Finance', 'Recruitment and research support for accounting, audit, tax and finance teams.'],
  ['healthcare', HeartPulse, 'Healthcare & Life Sciences', 'Role-specific sourcing and operational support subject to agreed compliance requirements.'],
  ['banking', Landmark, 'Banking & Insurance', 'Research and support for financial institutions, insurers and professional teams.'],
  ['engineering', Settings, 'Engineering & Construction', 'Specialist hiring research and operational capacity for technical projects.'],
  ['manufacturing', Factory, 'Manufacturing', 'Support for production, operations, engineering and supply-chain recruiting.'],
  ['retail', Store, 'Retail & E-commerce', 'Hiring research and back-office support for retail and online businesses.'],
  ['energy', Zap, 'Energy & Utilities', 'Talent sourcing support for energy, utilities and infrastructure organisations.'],
  ['logistics', Building2, 'Logistics & Supply Chain', 'Research for distribution, procurement, transportation and operations roles.'],
  ['education', FileText, 'Education', 'Research and recruitment support for education providers and learning organisations.'],
  ['realestate', Building2, 'Real Estate', 'Talent and operational research for property and real-estate businesses.'],
  ['hospitality', Headphones, 'Hospitality', 'Flexible research and operations support for hospitality employers.'],
  ['telecom', Globe, 'Telecommunications', 'Sourcing support for network, infrastructure, engineering and customer-facing teams.'],
  ['sales', TrendingUp, 'Sales & Marketing', 'Candidate sourcing and business development support for revenue teams.'],
  ['professional', Briefcase, 'Professional Services', 'Research, sourcing and operational support for specialised service firms.'],
]
export const why = [
  [Globe, 'Global Perspective', 'Cross-border collaboration designed around your market and working hours.'],
  [Zap, 'Flexible Delivery', 'Adaptable support models aligned with your capacity and priorities.'],
  [ShieldCheck, 'Clear Accountability', 'Documented expectations, responsible data handling and transparent communication.'],
  [BarChart3, 'People + Technology', 'Skilled professionals supported by practical tools and intelligent workflows.'],
]
export const process = [
  ['Discover', 'Understand your objectives, existing systems and delivery requirements.'],
  ['Design', 'Define the scope, roles, workflows and success measures.'],
  ['Deploy', 'Onboard the agreed resources and establish collaboration.'],
  ['Deliver', 'Execute, communicate progress and review agreed outcomes.'],
  ['Optimise', 'Use feedback and insights to continuously refine delivery.'],
]
// These are verifiable counts of what this website presents, NOT company performance claims.
export const stats = [[3, '', 'Solution divisions'], [21, '', 'Capabilities highlighted'], [17, '', 'Industry sectors represented'], [5, '', 'Delivery stages']]
// Internal brand principles, deliberately not presented as invented client testimonials.
export const testimonials = [
  ['Skilled professionals deserve access to meaningful opportunities, regardless of geography.', 'People', 'Global talent and career opportunity'],
  ['Thoughtful delivery and transparent workflows create stronger business partnerships.', 'Processes', 'Accountable and adaptable operations'],
  ['Practical technology works best when it improves the work people do.', 'Technology', 'Software, integration and automation'],
]
export const values = [[Target, 'Client Outcomes', 'Build solutions around the goals and requirements of each client.'], [ShieldCheck, 'Integrity', 'Communicate honestly and handle information responsibly.'], [Users, 'People First', 'Respect talent and create pathways to professional opportunity.'], [Zap, 'Adaptability', 'Respond to changing workloads, tools and market conditions.'], [Gem, 'Quality', 'Aim for thoughtful, consistent delivery across engagements.'], [Globe, 'Partnership', 'Work closely with clients as an extension of their teams.']]
// Aspirational growth roadmap, NOT a claim about completed historical milestones.
export const timeline = [
  ['Foundation', 'Recruitment expertise', 'Build on research, talent sourcing and recruitment support as the foundation of our services.'],
  ['Operations', 'Business support', 'Extend the offering with dependable offshore delivery and operational services.'],
  ['Digital', 'Technology solutions', 'Develop websites, applications, integrations and practical automation services.'],
  ['Global', 'International collaboration', 'Serve businesses across markets with tailored, responsible delivery models.'],
  ['Forward', 'Shared growth', 'Continue creating opportunities for ambitious businesses and talented professionals.'],
]
export const mission = [[Target, 'Our Mission', 'To connect global businesses with skilled talent, dependable operations and thoughtful technology solutions.'], [Eye, 'Our Vision', 'To make global collaboration more accessible by bringing people, processes and technology together.']]
