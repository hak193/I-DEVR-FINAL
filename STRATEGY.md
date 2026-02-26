# I-Devr Code LLC - Site Strategy & Architecture

## 1. Site Strategy and Information Architecture

### Primary Audiences & Pain Points
1. **SMB Founders / Non-Technical Leaders**
   - *Pain Points:* Need a reliable technical partner to build their core product; fear of being overcharged or left with unmaintainable code; lack of clarity on security risks.
   - *Intent:* Find a trustworthy, authoritative team that can translate business goals into secure, scalable software.
2. **Technical Leaders (CTOs, VPs of Engineering)**
   - *Pain Points:* Internal team is at capacity; need specialized expertise in security hardening, cloud infrastructure, or complex integrations; require technical due diligence.
   - *Intent:* Evaluate technical depth, review case studies, and augment their team with senior, red-team informed engineers.
3. **Agencies / Consultancies**
   - *Pain Points:* Need a white-label or reliable dev partner to execute complex builds for their clients; require strict confidentiality and security.
   - *Intent:* Assess delivery capabilities, process maturity, and partnership models.

### Site Map
- **Home:** High-impact overview, value proposition, top services, and clear CTAs.
- **Services:**
  - Custom Web Applications
  - Mobile App Development
  - Automation & Workflow Engineering
  - Secure API & Systems Integration
  - Cloud & DevOps
  - Security & Red-Team-Informed Reviews
  - Technical Due Diligence
- **Products / Solutions:** Productized, fixed-scope offerings.
- **Case Studies / Portfolio:** Deep dives into past engagements, focusing on business outcomes and technical architecture.
- **Pricing / How We Engage:** Transparent overview of engagement models (retainer, fixed-bid, team augmentation).
- **About / Team:** Studio history, core philosophy (security-first), and key personnel.
- **Blog / Insights / Lab:** Technical write-ups, security advisories, and open-source contributions.
- **Client Portal (Login):** Secure access to project status, assets, and communications.
- **Contact / Book a Consultation:** Frictionless scheduling and scoping intake.

## 2. Products and Services – Detailed Definitions

### Core Services
* **Custom Web Applications:** Secure, high-performance web platforms tailored to complex business logic.
* **Mobile App Development:** Native and cross-platform mobile experiences with hardened API backends.
* **Automation & Workflow Engineering:** Eliminating manual overhead through robust, error-resistant automation pipelines.
* **Secure API & Systems Integration:** Connecting disparate enterprise systems with zero-trust architecture.
* **Cloud & DevOps:** CI/CD implementation, infrastructure as code, and continuous observability.
* **Security & Red-Team-Informed Reviews:** Offensive security assessments to identify and remediate vulnerabilities before deployment.
* **Technical Due Diligence:** Comprehensive codebase and architecture audits for M&A or investment rounds.

### Productized Offers
1. **"MVP in 6–8 Weeks"**
   - *Positioning:* Launch your core product rapidly without compromising on security or future scalability.
   - *Value Points:* Predictable timeline and budget; production-ready, secure architecture; seamless transition to iterative development.
   - *Ideal Client:* Seed-stage startups or enterprise innovation labs needing to prove market fit quickly.
2. **"Legacy to Cloud" Modernization**
   - *Positioning:* Safely migrate and refactor aging on-premise systems to resilient, scalable cloud infrastructure.
   - *Value Points:* Reduced operational overhead; enhanced disaster recovery; zero-downtime migration strategies.
   - *Ideal Client:* Established SMBs outgrowing their current infrastructure.
3. **"Security Hardening Sprint"**
   - *Positioning:* A focused, red-team informed audit and remediation sprint to secure your critical assets.
   - *Value Points:* Actionable vulnerability report; immediate patching of critical flaws; implementation of security best practices.
   - *Ideal Client:* Companies preparing for compliance audits (SOC2, HIPAA) or recovering from a near-miss.
4. **"Automation Fast-Track"**
   - *Positioning:* Reclaim hundreds of hours by automating your most error-prone, repetitive business workflows.
   - *Value Points:* Custom API connectors; RPA implementation; immediate ROI through reduced manual labor.
   - *Ideal Client:* Operations-heavy businesses with disconnected SaaS tools.
5. **"Codebase Health & Risk Audit"**
   - *Positioning:* An unbiased, deep-dive assessment of your software's architecture, technical debt, and security posture.
   - *Value Points:* Clear technical roadmap; identification of hidden risks; actionable refactoring recommendations.
   - *Ideal Client:* Investors conducting due diligence, or new CTOs inheriting a legacy codebase.

## 3. Home Page – Full Content Draft

*(See the implemented React application for the full Home Page experience.)*

## 4. Client Portal & Logged-In Experience

### Conceptual Structure
A secure, unified dashboard where clients have complete transparency into their engagements.

### Main Navigation
- **Dashboard:** High-level overview of active projects, next milestones, and recent activity.
- **Projects & Milestones:** Detailed timeline, current sprint status, and blockers.
- **Artifacts & Docs:** Secure vault for architecture diagrams, API documentation, and design assets.
- **Credentials Vault:** Zero-knowledge or heavily encrypted sharing of necessary secrets.
- **Support & Tickets:** Issue tracking, change requests, and SLA monitoring.
- **Invoices & Billing:** Payment history and upcoming statements.

### Data Objects
- `Projects` (Status, Health, Timeline)
- `Milestones` (Deliverables, Due Dates, Approval Status)
- `Tickets` (Priority, Type, Resolution)
- `Documents` (Versioned files, Links)
- `Environments` (Links to Dev/Staging/Prod, Uptime status)
- `Invoices` (Amount, Status, Due Date)
- `Contacts` (Stakeholders, Roles)

### Role Distinctions
- **Founder / Exec:** Sees high-level health, billing, and major milestone approvals.
- **CTO / Technical Lead:** Sees detailed API docs, environment status, codebase health metrics, and technical tickets.
- **Operations Lead:** Focuses on workflow automation status, user acceptance testing, and support tickets.

## 5. AI Integration Concept

### Public-Facing "Ask I-Devr" Assistant
- *Purpose:* Qualify leads, explain technical concepts in plain English, and guide users to the right productized service.
- *Journeys:* "What is the difference between your MVP build and a standard agency build?" -> Explains security-first approach -> Prompts to book a scoping call.
- *Guardrails:* Cannot provide specific pricing beyond published ranges; hands off to a human scheduling link if the user asks complex architectural questions.
- *Data Sources:* Public site content, sanitized anonymized case studies, published pricing/service matrices.

### Existing-Client Assistant
- *Purpose:* Provide instant project context and triage support requests.
- *Journeys:* "What is the status of the Stripe integration?" -> Summarizes latest Jira/Linear ticket and recent commits. "What happens if we add SSO to this sprint?" -> Explains potential timeline tradeoffs based on past velocity.
- *Guardrails:* Never executes code or modifies production infrastructure; clearly flags AI-generated summaries; escalates to the lead engineer for approval on scope changes.
- *Data Sources:* Client's specific project documentation, ticket history, milestone definitions, and approved architecture docs.

## 6. Technical and Implementation Guidance

### Stack Outline
- **Frontend:** Next.js (App Router) with React, styled using Tailwind CSS and Framer Motion for subtle, professional interactions.
- **Backend/API:** Node.js with TypeScript (or .NET Core for enterprise-grade strictness), utilizing tRPC or GraphQL for type-safe client-server communication.
- **Auth:** OAuth/OIDC via Microsoft Entra ID (formerly Azure AD) or Auth0, enforcing MFA and RBAC for the Client Portal.
- **Data Layer:** PostgreSQL (via Prisma or Drizzle ORM) for relational data (Projects, Tickets); Redis for caching and session management.
- **Integrations:**
  - *Email:* Resend or Postmark for transactional portal alerts.
  - *Calendaring:* Cal.com or Calendly API for scoping calls.
  - *Ticketing:* Linear or Jira API sync.
  - *Payments:* Stripe Connect for invoicing and retainer management.
- **Observability & Security:**
  - Datadog or Sentry for error tracking and APM.
  - Vercel/Cloudflare for edge caching, WAF, and DDoS protection.
  - GitHub Advanced Security and Snyk for continuous dependency scanning.
