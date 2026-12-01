/**
 * Portfolio Data Configuration
 * ----------------------------
 * Edit the personalInfo fields below to add your name and contact links,
 * or use the "Personalize" button directly inside the portfolio UI.
 */

window.PORTFOLIO_DATA = {
  personalInfo: {
    name: "MERN Stack Engineer", // Replace with your full name, e.g. "Rahul Nair"
    brandTag: "dev.backend()",
    role: "Backend-Focused MERN Stack Developer",
    experienceYears: "3.5+",
    location: "Kerala / Bangalore, India",
    availability: "Open to Backend & Full-Stack Opportunities",
    email: "hello@yourdomain.dev",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    summary:
      "Backend-focused MERN Stack Developer with 3.5+ years of experience in building scalable and high-performance web applications. Currently specializing in Node.js, Express.js, and MongoDB, with strong expertise in designing and developing robust RESTful and GraphQL APIs. Proficient in JavaScript and modern web technologies, with a focus on writing clean, maintainable, and efficient code. Experienced in developing backend systems with an emphasis on performance, scalability, and reliability."
  },

  typingRoles: [
    "Scalable Node.js & Express Architectures",
    "RESTful & GraphQL API Engineering",
    "Corporate Travel CRM Workflows",
    "PostgreSQL & MongoDB Data Modeling",
    "JWT, OAuth & RBAC Security Systems"
  ],

  stats: [
    { value: 3.5, suffix: "+", label: "Years Experience", decimals: 1 },
    { value: 3, suffix: "", label: "Tech Companies", decimals: 0 },
    { value: 2, suffix: "", label: "API Paradigms (REST & GraphQL)", decimals: 0 },
    { value: 15, suffix: "+", label: "Core Technologies", decimals: 0 }
  ],

  apiPlayground: {
    profile: {
      method: "GET",
      endpoint: "/api/v1/engineer/profile",
      status: "200 OK",
      latency: "14ms",
      payload: {
        stack: "MERN + PostgreSQL + GraphQL",
        experience: "3.5+ years",
        coreFocus: [
          "Node.js & Express.js",
          "RESTful & GraphQL APIs",
          "MongoDB & PostgreSQL",
          "JWT, OAuth & RBAC"
        ],
        domainExpertise: "Corporate Travel CRM & Booking Systems",
        codeQuality: "Clean, maintainable, tested with Jest & RTL"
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
          engine: "PostGraphile + Node.js + Express",
          database: "PostgreSQL (Optimized Queries & Migrations)",
          storage: "AWS S3 (Image & Video Media Pipeline)",
          security: ["JWT Authentication", "Role-Based Access Control"],
          uiIntegration: ["React.js", "PrimeReact", "Tailwind CSS"]
        }
      }
    },
    crm: {
      method: "POST",
      endpoint: "/api/v1/travel-crm/trip/approve",
      status: "201 Created",
      latency: "22ms",
      payload: {
        module: "Corporate Travel CRM",
        services: ["Flights", "Hotel", "Insurance", "Transfer", "Meet & Assist"],
        workflow: [
          "1. Employee creates trip & adds services",
          "2. Approval request routed to Approver",
          "3. Approver approves trip request",
          "4. Travel Agent issues ticket",
          "5. Invoice sent to Corporate Admin for reimbursement"
        ]
      }
    }
  },

  experiences: [
    {
      id: "gewan",
      company: "Gewan Infotech",
      location: "Thrissur, Kerala",
      role: "Backend / MERN Stack Developer",
      period: "Current Focus",
      isCurrent: true,
      projectTag: "Corporate Travel CRM",
      summary:
        "Architecting and building an end-to-end Corporate Travel CRM platform designed to streamline enterprise business travel bookings, multi-level approvals, ticketing, and expense reimbursement.",
      highlights: [
        "Developing full corporate travel management modules supporting Flights, Hotels, Travel Insurance, Transfers, and Meet & Assist services.",
        "Implemented the multi-stage trip lifecycle: employees create trips and attach required travel services before submitting for approval.",
        "Built role-driven approval pipelines enabling designated approvers to review and authorize travel requests seamlessly.",
        "Enabled post-approval ticketing workflows where travel agents issue tickets and generate invoices.",
        "Integrated corporate billing handoff so invoices are routed to Corporate Admins for reimbursement and expense verification."
      ],
      tech: ["Node.js", "Express.js", "MongoDB", "React.js", "REST API", "RBAC", "Travel CRM"]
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
      role: "Jr. Backend Developer",
      period: "March 2022 – September 2024",
      isCurrent: false,
      projectTag: "Travel CRM & REST APIs",
      summary:
        "Built foundational backend services, third-party travel API integrations, database schemas, and secure authentication systems for web applications.",
      highlights: [
        "Integrating third-party APIs: Successfully integrated third-party APIs into our travel CRM system, enhancing functionality across tour booking modules.",
        "Develop and maintain backend systems: Design, build and maintain efficient, reusable and reliable code. Develop RESTful API to support various web applications, optimize applications for maximum speed and scalability.",
        "Database Management: Design and implement database schemas using MongoDB and MySQL.",
        "Collaborate with Cross-Functional Teams: Work closely with frontend developers to integrate user-facing elements with server-side logic.",
        "Ensure Security and Data Protection: Implement authentication and authorization systems using JWT and OAuth.",
        "Stay up-to-date with emerging technologies and industry trends."
      ],
      tech: ["Node.js", "Express.js", "REST API", "MongoDB", "MySQL", "Third-Party APIs", "JWT", "OAuth"]
    }
  ],

  crmWorkflow: [
    {
      step: 1,
      actor: "Employee",
      title: "Create Trip & Add Services",
      badge: "POST /trips",
      services: ["Flights", "Hotel", "Insurance", "Transfer", "Meet & Assist"],
      description:
        "Employee initiates a corporate trip request, selects travel dates, and attaches required services (flights, hotel stays, insurance, airport transfers, or meet & assist).",
      log: "[CRM] Trip #TRV-4082 created by Employee -> 3 services attached -> Status: PENDING_APPROVAL"
    },
    {
      step: 2,
      actor: "Approval Engine",
      title: "Route for Approval",
      badge: "RBAC Policy Check",
      services: ["Budget Rules", "JWT Auth", "Notifications"],
      description:
        "Backend validates user permissions via JWT/RBAC, checks corporate travel policy limits, and dispatches the trip request to the designated approver.",
      log: "[AUTH] RBAC verified -> Policy check passed -> Routed to Manager Approval Queue"
    },
    {
      step: 3,
      actor: "Approver",
      title: "Review & Approve Request",
      badge: "PATCH /trips/:id/approve",
      services: ["Audit Trail", "Status Transition"],
      description:
        "Approver reviews itinerary details and estimated fares, then approves the trip request, unlocking fulfillment permissions for the travel desk.",
      log: "[APPROVAL] Trip #TRV-4082 approved by Approver -> Ticket issuance unlocked"
    },
    {
      step: 4,
      actor: "Travel Agent",
      title: "Issue Tickets & Vouchers",
      badge: "POST /bookings/issue",
      services: ["GDS / 3rd-Party APIs", "E-Ticket", "Hotel Voucher"],
      description:
        "After approval, the travel agent issues flight tickets, confirms hotel & transfer bookings via integrated APIs, and generates the official trip invoice.",
      log: "[TICKETING] E-Ticket & vouchers issued for Trip #TRV-4082 -> Invoice #INV-9104 generated"
    },
    {
      step: 5,
      actor: "Corporate Admin",
      title: "Verify Invoice & Reimburse",
      badge: "POST /expenses/verify",
      services: ["Invoice Audit", "Reimbursement", "Expense Ledger"],
      description:
        "The generated invoice is transmitted to the Corporate Admin to verify charges, reconcile expenses, and settle employee reimbursement.",
      log: "[FINANCE] Invoice #INV-9104 verified by Corporate Admin -> Reimbursement cleared"
    }
  ],

  skills: [
    { name: "Node.js", category: "backend", level: "Core Specialty", icon: "server" },
    { name: "Express.js", category: "backend", level: "Core Specialty", icon: "zap" },
    { name: "REST API", category: "backend", level: "Architecture", icon: "route" },
    { name: "GraphQL", category: "backend", level: "API Design", icon: "share-2" },
    { name: "PostGraphile", category: "backend", level: "Production", icon: "layers" },
    { name: "JavaScript", category: "backend", level: "Primary Language", icon: "code" },
    { name: "TypeScript", category: "backend", level: "Typed Systems", icon: "file-code" },
    { name: "JWT & OAuth / RBAC", category: "backend", level: "Security", icon: "shield" },

    { name: "MongoDB", category: "database", level: "NoSQL & Schemas", icon: "database" },
    { name: "PostgreSQL", category: "database", level: "Migrations & Tuning", icon: "hard-drive" },
    { name: "MySQL", category: "database", level: "Relational", icon: "table" },
    { name: "AWS S3", category: "database", level: "Media Storage", icon: "cloud" },

    { name: "React.js", category: "frontend", level: "UI Integration", icon: "atom" },
    { name: "HTML / CSS / SCSS", category: "frontend", level: "Responsive Styling", icon: "layout" },
    { name: "Tailwind CSS", category: "frontend", level: "Utility UI", icon: "palette" },
    { name: "PrimeReact & PrimeFlex", category: "frontend", level: "Component Suite", icon: "grid" },

    { name: "Jest & React Testing Library (RTL)", category: "tooling", level: "Testing", icon: "check-circle" },
    { name: "Git", category: "tooling", level: "Version Control", icon: "git-branch" },
    { name: "CI/CD", category: "tooling", level: "Automation", icon: "workflow" }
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
