/**
 * Portfolio Data Configuration
 * ----------------------------
 * Edit the personalInfo fields below to add your name and contact links.
 */

window.PORTFOLIO_DATA = {
  personalInfo: {
    name: "Full-Stack Backend Engineer", // Replace with your full name, e.g. "Rahul Nair"
    brandTag: "NITHIL A",
    brandScrollTags: [
      "Backend Developer",
      "Full-Stack Developer",
      "MERN Stack Developer"
    ],
    role: "Backend-Focused Full-Stack Developer",
    experienceYears: "4.3",
    location: "Kerala / Bangalore, India",
    availability: "Open to Backend & Full-Stack Opportunities",
    email: "nithilpanangattiri@gmail.com",
    github: "https://github.com/Nithil-A",
    linkedin: "www.linkedin.com/in/nithil-a-",
    summary:
      "Results-driven Backend-Focused Full-Stack Developer with 4.3 years of experience designing, developing, and scaling high-performance web applications and enterprise platforms. Specializing in Node.js, Express.js, TypeScript, React.js, MongoDB, PostgreSQL, and MySQL, with deep expertise in architecting RESTful, GraphQL, and tRPC APIs, multi-level approval workflows, and AI-powered automation using OpenAI. Proven track record of leveraging AI-assisted development workflows (Cursor IDE, Claude Opus, Codex) to accelerate delivery while maintaining clean, secure, and production-grade code."
  },

  typingRoles: [
    "RESTful, GraphQL & tRPC APIs",
    "Multi-Level Approval Workflows",
    "OpenAI Expense & Quote Automation",
    "Node.js, Express.js & TypeScript Systems",
    "MongoDB, PostgreSQL & MySQL Engineering"
  ],

  stats: [
    { value: 4.3, suffix: " yrs", label: "Experience", decimals: 1 },
    { value: 3, suffix: "", label: "Tech Companies", decimals: 0 },
    { value: 3, suffix: "", label: "API Paradigms (REST · GraphQL · tRPC)", decimals: 0 },
    { value: 20, suffix: "+", label: "Core & AI Technologies", decimals: 0 }
  ],

  apiPlayground: {
    profile: {
      method: "GET",
      endpoint: "/api/v1/engineer/profile",
      status: "200 OK",
      latency: "14ms",
      payload: {
        role: "Backend-Focused Full-Stack Developer",
        experience: "4.3 years",
        apiArchitecture: ["RESTful APIs", "GraphQL (PostGraphile)", "tRPC (Type-Safe)"],
        databases: ["MongoDB", "PostgreSQL", "MySQL"],
        aiIntegration: "OpenAI API (Invoice Extraction & NL Quote Parsing)",
        aiTooling: ["Cursor IDE", "Claude Opus", "OpenAI Codex"]
      }
    },
    graphql: {
      method: "POST",
      endpoint: "/graphql",
      status: "200 OK",
      latency: "19ms",
      payload: {
        query: "query GetBackendCapabilities { ... }",
        data: {
          engine: "PostGraphile + Node.js + Express + tRPC",
          database: "PostgreSQL (Optimized Queries & Migrations)",
          storage: "AWS S3 (Image & Video Media Pipeline)",
          security: ["JWT", "OAuth", "Role-Based Access Control (RBAC)"],
          uiIntegration: ["React.js", "TypeScript", "PrimeReact", "Tailwind CSS"]
        }
      }
    },
    crm: {
      method: "POST",
      endpoint: "/api/v1/travel-crm/trip/approve",
      status: "201 Created",
      latency: "22ms",
      payload: {
        module: "B2B Corporate Travel CRM",
        services: [
          "Flight",
          "Hotel",
          "Transfer (Local & International)",
          "Visa (Inbound & Outbound)",
          "Insurance",
          "Meet & Assist",
          "Train",
          "Private Jet",
          "Cargo",
          "International Driving License"
        ],
        suppliers: [
          "Amadeus",
          "Sabre",
          "YGG (Yanolja Go Global)",
          "Expedia",
          "Hotelbeds",
          "Viator",
          "Tune Protect"
        ],
        aiAutomation: "OpenAI bill/invoice OCR & per-diem extraction",
        workflow: [
          "1. Employee creates trip & adds services",
          "2. Multi-level hierarchical approval check (scope & budget)",
          "3. Approver authorizes trip request",
          "4. Travel Agent issues ticket",
          "5. Corporate Admin verifies invoice & reimbursement"
        ]
      }
    }
  },

  experiences: [
    {
      id: "gewan",
      company: "Gewan Infotech",
      location: "Thrissur, Kerala",
      role: "Software Developer (Full-Stack / Backend)",
      period: "September 2025 – Present",
      isCurrent: true,
      projectTag: "Travel CRM · HRMS · OpenAI",
      summary:
        "Leading backend and full-stack architecture across flagship enterprise platforms—combining a B2B Corporate Travel CRM powered by OpenAI automation and multi-level approvals with an end-to-end type-safe Enterprise HRMS.",
      projects: [
        {
          title: "Project 1: B2B Corporate Travel CRM Platform",
          highlights: [
            "Multi-Module Architecture: Engineered a scalable B2B corporate travel management platform featuring dedicated portals for Corporate Admins, End Users (Employees), and Travel Agencies to streamline end-to-end flight, hotel, and transfer bookings.",
            "Configurable Multi-Level Approval Engine: Built dynamic hierarchical approval workflows allowing corporate admins to onboard employees, define multi-stage approvers, and enforce scope and budget controls before routing approved requests to travel agents for ticketing.",
            "AI-Powered Expense & Quote Automation: Integrated OpenAI APIs to automate bill and invoice data extraction for employee expense reimbursements and per-diem claims, as well as natural-language trip inquiry parsing to generate rapid travel quotes.",
            "Backend & Database Engineering: Designed normalized MongoDB schemas, built complex MongoDB aggregation pipelines for reporting, and developed high-throughput RESTful CRUD APIs containerized with Docker and deployed via CI/CD.",
            "AI-Accelerated Development: Leveraged AI-first development workflows using Cursor IDE alongside Claude Opus and OpenAI Codex to accelerate feature delivery, code refactoring, and automated test coverage."
          ],
          tech: ["Node.js", "Express.js", "TypeScript", "MongoDB", "React", "SCSS", "OpenAI", "Docker", "CI/CD"]
        },
        {
          title: "Project 2: Enterprise HRMS Application",
          highlights: [
            "End-to-End HR & Payroll System: Architected an internal HRMS platform with role-segregated Admin (HR/Owners) and Employee portals supporting onboarding, personal records, attendance tracking, leave workflows, payroll, compensation, and End-of-Service (EOS) calculations.",
            "Type-Safe APIs & Organizational Analytics: Built end-to-end type-safe APIs using tRPC, Node.js, and TypeScript backed by MySQL, delivering real-time financial reports and workforce analytics across multi-level organizational hierarchies."
          ],
          tech: ["Node.js", "TypeScript", "React", "tRPC", "MySQL"]
        }
      ]
    },
    {
      id: "coffeebeans",
      company: "Coffeebeans Consulting",
      location: "Bangalore",
      role: "Software Development Engineer",
      period: "November 2024 – September 2025",
      isCurrent: false,
      projectTag: "GraphQL & Full-Stack Systems",
      summary:
        "Engineered high-performance GraphQL backends, optimized relational data layers, and delivered responsive React interfaces in cross-functional product teams.",
      highlights: [
        "Built scalable and high-performance GraphQL APIs using Node.js, Express.js, PostgreSQL, and PostGraphile.",
        "Designed and maintained PostgreSQL schemas, implemented database migrations, and optimized queries.",
        "Implemented JWT-based authentication and Role-Based Access Control (RBAC) to secure API endpoints and manage user permissions.",
        "Integrated AWS S3 to handle image and video storage securely and efficiently.",
        "Integrated frontend screens with backend APIs, ensuring seamless functionality across modules.",
        "Developed responsive user interfaces using React.js, PrimeReact, PrimeFlex, and Tailwind CSS.",
        "Collaborated with cross-functional teams to deliver features, troubleshoot issues, and ensure clean code practices."
      ],
      tech: ["Node.js", "Express.js", "GraphQL", "PostGraphile", "PostgreSQL", "AWS S3", "JWT & RBAC", "React.js", "PrimeReact", "Tailwind CSS"]
    },
    {
      id: "squad",
      company: "Squad Technologies Pvt Ltd",
      location: "Thrissur, Kerala",
      role: "Backend / Full-Stack Developer",
      period: "March 2022 – September 2024",
      isCurrent: false,
      projectTag: "Moonstride · B2B Travel CRM",
      projectTitle: "B2B Travel CRM — Third-Party Inventory & Booking Engine (Moonstride)",
      externalApis: ["Viator API", "OneWay2Italy Tour API", "Cruise Booking API"],
      summary:
        "Built and maintained backend services and third-party supplier integrations for Moonstride, a B2B travel CRM and booking platform tailored for travel agencies, tour operators, and destination management companies. Focused on enabling users to search live travel inventory, inspect tour details, check real-time availability, compare pricing across suppliers, and complete bookings through centralized API configuration management.",
      highlights: [
        "Viator API Certification & Production Rollout: Integrated the Viator API, fulfilled all supplier certification criteria, and deployed the integration to production.",
        "Multi-Supplier Tour & Cruise Integration: Connected OneWay2Italy tour APIs and cruise booking APIs to support end-to-end search, detail views, availability checks, price comparison, and booking.",
        "Scalable REST APIs & Data Layer: Designed reusable, maintainable RESTful APIs in Node.js and Express.js backed by MongoDB and MySQL schemas, optimizing performance and reliability."
      ],
      workflow: [
        {
          title: "Supplier & API Configuration Management",
          detail:
            "Administrators and backend services manage supplier credentials, endpoints, and environment configurations so external inventory sources can be toggled and maintained cleanly without hardcoding supplier logic."
        },
        {
          title: "Inventory Search & Detail Retrieval",
          detail:
            "Users query tours, activities, and cruises through RESTful endpoints that aggregate and normalize responses from integrated third-party APIs (Viator, OneWay2Italy, and Cruise APIs) to display rich product details."
        },
        {
          title: "Availability & Price Comparison",
          detail:
            "The system checks real-time availability and presents comparative pricing options so travel agents and users can evaluate choices side by side."
        },
        {
          title: "Booking Execution & Persistence",
          detail:
            "Once a selection is confirmed, the platform processes the booking request with the supplier API and persists booking records, user states, and operational data across MongoDB and MySQL databases."
        },
        {
          title: "Authentication & Cross-Team Delivery",
          detail:
            "Protected endpoints using JWT and OAuth authentication/authorization while collaborating closely with frontend engineers to deliver seamless end-to-end booking flows."
        }
      ],
      tech: ["Node.js", "Express.js", "JavaScript", "REST APIs", "MongoDB", "MySQL", "JWT", "OAuth"]
    }
  ],

  crmServices: [
    "Flight",
    "Hotel",
    "Transfer (Local & International)",
    "Visa (Inbound & Outbound)",
    "Insurance",
    "Meet & Assist",
    "Train",
    "Private Jet",
    "Cargo",
    "International Driving License"
  ],

  crmSuppliers: [
    "Amadeus",
    "Sabre",
    "YGG (Yanolja Go Global)",
    "Expedia",
    "Hotelbeds",
    "Viator",
    "Tune Protect"
  ],

  crmWorkflow: [
    {
      step: 1,
      actor: "Employee Portal",
      title: "Trip Card & Supplier Search",
      badge: "Amadeus · Sabre · YGG · Expedia · Hotelbeds",
      services: [
        "Flight",
        "Hotel",
        "Transfer (Local & Intl)",
        "Visa (Inbound & Outbound)",
        "Insurance",
        "Train",
        "Private Jet",
        "Cargo",
        "In/Out-Policy"
      ],
      description:
        "Employee creates a Trip Card (name, travel dates, assigned purpose), searches live travel inventory via Amadeus, Sabre, YGG (Yanolja Go Global), Expedia, Hotelbeds, Viator, and Tune Protect, and attaches services evaluated against Corporate Travel Policies (In-Policy vs Out-of-Policy).",
      log: "[GDS] Amadeus/Sabre/Expedia/Hotelbeds rates fetched -> Selected options added to Trip #TRV-4082 (IN_POLICY)"
    },
    {
      step: 2,
      actor: "Approval Engine",
      title: "Multi-Level Policy Routing",
      badge: "Static · Org · Budget Owner",
      services: ["Level 1..N", "Company → Dept → Cost Center", "Budget Owner"],
      description:
        "Routes the trip through the employee's assigned multi-level Approval Policy. Each level supports Static approvers (specific employees) or Dynamic resolution via Org Structure (Company → Department → Cost Center) or Budget Owner rules.",
      log: "[POLICY] L1: Org Structure (Engineering/CC-204) -> L2: Budget Owner -> Dispatched for approval"
    },
    {
      step: 3,
      actor: "Approvers",
      title: "Multi-Approver Sign-Off",
      badge: "PATCH /trips/:id/approve",
      services: ["Sequential Levels", "All-Approver Rule", "Audit Trail"],
      description:
        "Every configured approver across Level 1, Level 2, etc. reviews the trip request, policy flags, and cost breakdown. All required approvers must approve before dispatching to the assigned Travel Agency.",
      log: "[APPROVAL] L1 & L2 Approvers signed off Trip #TRV-4082 -> Forwarded to assigned Travel Agency"
    },
    {
      step: 4,
      actor: "Travel Agency",
      title: "Issue Tickets via 3rd-Party APIs",
      badge: "POST /agency/tickets/issue",
      services: ["Assigned Agency", "Amadeus / Sabre Ticketing", "PNR & Invoice"],
      description:
        "The corporate's assigned Travel Agency reviews the approved service request, issues flight/hotel tickets through integrated GDS/supplier APIs, and publishes ticket documents directly to the employee's profile.",
      log: "[AGENCY] PNR #AM84K2 issued via GDS API -> E-Ticket synced to Employee Portal"
    },
    {
      step: 5,
      actor: "Corporate Admin & Employee",
      title: "Journey, Reports & AI Expenses",
      badge: "Reports + OpenAI OCR",
      services: ["Booking & Sales Reports", "Approval Analytics", "OpenAI Reimbursement"],
      description:
        "Employee views confirmed tickets and begins the journey. Corporate Admins monitor real-time Booking, Approval, and Sales reports while OpenAI automates bill/invoice extraction for reimbursement and per-diem claims.",
      log: "[ANALYTICS] Booking & Sales reports updated -> OpenAI extracted invoice #INV-9104 for per-diem claim"
    }
  ],

  crmEnquiryWorkflow: [
    {
      step: 1,
      actor: "Employee Portal",
      title: "Submit Travel Enquiry",
      badge: "POST /enquiries",
      services: ["Natural-Language Prompt", "Trip Context", "Passport / Docs"],
      description:
        "When custom routing or multi-leg assistance is needed, the employee submits a travel enquiry describing destinations, dates, and preferences instead of self-booking.",
      log: "[ENQUIRY] Enquiry #ENQ-319 submitted by Employee -> Queued for AI processing"
    },
    {
      step: 2,
      actor: "OpenAI Processor",
      title: "AI Parse & Auto-Create Trip",
      badge: "OpenAI Extraction",
      services: ["NL Inquiry Parsing", "Draft Trip Card", "Service Detection"],
      description:
        "OpenAI parses the natural-language enquiry into structured itinerary requirements (origin, destination, dates, passengers, hotel/transfer needs) and automatically initializes a draft Trip Card.",
      log: "[OPENAI] Parsed enquiry -> Draft Trip #TRV-4105 created with Flight + Hotel + Transfer requests"
    },
    {
      step: 3,
      actor: "Travel Agency",
      title: "Verify & Send Quotations",
      badge: "POST /agency/quotations",
      services: ["Agent Verification", "Supplier Pricing", "Multi-Option Quote"],
      description:
        "Travel Agent reviews the AI-generated trip, verifies supplier availability, attaches curated flight/hotel/service options, and sends structured quotations back to the employee.",
      log: "[AGENCY] Agent verified Trip #TRV-4105 -> 3 quotation options published to Employee"
    },
    {
      step: 4,
      actor: "Employee & Approval",
      title: "Select Quote, Approve & Ticket",
      badge: "Approve → Issue Ticket",
      services: ["Quote Selection", "Multi-Level Approval", "GDS Ticket Issuance"],
      description:
        "Employee compares the agency quotations, selects one option, and submits it through their multi-level approval policy. Once approved, the Travel Agent issues the final ticket.",
      log: "[COMPLETE] Option B selected -> Approvals passed -> Travel Agent issued final E-Ticket"
    }
  ],

  crmModules: [
    {
      id: "super-admin",
      name: "Super Admin",
      subtitle: "Product Owner Service",
      badge: "Microservice 01",
      summary:
        "Platform-level control plane responsible for onboarding corporates, provisioning core travel services, and mapping corporates to travel agencies.",
      capabilities: [
        "Onboards new Corporate accounts and grants Corporate Portal access",
        "Creates and manages global travel services: Flight, Hotel, Transfer (Local & International), Visa (Inbound & Outbound), Insurance, Meet & Assist, Train, Private Jet, Cargo, and International Driving License",
        "Assigns each Corporate to a dedicated Travel Agency partner"
      ],
      tags: ["Corporate Onboarding", "10 Travel Services", "Agency Assignment"]
    },
    {
      id: "corporate-admin",
      name: "Corporate Admin",
      subtitle: "Enterprise Policy & Org Service",
      badge: "Microservice 02",
      summary:
        "Manages corporate & sub-corporate hierarchies, single/bulk employee onboarding, travel policy compliance, multi-level approval rules, and executive reports.",
      capabilities: [
        "Single & Bulk Employee Onboarding (Employee ID, email, contact, reporting manager, policies, services) plus full corporate/sub-corporate editing",
        "Travel Policies: Define price, travel date, and rule thresholds to flag bookings as In-Policy or Out-of-Policy",
        "Multi-Level Approval Policies: Combine Level 1, Level 2, etc. using Static approvers or Dynamic rules (Org Structure: Company → Department → Cost Center, or Budget Owner)",
        "Assigns approval & travel policies to employees and tracks Booking, Approval, and Sales reports"
      ],
      tags: ["Bulk Onboarding", "In/Out-Policy Rules", "Static & Dynamic Approvals", "Booking & Sales Reports"]
    },
    {
      id: "employee-portal",
      name: "Employee Portal",
      subtitle: "End-User Self-Service",
      badge: "Microservice 03",
      summary:
        "Enables corporate employees to manage travel profiles, build trip cards from live multi-supplier inventory, submit enquiries, and track approvals through ticketing.",
      capabilities: [
        "Email/password signup, personal profile, passport & travel documents, and dependent details management",
        "Create Trip Cards (name, travel dates, assigned travel purpose) and attach Flight, Hotel, Transfer, Visa, Insurance, Meet & Assist, Train, Private Jet, Cargo, or International Driving License services",
        "Live Search (source, destination, dates, passengers) integrated with Amadeus, Sabre, YGG (Yanolja Go Global), Expedia, Hotelbeds, Viator & Tune Protect APIs",
        "Submit trips or selected Agency Quotations for multi-level approval; view issued tickets in profile to begin journey"
      ],
      tags: ["Trip Cards", "Multi-Supplier Search", "Passport & Dependents", "Quote Selection"]
    },
    {
      id: "travel-agency",
      name: "Travel Agency",
      subtitle: "Fulfillment & Quotation Service",
      badge: "Microservice 04",
      summary:
        "Dedicated agency workbench handling approved service requests and AI-assisted travel enquiries for assigned corporate accounts.",
      capabilities: [
        "Receives approved service requests from assigned Corporates and issues tickets/policies via Amadeus, Sabre, YGG, Expedia, Hotelbeds, Viator & Tune Protect APIs",
        "Processes AI-parsed Enquiries: verifies AI-created draft trips, adds requested services, and prepares multi-option Quotations",
        "Re-receives employee-approved quotation selections to finalize and issue tickets"
      ],
      tags: ["Ticket Issuance", "AI Enquiry Verification", "Quotation Builder", "7+ Supplier APIs"]
    }
  ],

  crmInfra: [
    {
      label: "Architecture Pattern",
      value: "Microservices (Independent Codebase per Module)"
    },
    {
      label: "Auth Microservice",
      value: "Dedicated Auth Service (JWT + AWS Cognito)"
    },
    {
      label: "Shared Data Layer",
      value: "MongoDB Cluster Shared Across All Modules"
    },
    {
      label: "Suppliers & AI APIs",
      value: "Amadeus · Sabre · YGG · Expedia · Hotelbeds · Viator · Tune Protect · OpenAI"
    }
  ],

  skills: [
    { name: "Node.js", category: "backend", level: "Core Runtime" },
    { name: "Express.js", category: "backend", level: "Backend Framework" },
    { name: "RESTful APIs", category: "backend", level: "Architecture" },
    { name: "GraphQL", category: "backend", level: "API Design" },
    { name: "PostGraphile", category: "backend", level: "Schema-Driven API" },
    { name: "tRPC", category: "backend", level: "Type-Safe APIs" },
    { name: "JWT, OAuth & AWS Cognito", category: "backend", level: "Auth Microservice" },
    { name: "Role-Based Access Control (RBAC)", category: "backend", level: "Authorization" },

    { name: "React.js", category: "frontend", level: "SPA & Portals" },
    { name: "TypeScript", category: "frontend", level: "Full-Stack Typing" },
    { name: "JavaScript (ES6+)", category: "frontend", level: "Primary Language" },
    { name: "HTML5 / CSS3 / SCSS", category: "frontend", level: "Responsive Styling" },
    { name: "Tailwind CSS", category: "frontend", level: "Utility UI" },
    { name: "PrimeReact & PrimeFlex", category: "frontend", level: "Component Suite" },

    { name: "MongoDB", category: "database", level: "Aggregation Pipelines & Schema Design" },
    { name: "PostgreSQL", category: "database", level: "Migrations & Query Optimization" },
    { name: "MySQL", category: "database", level: "Relational & HRMS" },
    { name: "AWS S3", category: "database", level: "Cloud Media Storage" },

    { name: "OpenAI API Integration", category: "tooling", level: "AI Automation" },
    { name: "Cursor IDE", category: "tooling", level: "AI-First Workflow" },
    { name: "Claude Opus", category: "tooling", level: "AI Engineering" },
    { name: "OpenAI Codex", category: "tooling", level: "AI Acceleration" },
    { name: "Docker", category: "tooling", level: "Containerization" },
    { name: "CI/CD Pipelines", category: "tooling", level: "Deployment" },
    { name: "Git", category: "tooling", level: "Version Control" },
    { name: "Jest & React Testing Library (RTL)", category: "tooling", level: "Automated Testing" }
  ],

  education: [
    {
      period: "2021",
      degree: "Python Certification Course",
      institution: "Educkshetra Institute of Technologies",
      location: "Kochi",
      detail: "Intensive certification in Python programming, foundational logic, and backend problem-solving."
    },
    {
      period: "2017 – 2020",
      degree: "Bachelor's of Computer Science",
      institution: "Thunchath Ezhuthachan College, Elavancherry",
      location: "Kerala · Calicut University",
      detail: "Undergraduate degree in Computer Science covering algorithms, database systems, data structures, and software engineering."
    },
    {
      period: "2015 – 2017",
      degree: "Higher Secondary Education",
      institution: "VMHS Vadavannur",
      location: "Kerala",
      detail: "Completed higher secondary studies with strong quantitative and computing fundamentals."
    }
  ]
};
