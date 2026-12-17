import { TimelinePopup } from '../nmbrs-popup/nmbrs-popup.js';

const timelineData = [
    {
        date: "Dec 2026",
        title: "Catalogue Service & Pricing Integration",
        description: "Set the direction for prescriptions to be priced through a dedicated catalogue service instead of a proxy inside the PMS UI. Wrote the pricing contract and ADR, added service-to-service auth for price quotes (clinic-scoped API key, optional on-behalf-of user) and fixed legacy pricing defects (packaging divided twice, tax overrides ignored). Locked the behaviour in with contract tests and ran a spike on product unpacking (sale units, pricing and search)."
    },
    {
        date: "Nov 2026",
        title: "Backend Feature Toggles Platform",
        description: "Wrote a five-option proposal, put it to a team vote and ran a Statsig vs AWS AppConfig spike and PoC. Then built the platform end to end:<ul><li><strong>Runtime:</strong> evaluator, registry and AppConfig providers in their own project.</li><li><strong>Manifest:</strong> generated from code and synced to AppConfig on every deploy.</li><li><strong>Control Panel:</strong> GitHub workflows that flip toggles in UAT/PROD with no direct AWS access, for faster incident response.</li><li><strong>Monitoring:</strong> Datadog monitors for an unreachable toggle store or default values being served.</li></ul>"
    },
    {
        date: "Oct 2026",
        title: ".NET Native AOT for the Company",
        description: "Moved our Lambdas to .NET Native AOT, cutting cold starts by 22% and memory by 50%. Added provided.al2023 Native AOT support to the company's shared CDK constructs library (v12.7.0), helped another team adopt it, presented the approach to the tribe, and added OpenTelemetry tracing so AOT Lambdas keep full Datadog APM visibility."
    },
    {
        date: "Oct 2026",
        title: "Security Hardening & Ephemeral Environments",
        description: "Moved Datadog credentials out of plaintext Lambda environment variables into a CDK-owned secrets stack. Closed a gap where IAM and security-group changes reached PROD with automatic approval: deploys now stop when a change broadens permissions, and every PR gets a cdk diff. Built a least-privilege reaper and nightly report for PR stacks stuck in DELETE_FAILED."
    },
    {
        date: "Oct 2026",
        title: "Golden Path & AI Readiness",
        description: "Got our services assessed on the company's Engineering Health platform. Made the repos AI-ready with agent configurations, removed packages deprecated by the Tech Radar, adopted NuGet Central Package Management and replaced hard-coded monitor names with stable ones."
    },
    {
        date: "Sep 2026",
        title: "Reserved & External Prescriptions",
        description: "Shipped new prescribing flows in the PMS UI: treatment details for reserved drugs, review, label printing and confirmation, plus reprinting a label or prescription from the Treatments table, with external prescriptions and reserved status behind feature flags. A spike on pre-filling \"Responsible vet\" showed the underlying mechanism was unsound, which changed the scope of the epic."
    },
    {
        date: "Sep 2026",
        title: "Infrastructure-as-Code Review",
        description: "Led a review of our CDK stacks and fixed what it found: feature flags still set for CDK 2.20 while running 2.260, wrong log retention in prod, hard-coded ARNs, conflicting event-bus lookups and fragile explicit resource names. Also stopped monitors from paging when there was simply no data."
    },
    {
        date: "Aug 2026",
        title: "DORA Metrics & Data-Driven Discovery",
        description: "Wrote an RFC to bring Datadog DORA and deployment metrics to the PMS UI across every team that owns part of it. Ran data spikes on production clinic databases in Canada and France so product decisions rested on real usage, not assumptions."
    },
    {
        date: "Jul 2026",
        title: "Self-Hosted Nx Remote Cache",
        description: "Built and ran a self-hosted Nx remote cache (ECS Fargate, S3 and EFS, with scoped read/write tokens) wired into CI, which keeps working if the cache is down. Result: PROD deploys 40% faster, poller deploys 52% faster on PRs and UAT 24% faster. Presented the results to the team and the company."
    },
    {
        date: "Jul 2026",
        title: "Prescription & Dispense Flows Documented",
        description: "Reverse-engineered the legacy prescription and dispense subsystem, including the product state chain (e.g. Reserved → Delivered) and refills, documented it in four flow diagrams, and mapped the gaps between the legacy core and our new writeback service."
    },
    {
        date: "Jul 2026",
        title: "Performance Testing Platform",
        description: "Took ownership of performance testing and turned the k6 suite into a product: a CLI with endpoint selection, input validation, fail-fast, auto-abort on high failure rates, clearly named reports, linting and CI. Tests run on demand from GitHub, split per service and wired into the Prescription Service pipeline."
    },
    {
        date: "Jun 2026",
        title: "Prescriptions in the PMS",
        description: "Delivered the first prescription experience for vets: a details modal in the Treatments table, multiple dosages and dispenses, treatment end-date and dispense-unit calculations, and a new product-details endpoint. Published C4 architecture diagrams and added our events to the company EventCatalog."
    },
    {
        date: "May 2026",
        title: "Event-Driven Prescription Service & Writeback",
        description: "Co-authored the RFCs for an event-driven Prescription Service (architecture, producer, consumer and API design) and built it:<ul><li><strong>Transactional Outbox:</strong> DynamoDB Streams → EventBridge → SQS, so no event is lost.</li><li><strong>Writeback Consumer:</strong> writes signed prescriptions back into the legacy PMS, with idempotency and failure events.</li><li><strong>Security:</strong> AES-GCM-encrypted pagination tokens and AWS Secrets Manager.</li><li><strong>Observability as Code:</strong> Datadog dashboards and alerts in Terraform.</li></ul>"
    },
    {
        date: "Apr 2026",
        title: "Faster Deployments & Contract Testing",
        description: "Audited the PMS Proxy pipeline (14–18 min per PR deploy) and delivered quick, medium and strategic fixes. Added build-time API contract checks against OpenAPI, introduced ADRs in the monorepo with a registry that tracks every RFC and ADR, and fixed a race condition that caused 500s on patient visits."
    },
    {
        date: "Mar 2026",
        title: "Market Discovery: Canada & France",
        description: "Bridged product and tech by researching how prescriptions work in each market: prescription types and volumes in Canada; in France, veterinary drug classification (AMM authorisation and dispensing conditions) and the clinical attributes in the product catalogue. The findings shaped the scope of the Prescriptions MVP."
    },
    {
        date: "Mar 2026",
        title: "Appointments Card Redesign",
        description: "Built a filtered-appointments endpoint that removes non-medical entries (phone calls, emails) from the Medical Overview, and turned the appointments timeline into a component the whole Clinical Notes app can reuse."
    },
    {
        date: "Feb 2026",
        title: "Infrastructure RFCs & ADRs",
        description: "Led a series of RFCs and ADRs to cut the cost and complexity of the PMS Proxy monorepo: shared security groups, IAM roles consolidated per service, ~205 resources removed, conditional and Lambda-scoped deployments, and restored logging resilience. By my estimate this halved the proxy's annual costs. The Platform team then turned my proposal for Datadog-only logging into a company-wide ADR."
    },
    {
        date: "Feb 2026",
        title: "Multi-Tenant Observability",
        description: "Added clinicId and country to traces and logs so Datadog can be filtered per clinic and per country, and wrote the troubleshooting and observability guide the team uses during incidents. Set a yearly development roadmap with leadership goals."
    },
    {
        date: "Jan 2026",
        title: "Monorepo Pipelines & Medical Overview",
        description: "Changed the monorepo so only affected services deploy (Nx affected), stacks are destroyed in parallel and test environments are cleaned up properly. Added an SQS dispatcher and DynamoDB distributed locking for the multi-tenant pollers. In the Medical Overview, made every prescribed drug visible, including bypasses and OTC sales, and removed legacy feature toggles."
    },
    {
        date: "Dec 2025",
        title: "Observability as Code",
        description: "Defined the alerting strategy for system degradation and moved Datadog monitors, dashboards and synthetic API tests into Terraform. Chose RUM plus Playwright over Datadog synthetic browser tests after a PoC, and used GitHub Scientist to compare old and new SQL in production, which led to new database indexes."
    },
    {
        date: "Nov 2025",
        title: "Joined IVC Evidensia",
        description: "Joined the Pre-Consultation team (later Voyagers), building the Medical Overview and Clinical Notes app that vets use before and during consultations, on top of legacy practice management systems."
    }
];

class CustomIvcPopup extends TimelinePopup {
    static popupTitle = 'IVC Evidensia Journey';
    static timelineData = timelineData;
}

window.customElements.define('custom-ivc-popup', CustomIvcPopup);
