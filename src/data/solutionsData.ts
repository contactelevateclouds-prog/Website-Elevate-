export type PracticeKey = 'erp' | 'crm' | 'custom';

export interface SolutionModule {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  outcomeMetric: string;
  inquiryOption: string;
}

export interface PracticeArea {
  key: PracticeKey;
  label: string;
  headline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  featured: SolutionModule;
  supporting: SolutionModule[];
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    key: 'erp',
    label: 'ERP Systems',
    headline: 'Unified ledger, procurement, and multi-warehouse operations',
    description:
      'Replace fragmented spreadsheets with an audited enterprise resource backbone connecting accounting, MRP, inventory, and workforce payroll.',
    imageSrc: '/src/assets/images/erp_supply_chain_1796659066785.jpg',
    imageAlt: 'Automated warehouse distribution floor running Elevateclouds ERP barcode tracking',
    imageCaption: 'Real-time multi-warehouse replenishment and barcode dispatch workflows',
    featured: {
      id: 'erp-supply-chain',
      title: 'Supply Chain, Procurement & Multi-Warehouse Inventory',
      summary:
        'Synchronize vendor purchase orders, automated reorder rules, barcode/RFID bin tracking, and bill-of-materials planning across plants in real time.',
      deliverables: [
        'Automated MRP & reorder threshold triggers',
        'Multi-location lot, batch & serial traceability',
        'Vendor portal with three-way invoice matching',
      ],
      outcomeMetric: '42% faster order fulfillment cycle',
      inquiryOption: 'ERP Implementation',
    },
    supporting: [
      {
        id: 'erp-finance',
        title: 'Finance, General Ledger & Tax Compliance',
        summary:
          'Automate accounts payable/receivable, bank feeds, multi-currency consolidation, and statutory e-invoicing with immutable audit trails.',
        deliverables: [
          'Multi-entity P&L and balance sheet rollup',
          'Automated bank reconciliation rules',
          'GST / VAT e-invoicing & compliance exports',
        ],
        outcomeMetric: '5-day faster monthly book close',
        inquiryOption: 'ERP Implementation',
      },
      {
        id: 'erp-hrms',
        title: 'HRMS, Attendance & Payroll Engine',
        summary:
          'Centralize onboarding, biometric shift attendance, statutory deductions, leave approvals, and employee self-service portals.',
        deliverables: [
          'Biometric & geo-fenced attendance sync',
          'Automated statutory payroll & payslips',
          'Departmental expense & approval workflows',
        ],
        outcomeMetric: 'Zero manual payroll reconciliation',
        inquiryOption: 'ERP Implementation',
      },
    ],
  },
  {
    key: 'crm',
    label: 'CRM Platforms',
    headline: 'Structured revenue pipelines from first touch to renewal',
    description:
      'Equip sales, marketing, and support teams with a single customer record—automating lead assignment, CPQ quoting, and SLA ticket routing.',
    imageSrc: '/src/assets/images/hero_enterprise_ops_1796659066246.jpg',
    imageAlt: 'Enterprise revenue operations briefing in glass conference room',
    imageCaption: 'Unified pipeline visibility across field sales, inside sales, and account management',
    featured: {
      id: 'crm-sales',
      title: 'Sales Force Automation & CPQ Quoting',
      summary:
        'Eliminate stalled deals with territory-based lead routing, automated follow-up cadences, tiered pricing approvals, and live revenue forecasting.',
      deliverables: [
        '360-degree account & stakeholder hierarchy',
        'Configure-Price-Quote (CPQ) PDF generation',
        'Quota tracking and stage-weighted forecasting',
      ],
      outcomeMetric: '3.1x faster inbound lead response',
      inquiryOption: 'CRM Solution',
    },
    supporting: [
      {
        id: 'crm-omnichannel',
        title: 'Omnichannel Lead Capture & Nurture',
        summary:
          'Route inquiries from web forms, WhatsApp Business, telephony, and email campaigns directly into segmented nurture sequences.',
        deliverables: [
          'WhatsApp Business & email API sync',
          'Deduplication & enrichment on capture',
          'Campaign-to-closed-won attribution',
        ],
        outcomeMetric: '+38% qualified pipeline conversion',
        inquiryOption: 'CRM Solution',
      },
      {
        id: 'crm-service',
        title: 'Customer Support & Field SLA Desk',
        summary:
          'Resolve client issues within contracted SLAs using priority escalation rules, self-service ticket portals, and field technician dispatch.',
        deliverables: [
          'Contracted SLA countdown & escalation',
          'Branded customer portal & knowledge base',
          'CSAT survey tracking per ticket',
        ],
        outcomeMetric: '96.4% first-contact SLA adherence',
        inquiryOption: 'CRM Solution',
      },
    ],
  },
  {
    key: 'custom',
    label: 'Custom Engineering',
    headline: 'Bespoke applications, middleware, and resilient cloud architecture',
    description:
      'When off-the-shelf modules hit a ceiling, our engineers build custom portals, real-time API middleware, and zero-downtime cloud infrastructure.',
    imageSrc: '/src/assets/images/engineering_studio_1796659068669.jpg',
    imageAlt: 'Senior software architects designing distributed ERP middleware in studio',
    imageCaption: 'Dedicated product engineers building fault-tolerant APIs and enterprise web portals',
    featured: {
      id: 'custom-apps',
      title: 'Custom Enterprise Portals & SaaS Engineering',
      summary:
        'Architect and ship bespoke B2B dealer portals, vendor marketplaces, and mobile field apps engineered for strict role-based security.',
      deliverables: [
        'TypeScript, React, Node.js, Python & .NET Core',
        'Role-based access control (RBAC) & SSO',
        'Companion iOS & Android field applications',
      ],
      outcomeMetric: '99.95% production service availability',
      inquiryOption: 'Custom Software',
    },
    supporting: [
      {
        id: 'custom-integration',
        title: 'Bi-Directional API & Middleware Sync',
        summary:
          'Bridge ERPs and CRMs with eCommerce storefronts, payment gateways, shipping carriers, and warehouse IoT scanners.',
        deliverables: [
          'Shopify, WooCommerce & marketplace sync',
          'Stripe, Razorpay & bank ERP connectors',
          'Idempotent retry queues & error alerting',
        ],
        outcomeMetric: '99.8% SKU & order sync accuracy',
        inquiryOption: 'Cloud & Integration',
      },
      {
        id: 'custom-cloud',
        title: 'Cloud Migration & DevOps Automation',
        summary:
          'Migrate legacy on-premise servers to containerized AWS or Azure environments with automated CI/CD, backups, and hardening.',
        deliverables: [
          'Docker, Kubernetes & Terraform IaC',
          'Automated daily snapshots & DR drills',
          'SOC2-aligned network & IAM hardening',
        ],
        outcomeMetric: '60% faster deployment velocity',
        inquiryOption: 'Cloud & Integration',
      },
    ],
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'ERP & CRM Implementation',
    description:
      'End-to-end discovery, gap mapping, module configuration, and rollout across Odoo, SAP Business One, Microsoft Dynamics 365, Zoho, and Salesforce.',
    scope: 'Architecture · Rollout · UAT',
  },
  {
    number: '02.',
    title: 'Custom Module & Plugin Engineering',
    description:
      'Extend core ERP and CRM platforms with industry-specific pricing engines, multi-tier approval matrices, and regulatory billing formats.',
    scope: 'Python · C# · TypeScript',
  },
  {
    number: '03.',
    title: 'Data Migration & Cleansing',
    description:
      'Extract, deduplicate, validate, and reconcile historical ledgers, customer records, and open balances from legacy systems with zero data loss.',
    scope: 'ETL Pipelines · Verification',
  },
  {
    number: '04.',
    title: 'API & Third-Party Integrations',
    description:
      'Unify payment gateways, courier aggregators, biometric hardware, and government e-invoicing portals directly inside your operational workflow.',
    scope: 'REST · GraphQL · Webhooks',
  },
  {
    number: '05.',
    title: 'Dedicated Engineering Teams',
    description:
      'Augment internal IT capacity with senior full-stack engineers, ERP functional consultants, QA automation specialists, and cloud architects.',
    scope: 'Full-Stack · Functional · QA',
  },
  {
    number: '06.',
    title: '24/7 Managed Support & AMC',
    description:
      'Proactive infrastructure monitoring, major version upgrades, security patching, and SLA-backed functional helpdesk coverage.',
    scope: '99.9% SLA · Monitoring · Upgrades',
  },
];

export interface PlatformGroup {
  category: string;
  items: string[];
}

export const PLATFORM_GROUPS: PlatformGroup[] = [
  {
    category: 'Enterprise ERP & CRM',
    items: ['Odoo Enterprise', 'SAP Business One', 'Microsoft Dynamics 365', 'Salesforce CRM', 'Zoho One', 'ERPNext'],
  },
  {
    category: 'Application Engineering',
    items: ['TypeScript & React', 'Next.js', 'Node.js', 'Python & FastAPI', '.NET Core', 'PostgreSQL & SQL Server'],
  },
  {
    category: 'Cloud, Data & BI',
    items: ['AWS Architecture', 'Microsoft Azure', 'Docker & Kubernetes', 'Terraform IaC', 'Power BI', 'Apache Kafka'],
  },
];

export interface ProcessPhase {
  step: string;
  title: string;
  duration: string;
  summary: string;
}

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01.',
    title: 'Discovery & System Blueprint',
    duration: 'Weeks 1–2',
    summary:
      'Shadow operational teams, audit legacy schemas, and produce a signed functional specification with fixed milestones.',
  },
  {
    step: '02.',
    title: 'Iterative Build & Customization',
    duration: 'Weeks 3–8',
    summary:
      'Configure core modules, develop custom extensions, and connect external APIs in verifiable two-week sprint reviews.',
  },
  {
    step: '03.',
    title: 'Data Migration & UAT Sign-Off',
    duration: 'Weeks 9–10',
    summary:
      'Execute trial migrations, validate opening trial balances, and complete role-based user acceptance testing.',
  },
  {
    step: '04.',
    title: 'Go-Live, Training & Managed AMC',
    duration: 'Week 11+',
    summary:
      'Conduct hands-on department training, provide dedicated launch hypercare, and transition into SLA-backed support.',
  },
];

export interface CaseStudy {
  sector: string;
  location: string;
  title: string;
  challengeAndSolution: string;
  metricValue: string;
  metricContext: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    sector: 'Precision Manufacturing',
    location: '4 Plants',
    title: 'Multi-Plant ERP Rollout & Automated MRP',
    challengeAndSolution:
      'Consolidated four regional factories off disconnected spreadsheets onto a single multi-company ERP managing bill of materials, shop-floor scheduling, and automated GST billing.',
    metricValue: '42% faster',
    metricContext: 'order-to-dispatch cycle within 90 days of cutover',
  },
  {
    sector: 'B2B Industrial Services',
    location: '65 Sales Reps',
    title: 'Unified CRM & Automated Territory Routing',
    challengeAndSolution:
      'Integrated inbound web forms, WhatsApp Business inquiries, and field dialers into a central CRM with instant territory routing and automated CPQ quote approvals.',
    metricValue: '3.1x faster',
    metricContext: 'median first response time on qualified inbound RFQs',
  },
  {
    sector: 'Omnichannel Retail',
    location: '18,000+ SKUs',
    title: 'Real-Time Storefront-to-ERP Inventory Middleware',
    challengeAndSolution:
      'Engineered an idempotent event-driven sync layer connecting eCommerce storefronts, retail POS terminals, and central warehouse accounting ledgers.',
    metricValue: '99.8%',
    metricContext: 'real-time stock accuracy across online and retail channels',
  },
];
