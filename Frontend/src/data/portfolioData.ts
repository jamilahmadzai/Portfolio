import type { ExperienceData, SkillData, EducationData, ProjectData } from "../services/api";

export const portfolioData: {
  en: {
    experience: ExperienceData[];
    skills: SkillData[];
    education: EducationData[];
    projects: ProjectData[];
  };
  de: {
    experience: ExperienceData[];
    skills: SkillData[];
    education: EducationData[];
    projects: ProjectData[];
  };
} = {
  en: {
    experience: [
      {
        id: 1,
        role: "Software Engineer",
        company: "OCTRION GmbH (formerly KOCO Solutions)",
        period: "01/2026 - 04/2026",
        location: "Darmstadt, Germany",
        description: [
          "Architected modular microfrontend applications using React 19, TypeScript, Vite, Module Federation, and Syncfusion EJ2, including shared UI and logging libraries.",
          "Developed C#/.NET 9 OData API features using Entity Framework Core and PostgreSQL, maintaining type-safe contracts with React applications.",
          "Implemented asynchronous processing and event-driven communication using RabbitMQ, Redis, and .NET Hosted Services.",
          "Designed data-intensive interfaces with TanStack Query, TanStack Form, data grids, maps, and visualizations for fleet and telematics workflows."
        ],
        techStack: ["React 19", "TypeScript", "Vite", "Module Federation", "Syncfusion EJ2", "C#", ".NET 9", "OData", "Entity Framework Core", "PostgreSQL", "RabbitMQ", "Redis"]
      },
      {
        id: 2,
        role: "Frontend Developer",
        company: "OCTRION GmbH (formerly KOCO Solutions)",
        period: "01/2023 - 12/2025",
        location: "Darmstadt, Germany",
        techStack: ["React 18", "TypeScript", "Material UI", "Redux Toolkit", "PHP", "Symfony", "Doctrine MongoDB ODM", "MongoDB", "AG Grid", "ApexCharts", "Leaflet", "Docker"],
        description: [
          "Delivered React 18 and TypeScript applications using Material UI and Redux Toolkit for fleet, telematics, service, analytics, and administration workflows.",
          "Developed and maintained PHP/Symfony services using Doctrine MongoDB ODM and MongoDB for document persistence and integrated REST APIs.",
          "Implemented secure authentication and authorization using OAuth 2.0, JWT, and email-based two-factor authentication (OTP).",
          "Engineered live vehicle tracking, geofencing, heatmap, and route analysis features using Leaflet, AG Grid, and ApexCharts.",
          "Supported Docker/Nginx environments, CI/CD workflows, automated testing, and production issue resolution."
        ]
      },
      {
        id: 3,
        role: "Frontend Developer (Working Student)",
        company: "Videoboost",
        period: "08/2021 - 09/2022",
        location: "Darmstadt, Germany",
        techStack: ["React", "TypeScript", "Next.js", "Material UI", "HTML", "SCSS", "CSS", "GitHub"],
        description: [
          "Enhanced a React and TypeScript web application using Next.js, Material UI, SCSS, HTML, and CSS.",
          "Delivered new features, refactored existing components, and resolved frontend defects.",
          "Improved UI consistency and the overall user experience."
        ]
      },
      {
        id: 4,
        role: "Frontend Developer Intern",
        company: "Jomigo",
        period: "06/2021 - 08/2021",
        location: "Berlin, Germany",
        description: [
          "Delivered new features for the company website and resolved frontend defects.",
          "Added cookie-based authentication and session handling."
        ],
        techStack: ["React", "JavaScript", "Cookie Authentication", "Session Handling"]
      },
      {
        id: 5,
        role: "Web Developer Intern",
        company: "Next Web Lines, Web and Design Solutions",
        period: "06/2016 - 08/2016",
        location: "Islamabad, Pakistan",
        description: [
          "Built web features with React, JavaScript, HTML, SCSS/CSS, Git, and MongoDB."
        ],
        techStack: ["React", "JavaScript", "HTML", "SCSS/CSS", "Git", "MongoDB"]
      }
    ],
    skills: [
      { id: 1, name: "React 18/19", category: "Application Layer", iconName: "FaReact", tier: "Primary", usageContext: "Production interfaces, reusable component systems, and microfrontends." },
      { id: 2, name: "TypeScript", category: "Application Layer", iconName: "SiTypescript", tier: "Primary", usageContext: "Type-safe frontend architecture and contracts with backend APIs." },
      { id: 3, name: "JavaScript", category: "Application Layer", iconName: "FaJs", tier: "Primary", usageContext: "Core language across frontend applications and web features." },
      { id: 4, name: "Redux Toolkit", category: "Application Layer", iconName: "SiRedux", tier: "Primary", usageContext: "Client-side state management for complex fleet and administration workflows." },
      { id: 5, name: "TanStack Query & Form", category: "Application Layer", iconName: "FaReact", tier: "Supporting", usageContext: "Server-state, data fetching, caching, and form workflows." },
      { id: 6, name: "Vite & Module Federation", category: "Application Layer", iconName: "SiVite", tier: "Supporting", usageContext: "Modular React 19 microfrontend delivery." },
      { id: 7, name: "Material UI", category: "Application Layer", iconName: "SiMui", tier: "Supporting", usageContext: "Reusable interfaces, theming, and enterprise workflows." },
      { id: 8, name: "Next.js", category: "Application Layer", iconName: "SiNextdotjs", tier: "Supporting", usageContext: "React application development during the Videoboost role." },
      { id: 9, name: "Syncfusion EJ2", category: "Application Layer", iconName: "Syncfusion", tier: "Supporting", usageContext: "Data-intensive grids and enterprise UI components." },
      { id: 10, name: "Leaflet, AG Grid & ApexCharts", category: "Application Layer", iconName: "SiLeaflet", tier: "Specialized", usageContext: "Tracking, geofencing, heatmaps, route analysis, and visualization." },
      { id: 11, name: "PHP & Symfony", category: "Backend & APIs", iconName: "SiSymfony", tier: "Primary", usageContext: "REST services and backend workflows supporting React applications." },
      { id: 12, name: "Doctrine MongoDB ODM", category: "Backend & APIs", iconName: "SiMongodb", tier: "Primary", usageContext: "Document persistence for PHP/Symfony services." },
      { id: 13, name: "C# & .NET 9", category: "Backend & APIs", iconName: "SiCsharp", tier: "Supporting", usageContext: "OData API features, hosted services, and type-safe React integration." },
      { id: 14, name: "Entity Framework Core", category: "Backend & APIs", iconName: "SiDotnet", tier: "Supporting", usageContext: "PostgreSQL persistence for .NET API features." },
      { id: 15, name: "REST & OData APIs", category: "Backend & APIs", iconName: "SiDotnet", tier: "Primary", usageContext: "API integration and backend feature delivery across PHP and .NET." },
      { id: 16, name: "MongoDB", category: "Data & Messaging", iconName: "SiMongodb", tier: "Primary", usageContext: "Document storage for fleet and telematics services." },
      { id: 17, name: "PostgreSQL", category: "Data & Messaging", iconName: "SiPostgresql", tier: "Supporting", usageContext: "Relational persistence for .NET services." },
      { id: 18, name: "RabbitMQ", category: "Data & Messaging", iconName: "SiRabbitmq", tier: "Supporting", usageContext: "Asynchronous and event-driven processing." },
      { id: 19, name: "Redis", category: "Data & Messaging", iconName: "SiRedis", tier: "Supporting", usageContext: "Caching and background-processing support." },
      { id: 20, name: "Git & CI/CD", category: "Infrastructure", iconName: "FaGitAlt", tier: "Primary", usageContext: "Collaborative delivery, automated workflows, and production support." },
      { id: 21, name: "Docker & Nginx", category: "Infrastructure", iconName: "FaDocker", tier: "Supporting", usageContext: "Consistent development and deployment environments." }
    ],
    education: [
      {
        id: 1,
        degree: "Master of Science in Computer Science",
        institution: "University of Paderborn",
        period: "03/2020 - Present",
        location: "Paderborn, Germany",
        focus: "AI Systems, Intelligent Embedded Systems & Software Quality",
        description: "Project Phase: Engaged in high-impact research projects, including a major Project Group on 'Artificial Intelligence for Systems Engineering'.",
        relevantModules: [
          "AI for Systems Engineering",
          "Algorithms for Complex Virtual Scenes",
          "Software Quality Assurance",
          "Intelligent Embedded Systems",
          "Planning and Heuristic Search",
          "Computational Argumentation"
        ]
      },
      {
        id: 2,
        degree: "Bachelor of Software Engineering",
        institution: "Bahria University Islamabad",
        period: "09/2012 - 07/2016",
        location: "Islamabad, Pakistan",
        focus: "Software Design & Architecture, Formal Methods, Real-time Systems",
        description: "Graduated with CGPA 3.06/4.00. Completed 134 credit hours with core expertise in high-concurrency systems and architectural patterns.",
        relevantModules: ["Software Quality Engineering", "Database Management Systems", "Artificial Intelligence", "Analysis of Algorithms", "Object Oriented Programming"]
      }
    ],
    projects: [
      {
        id: 1,
        title: "Fleet Telemetry & Vehicle Cockpit",
        organization: "OCTRION / KOCO",
        description: "A data-intensive fleet interface for vehicle status, telemetry, and role-aware operational views.",
        architectureDescription: "React | TypeScript | Redux Toolkit | ApexCharts | Leaflet | Material UI",
        architectureImpact: "Brought vehicle-specific telemetry into reusable dashboards that support day-to-day fleet monitoring.",
        features: [
          "Reusable dashboards for vehicle status, connectivity, location, and health information.",
          "Role-aware presentation of fleet data for different operational workflows.",
          "Charts and map views for current and historical telemetry context."
        ],
        techStack: ["React", "TypeScript", "Redux Toolkit", "ApexCharts", "Leaflet", "Material UI"],
        isInternalProject: true
      },
      {
        id: 2,
        title: "Fleet Mapping & Route Analysis",
        organization: "OCTRION / KOCO",
        description: "Mapping workflows for live vehicle tracking, geofencing, heatmaps, and route analysis.",
        architectureDescription: "React | TypeScript | Redux Toolkit | Leaflet | AG Grid | ApexCharts",
        architectureImpact: "Connected fleet location data with interactive maps and analysis views for operational decision-making.",
        features: [
          "Interactive vehicle tracking with filtering and drill-down workflows.",
          "Geofence, heatmap, and route-analysis views built around operational fleet data.",
          "Data grids and charts that connect map context with vehicle details."
        ],
        techStack: ["React", "TypeScript", "Redux Toolkit", "Leaflet", "AG Grid", "ApexCharts"],
        isInternalProject: true
      },
      {
        id: 3,
        title: "Service & Fleet Administration Platform",
        organization: "OCTRION GmbH",
        description: "Modular service and administration workflows for fleet data, maintenance context, and operational reporting.",
        architectureDescription: "React 19 | TypeScript | Module Federation | Syncfusion EJ2 | .NET 9 | OData | PostgreSQL",
        architectureImpact: "Connected React microfrontends with type-safe .NET API features for consistent service and administration workflows.",
        features: [
          "Shared microfrontend foundations, UI components, and logging capabilities.",
          "Data-intensive grids and forms for service and administration tasks.",
          "OData API features with Entity Framework Core and PostgreSQL persistence."
        ],
        techStack: ["React 19", "TypeScript", "Module Federation", "Syncfusion EJ2", ".NET 9", "OData", "Entity Framework Core", "PostgreSQL"],
        isInternalProject: true
      },
      {
        id: 4,
        title: "Data Classification Interface",
        organization: "OCTRION GmbH",
        description: "An interactive React interface for reviewing and organizing hierarchical classification data.",
        architectureDescription: "React | Redux | Material UI | Drag-and-drop interactions",
        architectureImpact: "Made complex classification workflows easier to navigate through structured interaction patterns and focused feedback.",
        features: [
          "Drag-and-drop workflows for organizing classification data.",
          "Clear status and feedback states during user interaction.",
          "Structured rendering for nested data and repeated review tasks."
        ],
        techStack: ["React", "Redux", "Material UI", "Drag and Drop"],
        isInternalProject: true
      },
      {
        id: 5,
        title: "Authentication & Access Control",
        organization: "OCTRION / KOCO",
        description: "Authentication and authorization workflows supporting fleet, telematics, and administration applications.",
        architectureDescription: "PHP | Symfony | OAuth 2.0 | JWT | Email OTP | Doctrine MongoDB ODM | MongoDB",
        architectureImpact: "Provided consistent authentication and authorization across React applications and PHP/Symfony services.",
        features: [
          "OAuth 2.0 and JWT-based authentication and authorization flows.",
          "Email-based two-factor authentication using one-time passwords.",
          "Document persistence with Doctrine MongoDB ODM and MongoDB."
        ],
        techStack: ["PHP", "Symfony", "OAuth 2.0", "JWT", "Email OTP", "Doctrine MongoDB ODM", "MongoDB"],
        isInternalProject: true
      }
    ]
  },
  de: {
    experience: [
      {
        id: 1,
        role: "Softwareentwickler",
        company: "OCTRION GmbH (formerly KOCO Solutions)",
        period: "01/2026 - 04/2026",
        location: "Darmstadt, Deutschland",
        description: [
          "Konzipierte modulare Microfrontend-Anwendungen mit React 19, TypeScript, Vite, Module Federation und Syncfusion EJ2 einschließlich gemeinsamer UI- und Logging-Bibliotheken.",
          "Entwickelte OData-API-Funktionen mit C#/.NET 9, Entity Framework Core und PostgreSQL und pflegte typsichere Verträge zu React-Anwendungen.",
          "Implementierte asynchrone Verarbeitung und ereignisgesteuerte Kommunikation mit RabbitMQ, Redis und .NET Hosted Services.",
          "Entwarf datenintensive Oberflächen mit TanStack Query, TanStack Form, Datengittern, Karten und Visualisierungen für Flotten- und Telematikprozesse."
        ],
        techStack: ["React 19", "TypeScript", "Vite", "Module Federation", "Syncfusion EJ2", "C#", ".NET 9", "OData", "Entity Framework Core", "PostgreSQL", "RabbitMQ", "Redis"]
      },
      {
        id: 2,
        role: "Frontend-Entwickler",
        company: "OCTRION GmbH (formerly KOCO Solutions)",
        period: "01/2023 - 12/2025",
        location: "Darmstadt, Deutschland",
        techStack: ["React 18", "TypeScript", "Material UI", "Redux Toolkit", "PHP", "Symfony", "Doctrine MongoDB ODM", "MongoDB", "AG Grid", "ApexCharts", "Leaflet", "Docker"],
        description: [
          "Lieferte React-18- und TypeScript-Anwendungen mit Material UI und Redux Toolkit für Flotten-, Telematik-, Service-, Analyse- und Administrationsprozesse.",
          "Entwickelte und pflegte PHP/Symfony-Services mit Doctrine MongoDB ODM und MongoDB für Dokumentpersistenz und integrierte REST-APIs.",
          "Implementierte sichere Authentifizierung und Autorisierung mit OAuth 2.0, JWT und E-Mail-basierter Zwei-Faktor-Authentifizierung (OTP).",
          "Entwickelte Live-Fahrzeugverfolgung, Geofencing, Heatmaps und Routenanalysen mit Leaflet, AG Grid und ApexCharts.",
          "Unterstützte Docker/Nginx-Umgebungen, CI/CD-Workflows, automatisierte Tests und die Behebung von Produktionsproblemen."
        ]
      },
      {
        id: 3,
        role: "Frontend-Entwickler (Werkstudent)",
        company: "Videoboost",
        period: "08/2021 - 09/2022",
        location: "Darmstadt, Deutschland",
        techStack: ["React", "TypeScript", "Next.js", "Material UI", "HTML", "SCSS", "CSS", "GitHub"],
        description: [
          "Erweiterte eine React- und TypeScript-Webanwendung mit Next.js, Material UI, SCSS, HTML und CSS.",
          "Lieferte neue Funktionen, refaktorierte bestehende Komponenten und behob Frontend-Fehler.",
          "Verbesserte die UI-Konsistenz und die allgemeine Benutzererfahrung."
        ]
      },
      {
        id: 4,
        role: "Frontend-Entwickler (Praktikant)",
        company: "Jomigo",
        period: "06/2021 - 08/2021",
        location: "Berlin, Deutschland",
        description: [
          "Lieferte neue Funktionen für die Unternehmenswebsite und behob Frontend-Fehler.",
          "Ergänzte Cookie-basierte Authentifizierung und Sitzungsverwaltung."
        ],
        techStack: ["React", "JavaScript", "Cookie-Authentifizierung", "Sitzungsverwaltung"]
      },
      {
        id: 5,
        role: "Webentwickler (Praktikant)",
        company: "Next Web Lines, Web and Design Solutions",
        period: "06/2016 - 08/2016",
        location: "Islamabad, Pakistan",
        description: [
          "Entwickelte Webfunktionen mit React, JavaScript, HTML, SCSS/CSS, Git und MongoDB."
        ],
        techStack: ["React", "JavaScript", "HTML", "SCSS/CSS", "Git", "MongoDB"]
      }
    ],
    skills: [
      { id: 1, name: "React 18/19", category: "Application Layer", iconName: "FaReact", tier: "Primary", usageContext: "Produktive Oberflächen, wiederverwendbare Komponentensysteme und Microfrontends." },
      { id: 2, name: "TypeScript", category: "Application Layer", iconName: "SiTypescript", tier: "Primary", usageContext: "Typsichere Frontend-Architektur und Verträge mit Backend-APIs." },
      { id: 3, name: "JavaScript", category: "Application Layer", iconName: "FaJs", tier: "Primary", usageContext: "Kernsprache für Frontend-Anwendungen und Webfunktionen." },
      { id: 4, name: "Redux Toolkit", category: "Application Layer", iconName: "SiRedux", tier: "Primary", usageContext: "Clientseitiges State-Management für komplexe Flotten- und Administrationsprozesse." },
      { id: 5, name: "TanStack Query & Form", category: "Application Layer", iconName: "FaReact", tier: "Supporting", usageContext: "Server-State, Datenabruf, Caching und Formularprozesse." },
      { id: 6, name: "Vite & Module Federation", category: "Application Layer", iconName: "SiVite", tier: "Supporting", usageContext: "Modulare React-19-Microfrontends." },
      { id: 7, name: "Material UI", category: "Application Layer", iconName: "SiMui", tier: "Supporting", usageContext: "Wiederverwendbare Oberflächen, Theming und Enterprise-Workflows." },
      { id: 8, name: "Next.js", category: "Application Layer", iconName: "SiNextdotjs", tier: "Supporting", usageContext: "React-Anwendungsentwicklung während der Tätigkeit bei Videoboost." },
      { id: 9, name: "Syncfusion EJ2", category: "Application Layer", iconName: "Syncfusion", tier: "Supporting", usageContext: "Datenintensive Grids und Enterprise-UI-Komponenten." },
      { id: 10, name: "Leaflet, AG Grid & ApexCharts", category: "Application Layer", iconName: "SiLeaflet", tier: "Specialized", usageContext: "Tracking, Geofencing, Heatmaps, Routenanalyse und Visualisierung." },
      { id: 11, name: "PHP & Symfony", category: "Backend & APIs", iconName: "SiSymfony", tier: "Primary", usageContext: "REST-Services und Backend-Workflows für React-Anwendungen." },
      { id: 12, name: "Doctrine MongoDB ODM", category: "Backend & APIs", iconName: "SiMongodb", tier: "Primary", usageContext: "Dokumentpersistenz für PHP/Symfony-Services." },
      { id: 13, name: "C# & .NET 9", category: "Backend & APIs", iconName: "SiCsharp", tier: "Supporting", usageContext: "OData-API-Funktionen, Hosted Services und typsichere React-Integration." },
      { id: 14, name: "Entity Framework Core", category: "Backend & APIs", iconName: "SiDotnet", tier: "Supporting", usageContext: "PostgreSQL-Persistenz für .NET-API-Funktionen." },
      { id: 15, name: "REST & OData APIs", category: "Backend & APIs", iconName: "SiDotnet", tier: "Primary", usageContext: "API-Integration und Backend-Funktionen mit PHP und .NET." },
      { id: 16, name: "MongoDB", category: "Data & Messaging", iconName: "SiMongodb", tier: "Primary", usageContext: "Dokumentenspeicherung für Flotten- und Telematikservices." },
      { id: 17, name: "PostgreSQL", category: "Data & Messaging", iconName: "SiPostgresql", tier: "Supporting", usageContext: "Relationale Persistenz für .NET-Services." },
      { id: 18, name: "RabbitMQ", category: "Data & Messaging", iconName: "SiRabbitmq", tier: "Supporting", usageContext: "Asynchrone und ereignisgesteuerte Verarbeitung." },
      { id: 19, name: "Redis", category: "Data & Messaging", iconName: "SiRedis", tier: "Supporting", usageContext: "Caching und Unterstützung von Hintergrundverarbeitung." },
      { id: 20, name: "Git & CI/CD", category: "Infrastructure", iconName: "FaGitAlt", tier: "Primary", usageContext: "Kollaborative Auslieferung, automatisierte Workflows und Produktionssupport." },
      { id: 21, name: "Docker & Nginx", category: "Infrastructure", iconName: "FaDocker", tier: "Supporting", usageContext: "Konsistente Entwicklungs- und Deployment-Umgebungen." }
    ],
    education: [
      {
        id: 1,
        degree: "Master of Science in Informatik",
        institution: "Universität Paderborn",
        period: "03/2020 - Heute",
        location: "Paderborn, Deutschland",
        focus: "KI-Systeme, Intelligente Eingebettete Systeme & Softwarequalität",
        description: "Projektphase: Beteiligung an hochwirksamen Forschungsprojekten, einschließlich einer großen Projektgruppe zu 'Künstlicher Intelligenz für Systems Engineering'.",
        relevantModules: [
          "KI für Systems Engineering",
          "Algorithmen für komplexe virtuelle Szenen",
          "Software-Qualitätssicherung",
          "Intelligente eingebettete Systeme",
          "Planung und heuristische Suche",
          "Computational Argumentation"
        ]
      },
      {
        id: 2,
        degree: "Bachelor in Software Engineering",
        institution: "Bahria University Islamabad",
        period: "09/2012 - 07/2016",
        location: "Islamabad, Pakistan",
        focus: "Softwaredesign & -architektur, Formale Methoden, Echtzeitsysteme",
        description: "Abschluss mit CGPA 3,06/4,00. 134 Credit Hours absolviert mit Kernkompetenz in High-Concurrency-Systemen und Architekturmustern.",
        relevantModules: ["Software Quality Engineering", "Datenbank-Managementsysteme", "Künstliche Intelligenz", "Algorithmenanalyse", "Objektorientierte Programmierung"]
      }
    ],
    projects: [
      {
        id: 1,
        title: "Flottentelematik & Fahrzeug-Cockpit",
        organization: "OCTRION / KOCO",
        description: "Eine datenintensive Flottenoberfläche für Fahrzeugstatus, Telemetrie und rollenbezogene Betriebsansichten.",
        architectureDescription: "React | TypeScript | Redux Toolkit | ApexCharts | Leaflet | Material UI",
        architectureImpact: "Führte fahrzeugspezifische Telemetrie in wiederverwendbaren Dashboards für die tägliche Flottenüberwachung zusammen.",
        features: [
          "Wiederverwendbare Dashboards für Fahrzeugstatus, Konnektivität, Standort und Zustandsinformationen.",
          "Rollenbezogene Darstellung von Flottendaten für unterschiedliche Betriebsprozesse.",
          "Diagramm- und Kartenansichten für aktuellen und historischen Telemetriekontext."
        ],
        techStack: ["React", "TypeScript", "Redux Toolkit", "ApexCharts", "Leaflet", "Material UI"],
        isInternalProject: true
      },
      {
        id: 2,
        title: "Flottenkartierung & Routenanalyse",
        organization: "OCTRION / KOCO",
        description: "Kartenprozesse für Live-Fahrzeugverfolgung, Geofencing, Heatmaps und Routenanalyse.",
        architectureDescription: "React | TypeScript | Redux Toolkit | Leaflet | AG Grid | ApexCharts",
        architectureImpact: "Verband Flottenstandortdaten mit interaktiven Karten und Analyseansichten für operative Entscheidungen.",
        features: [
          "Interaktive Fahrzeugverfolgung mit Filtern und Drill-down-Prozessen.",
          "Geofence-, Heatmap- und Routenanalyseansichten auf Basis operativer Flottendaten.",
          "Datengitter und Diagramme, die Kartenkontext mit Fahrzeugdetails verbinden."
        ],
        techStack: ["React", "TypeScript", "Redux Toolkit", "Leaflet", "AG Grid", "ApexCharts"],
        isInternalProject: true
      },
      {
        id: 3,
        title: "Service- & Flottenadministrationsplattform",
        organization: "OCTRION GmbH",
        description: "Modulare Service- und Administrationsprozesse für Flottendaten, Wartungskontext und operative Berichte.",
        architectureDescription: "React 19 | TypeScript | Module Federation | Syncfusion EJ2 | .NET 9 | OData | PostgreSQL",
        architectureImpact: "Verband React-Microfrontends mit typsicheren .NET-API-Funktionen für konsistente Service- und Administrationsprozesse.",
        features: [
          "Gemeinsame Microfrontend-Grundlagen, UI-Komponenten und Logging-Funktionen.",
          "Datenintensive Grids und Formulare für Service- und Administrationsaufgaben.",
          "OData-API-Funktionen mit Entity Framework Core und PostgreSQL-Persistenz."
        ],
        techStack: ["React 19", "TypeScript", "Module Federation", "Syncfusion EJ2", ".NET 9", "OData", "Entity Framework Core", "PostgreSQL"],
        isInternalProject: true
      },
      {
        id: 4,
        title: "Datenklassifizierungsoberfläche",
        organization: "OCTRION GmbH",
        description: "Eine interaktive React-Oberfläche zum Prüfen und Organisieren hierarchischer Klassifizierungsdaten.",
        architectureDescription: "React | Redux | Material UI | Drag-and-drop-Interaktionen",
        architectureImpact: "Vereinfachte komplexe Klassifizierungsprozesse durch strukturierte Interaktionsmuster und fokussiertes Feedback.",
        features: [
          "Drag-and-drop-Prozesse zum Organisieren von Klassifizierungsdaten.",
          "Klare Status- und Feedbackzustände während der Benutzerinteraktion.",
          "Strukturierte Darstellung verschachtelter Daten und wiederkehrender Prüfaufgaben."
        ],
        techStack: ["React", "Redux", "Material UI", "Drag and Drop"],
        isInternalProject: true
      },
      {
        id: 5,
        title: "Authentifizierung & Zugriffskontrolle",
        organization: "OCTRION / KOCO",
        description: "Authentifizierungs- und Autorisierungsprozesse für Flotten-, Telematik- und Administrationsanwendungen.",
        architectureDescription: "PHP | Symfony | OAuth 2.0 | JWT | E-Mail-OTP | Doctrine MongoDB ODM | MongoDB",
        architectureImpact: "Schuf konsistente Authentifizierung und Autorisierung über React-Anwendungen und PHP/Symfony-Services hinweg.",
        features: [
          "OAuth-2.0- und JWT-basierte Authentifizierungs- und Autorisierungsabläufe.",
          "E-Mail-basierte Zwei-Faktor-Authentifizierung mit Einmalpasswörtern.",
          "Dokumentpersistenz mit Doctrine MongoDB ODM und MongoDB."
        ],
        techStack: ["PHP", "Symfony", "OAuth 2.0", "JWT", "E-Mail-OTP", "Doctrine MongoDB ODM", "MongoDB"],
        isInternalProject: true
      }
    ]
  }
};
