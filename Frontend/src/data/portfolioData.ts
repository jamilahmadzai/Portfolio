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
          "Improved API response times through strategic Redis caching and OData query optimization.",
          "Architected a modular micro-frontend system using React 19 and Vite, streamlining build and deployment workflows.",
          "Engineered high-performance .NET 9.0 APIs serving enterprise telemetry data with consistently low latency.",
          "Built robust event-driven workflows with RabbitMQ, ensuring reliable execution of mission-critical background tasks.",
          "Enforced full-stack type safety across multiple modules using TypeScript and C# shared data contracts."
        ],
        techStack: ["React 19", "Vite", ".NET 9.0", "C#", "TypeScript", "Micro-frontends", "RabbitMQ", "PostgreSQL", "Redis"]
      },
      {
        id: 2,
        role: "Frontend Developer",
        company: "OCTRION GmbH (formerly KOCO Solutions)",
        period: "01/2023 - 12/2025",
        location: "Darmstadt, Germany",
        techStack: ["React 18", "TypeScript", "Material UI", "Redux Toolkit", "Symfony (PHP)", "Ag-Grid", "ApexCharts", "Leaflet GIS", "Docker"],
        description: [
          "Maintained a dynamic frontend using React 18, Material UI, and Redux Toolkit for efficient state management and UI consistency.",
          "Collaborated on a Symfony (PHP) backend using Doctrine ORM to handle data persistence and support RESTful API services.",
          "Managed secure authentication and user access flows using OAuth2, JWT, and Google 2FA.",
          "Worked with advanced data visualization and mapping tools including Ag-Grid, ApexCharts, and Leaflet GIS.",
          "Utilized Docker-based containerization with Nginx and RabbitMQ to ensure stable and consistent development environments."
        ]
      },
      {
        id: 3,
        role: "Frontend Developer (Werkstudent)",
        company: "Vedioboost GmbH",
        period: "08/2021 - 08/2022",
        location: "Darmstadt, Germany",
        techStack: ["React", "TypeScript", "Next.js", "Material UI", "SCSS", "GitHub"],
        description: [
          "Developed a web application in React (TypeScript), building reusable components and managing application state.",
          "Improved user interface design and user experience across key application flows.",
          "Implemented new features and refined existing functionality based on product requirements.",
          "Worked with ReactJS, TypeScript, Next.js, HTML, SCSS, CSS, Material UI and GitHub."
        ]
      },
      {
        id: 4,
        role: "Frontend Developer - Internship",
        company: "Jomigo Gmbh",
        period: "06/2021 - 08/2021",
        location: "Berlin, Germany",
        description: [
          "Implemented new features on the company's customer-facing website.",
          "Identified and resolved frontend bugs, improving overall stability.",
          "Configured authorization cookie handling for user session management."
        ],
        techStack: ["Frontend Development", "Bug Fixing", "Authorization"]
      },
      {
        id: 5,
        role: "Web Developer - Internship",
        company: "Next Web Lines, Web and Design Solutions",
        period: "06/2016 - 08/2016",
        location: "Islamabad, Pakistan",
        description: [
          "Worked with React, JavaScript, HTML, SCSS, CSS, GitHub and MongoDB."
        ],
        techStack: ["React", "JavaScript", "MongoDB", "SCSS"]
      }
    ],
    skills: [
      { id: 1, name: "React 19", category: "Application Layer", iconName: "FaReact", tier: "Primary", proficiency: "Expert", yearsOfExperience: 5, usageContext: "Core framework for high-performance micro-frontends." },
      { id: 2, name: "Next.js", category: "Application Layer", iconName: "SiNextdotjs", tier: "Primary", proficiency: "Expert", yearsOfExperience: 4, usageContext: "SSR/ISR for SEO-critical enterprise applications." },
      { id: 3, name: "TypeScript", category: "Application Layer", iconName: "SiTypescript", tier: "Primary", proficiency: "Expert", yearsOfExperience: 5, usageContext: "Strict typing across full-stack architectures." },
      { id: 4, name: "Redux Toolkit", category: "Application Layer", iconName: "SiRedux", tier: "Supporting", proficiency: "Expert", yearsOfExperience: 4, usageContext: "Complex global state orchestration." },
      { id: 5, name: "Tailwind", category: "Application Layer", iconName: "SiTailwindcss", tier: "Supporting", proficiency: "Expert", yearsOfExperience: 3, usageContext: "Rapid UI development with utility-first CSS." },
      { id: 6, name: "Material UI", category: "Application Layer", iconName: "SiMui", tier: "Specialized", proficiency: "Expert", yearsOfExperience: 4, usageContext: "Custom theme engineering and component libraries." },
      { id: 7, name: "Framer Motion", category: "Application Layer", iconName: "SiFramer", tier: "Specialized", proficiency: "Expert", yearsOfExperience: 2, usageContext: "High-end production animations." },
      { id: 8, name: "C#", category: "Backend & APIs", iconName: "SiCsharp", tier: "Primary", proficiency: "Expert", yearsOfExperience: 8, usageContext: "Main language for robust enterprise backends." },
      { id: 9, name: ".NET 9.0", category: "Backend & APIs", iconName: "SiDotnet", tier: "Primary", proficiency: "Expert", yearsOfExperience: 6, usageContext: "Architecting scalable web APIs and services." },
      { id: 10, name: "Symfony", category: "Backend & APIs", iconName: "SiSymfony", tier: "Supporting", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "PHP-based enterprise service development." },
      { id: 11, name: "PostgreSQL", category: "Data & Messaging", iconName: "SiPostgresql", tier: "Primary", proficiency: "Expert", yearsOfExperience: 5, usageContext: "Relational modeling and performance tuning." },
      { id: 12, name: "RabbitMQ", category: "Data & Messaging", iconName: "SiRabbitmq", tier: "Primary", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Message-driven asynchronous architectures." },
      { id: 13, name: "Redis", category: "Data & Messaging", iconName: "SiRedis", tier: "Supporting", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Distributed caching and real-time locking." },
      { id: 14, name: "Syncfusion", category: "Application Layer", iconName: "Syncfusion", tier: "Specialized", proficiency: "Expert", yearsOfExperience: 3, usageContext: "Complex enterprise data grids and charts." },
      { id: 15, name: "Leaflet GIS", category: "Application Layer", iconName: "SiLeaflet", tier: "Specialized", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Custom interactive mapping solutions." },
      { id: 16, name: "Docker", category: "Infrastructure", iconName: "FaDocker", tier: "Primary", proficiency: "Advanced", yearsOfExperience: 4, usageContext: "Containerization and local dev orchestration." },
      { id: 17, name: "Nginx", category: "Infrastructure", iconName: "SiNginx", tier: "Supporting", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Reverse proxying and load balancing." },
      { id: 18, name: "Git/GitHub", category: "Infrastructure", iconName: "FaGitAlt", tier: "Primary", proficiency: "Expert", yearsOfExperience: 8, usageContext: "CI/CD and collaborative development workflows." }
    ],
    education: [
      {
        id: 1,
        degree: "Master of Science in Computer Science",
        institution: "University Of Paderborn",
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
        period: "09/2012 - 09/2016",
        location: "Islamabad, Pakistan",
        focus: "Software Design & Architecture, Formal Methods, Real-time Systems",
        description: "Graduated with CGPA 3.06/4.00. Completed 134 credit hours with core expertise in high-concurrency systems and architectural patterns.",
        relevantModules: ["Software Quality Engineering", "Database Management Systems", "Artificial Intelligence", "Analysis of Algorithms", "Object Oriented Programming"]
      }
    ],
    projects: [
      {
        id: 1,
        title: "Vehicle Cockpit & Live Telemetry Dashboard",
        organization: "OCTRION GmbH",
        description: "Real-time telemetry cockpit for diverse fleets with conditional widget rendering and role-based access control.",
        architectureDescription: "React / Redux Toolkit | ApexCharts | Leaflet | Framer Motion",
        architectureImpact: "Consolidated heterogeneous telemetry data into an adaptive interface, providing unified operational visibility across vehicle types.",
        features: [
          "Adaptive Widget Grid: Dynamic rendering of specific telemetry (Fuel, Battery, Hydraulic) based on vehicle type and permissions.",
          "Live Telemetry Cards: Real-time status for connectivity, GPS location, and health summaries with Red/Yellow/Green indicators.",
          "ApexCharts Sparklines: High-speed charts for mileage, fuel consumption, and energy fill levels with historical signal history."
        ],
        techStack: ["React", "Redux Toolkit", "ApexCharts", "Leaflet", "Framer Motion", "MUI"],
        isInternalProject: true
      },
      {
        id: 2,
        title: "High-Performance Logistics GIS Engine",
        organization: "OCTRION GmbH",
        description: "Enterprise fleet GIS platform for real-time telemetry tracking, route analysis, and spatial heatmaps.",
        architectureDescription: "React / Redux Toolkit | Leaflet GIS | ApexCharts | Redux Saga | Framer Motion",
        architectureImpact: "Replaced manual route tracking with automated spatial insights and configurable heatmap analysis.",
        features: [
          "Live GPS Tracking: Interactive map for the entire fleet with unit-specific drill-downs and real-time filtering.",
          "Dual-Mode Heatmap: GIS engine supporting Deep and Smart scans with configurable density thresholds and tour-based filtering.",
          "Multi-Telemetry Dashboard: Centralized view for fuel levels, energy fill, and working hours tailored to vehicle type."
        ],
        techStack: ["React", "Redux Toolkit", "Leaflet GIS", "ApexCharts", "Framer Motion", "Redux Saga"],
        isInternalProject: true
      },
      {
        id: 3,
        title: "Fleet Maintenance & Lifecycle Platform",
        organization: "OCTRION GmbH",
        description: "Mission-critical platform for fleet health monitoring, digital service management, and asset lifecycle orchestration.",
        architectureDescription: ".NET 9.0 Web APIs | React 19 | Syncfusion | MUI DataGrid Pro | PostgreSQL | OData",
        architectureImpact: "Digitized paper-based maintenance into structured workflows with real-time health visibility for operators and service centers.",
        features: [
          "Service Dashboard: Multi-column health indicators across 11 telemetry points with automatic critical alert sorting.",
          "Digital Ticket Lifecycle: End-to-end service request management with automated nearest service center assignment.",
          "Fleet Administration: Configurable reporting tables, real-time error counts, and multi-tenant role management."
        ],
        techStack: ["React 19", ".NET 9.0", "Syncfusion", "MUI DataGrid Pro", "PostgreSQL", "OData", "JWT"],
        isInternalProject: true
      },
      {
        id: 4,
        title: "Enterprise AI Data Classification Platform",
        organization: "OCTRION GmbH",
        description: "High-throughput labeling platform for AI training sets using advanced drag-and-drop orchestration.",
        architectureDescription: "react-beautiful-dnd | Redux Saga | Framer Motion | Fragment Memoization",
        architectureImpact: "Accelerated AI training cycles through high-performance data labeling and parallel orchestration.",
        features: [
          "High-Performance DnD: Zero-latency orchestration of massive datasets using optimized state transitions.",
          "Confidence Feedback: Real-time visual indicators for AI classification shifts during user interaction.",
          "Virtualized Hierarchies: Instant rendering and interaction for deeply nested hierarchical data structures."
        ],
        techStack: ["React 19", "Redux", "react-beautiful-dnd", "Framer Motion", "MUI"],
        isInternalProject: true
      },
      {
        id: 5,
        title: "Adaptive Identity & Access Governance",
        organization: "OCTRION GmbH",
        description: "Secure MFA-driven Identity Provider with stateless session management and device fingerprinting for anti-fraud.",
        architectureDescription: "Symfony PHP | JWT + 2FA | Hybrid Fingerprinting | Doctrine ORM",
        architectureImpact: "Hardened security for large-scale user profiles, reducing fraudulent session attempts via device fingerprinting.",
        features: [
          "Hybrid Fingerprinting: Reliably detects identity duplication across anonymous and incognito browser sessions.",
          "Multi-Tab Sync: Dual-TTL heartbeat system synchronized across tabs to prevent session hijacking.",
          "Automated Auditing: High-volume processing of daily authentication events for regulatory compliance logs."
        ],
        techStack: ["Symfony", "JWT", "FingerprintJS", "Google 2FA", "PostgreSQL", "Doctrine ORM"],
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
          "Verbesserung der API-Antwortzeiten durch strategisches Redis-Caching und OData-Optimierung.",
          "Architektur eines modularen Micro-Frontend-Systems mit React 19 und Vite zur Optimierung von Build- und Deployment-Workflows.",
          "Entwicklung von Hochleistungs-.NET 9.0-APIs für Unternehmens-Telemetriedaten mit durchgehend niedrigen Latenzzeiten.",
          "Aufbau robuster ereignisgesteuerter Workflows mit RabbitMQ für zuverlässige Hintergrundaufgaben.",
          "Durchsetzung vollständiger Full-Stack-Typsicherheit in mehreren Modulen mit TypeScript und C#."
        ],
        techStack: ["React 19", "Vite", ".NET 9.0", "C#", "TypeScript", "Micro-frontends", "RabbitMQ", "PostgreSQL", "Redis"]
      },
      {
        id: 2,
        role: "Frontend-Entwickler",
        company: "OCTRION GmbH (formerly KOCO Solutions)",
        period: "01/2023 - 12/2025",
        location: "Darmstadt, Deutschland",
        techStack: ["React 18", "TypeScript", "Material UI", "Redux Toolkit", "Symfony (PHP)", "Ag-Grid", "ApexCharts", "Leaflet GIS", "Docker"],
        description: [
          "Pflegte ein dynamisches Frontend mit React 18, Material UI und Redux Toolkit für effizientes State-Management und UI-Konsistenz.",
          "Arbeitete am Symfony (PHP)-Backend mit Doctrine ORM zur Datenpersistenz und Unterstützung von RESTful-API-Diensten.",
          "Verwaltete sichere Authentifizierungs- und Zugriffsabläufe mit OAuth2, JWT und Google 2FA.",
          "Arbeitete mit fortgeschrittenen Datenvisualisierungs- und Kartierungstools, darunter Ag-Grid, ApexCharts und Leaflet GIS.",
          "Nutzte Docker-basierte Containerisierung mit Nginx und RabbitMQ für stabile und konsistente Entwicklungsumgebungen."
        ]
      },
      {
        id: 3,
        role: "Frontend-Entwickler (Werkstudent)",
        company: "Vedioboost GmbH",
        period: "08/2021 - 08/2022",
        location: "Darmstadt, Deutschland",
        techStack: ["React", "TypeScript", "Next.js", "Material UI", "SCSS", "GitHub"],
        description: [
          "Entwickelte eine Webanwendung in React (TypeScript), baute wiederverwendbare Komponenten und verwaltete den Anwendungszustand.",
          "Verbesserte User Interface Design und User Experience in wichtigen Anwendungsabläufen.",
          "Implementierte neue Funktionen und verfeinerte bestehende Funktionalitäten basierend auf Produktanforderungen.",
          "Arbeitete mit ReactJS, TypeScript, Next.js, HTML, SCSS, CSS, Material UI und GitHub."
        ]
      },
      {
        id: 4,
        role: "Frontend-Entwickler - Praktikum",
        company: "Jomigo Gmbh",
        period: "06/2021 - 08/2021",
        location: "Berlin, Deutschland",
        description: [
          "Implementierung neuer Funktionen auf der Unternehmenswebsite.",
          "Identifizierung und Behebung von Frontend-Fehlern zur Verbesserung der Stabilität.",
          "Konfiguration von Autorisierungs-Cookies für das Benutzersitzungsmanagement."
        ],
        techStack: ["Frontend Development", "Bug Fixing", "Authorization"]
      },
      {
        id: 5,
        role: "Webentwickler - Praktikum",
        company: "Next Web Lines, Web and Design Solutions",
        period: "06/2016 - 08/2016",
        location: "Islamabad, Pakistan",
        description: [
          "Arbeit mit React, JavaScript, HTML, SCSS, CSS, GitHub und MongoDB."
        ],
        techStack: ["React", "JavaScript", "MongoDB", "SCSS"]
      }
    ],
    skills: [
      { id: 1, name: "React 19", category: "Application Layer", iconName: "FaReact", tier: "Primary", proficiency: "Expert", yearsOfExperience: 5, usageContext: "Kern-Framework für Hochleistungs-Micro-Frontends." },
      { id: 2, name: "Next.js", category: "Application Layer", iconName: "SiNextdotjs", tier: "Primary", proficiency: "Expert", yearsOfExperience: 4, usageContext: "SSR/ISR für SEO-kritische Unternehmensanwendungen." },
      { id: 3, name: "TypeScript", category: "Application Layer", iconName: "SiTypescript", tier: "Primary", proficiency: "Expert", yearsOfExperience: 5, usageContext: "Strikte Typisierung über Full-Stack-Architekturen hinweg." },
      { id: 4, name: "Redux Toolkit", category: "Application Layer", iconName: "SiRedux", tier: "Supporting", proficiency: "Expert", yearsOfExperience: 4, usageContext: "Komplexe globale Zustands-Orchestrierung." },
      { id: 5, name: "Tailwind", category: "Application Layer", iconName: "SiTailwindcss", tier: "Supporting", proficiency: "Expert", yearsOfExperience: 3, usageContext: "Schnelle UI-Entwicklung mit Utility-First-CSS." },
      { id: 6, name: "Material UI", category: "Application Layer", iconName: "SiMui", tier: "Specialized", proficiency: "Expert", yearsOfExperience: 4, usageContext: "Custom Theme Engineering und Komponentenbibliotheken." },
      { id: 7, name: "Framer Motion", category: "Application Layer", iconName: "SiFramer", tier: "Specialized", proficiency: "Expert", yearsOfExperience: 2, usageContext: "High-End-Produktionsanimationen." },
      { id: 8, name: "C#", category: "Backend & APIs", iconName: "SiCsharp", tier: "Primary", proficiency: "Expert", yearsOfExperience: 8, usageContext: "Hauptsprache für robuste Enterprise-Backends." },
      { id: 9, name: ".NET 9.0", category: "Backend & APIs", iconName: "SiDotnet", tier: "Primary", proficiency: "Expert", yearsOfExperience: 6, usageContext: "Architektur von skalierbaren Web-APIs und Services." },
      { id: 10, name: "Symfony", category: "Backend & APIs", iconName: "SiSymfony", tier: "Supporting", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "PHP-basierte Enterprise-Service-Entwicklung." },
      { id: 11, name: "PostgreSQL", category: "Data & Messaging", iconName: "SiPostgresql", tier: "Primary", proficiency: "Expert", yearsOfExperience: 5, usageContext: "Relationale Modellierung und Performance-Tuning." },
      { id: 12, name: "RabbitMQ", category: "Data & Messaging", iconName: "SiRabbitmq", tier: "Primary", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Nachrichtengesteuerte asynchrone Architekturen." },
      { id: 13, name: "Redis", category: "Data & Messaging", iconName: "SiRedis", tier: "Supporting", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Verteiltes Caching und Echtzeit-Sperren." },
      { id: 14, name: "Syncfusion", category: "Application Layer", iconName: "Syncfusion", tier: "Specialized", proficiency: "Expert", yearsOfExperience: 3, usageContext: "Komplexe Enterprise-Datengitter und Diagramme." },
      { id: 15, name: "Leaflet GIS", category: "Application Layer", iconName: "SiLeaflet", tier: "Specialized", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Benutzerdefinierte interaktive Kartenlösungen." },
      { id: 16, name: "Docker", category: "Infrastructure", iconName: "FaDocker", tier: "Primary", proficiency: "Advanced", yearsOfExperience: 4, usageContext: "Containerisierung und lokale Entwicklungs-Orchestrierung." },
      { id: 17, name: "Nginx", category: "Infrastructure", iconName: "SiNginx", tier: "Supporting", proficiency: "Advanced", yearsOfExperience: 3, usageContext: "Reverse Proxying und Lastverteilung." },
      { id: 18, name: "Git/GitHub", category: "Infrastructure", iconName: "FaGitAlt", tier: "Primary", proficiency: "Expert", yearsOfExperience: 8, usageContext: "CI/CD und kollaborative Entwicklungs-Workflows." }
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
        period: "09/2012 - 09/2016",
        location: "Islamabad, Pakistan",
        focus: "Softwaredesign & -architektur, Formale Methoden, Echtzeitsysteme",
        description: "Abschluss mit CGPA 3,06/4,00. 134 Credit Hours absolviert mit Kernkompetenz in High-Concurrency-Systemen und Architekturmustern.",
        relevantModules: ["Software Quality Engineering", "Datenbank-Managementsysteme", "Künstliche Intelligenz", "Algorithmenanalyse", "Objektorientierte Programmierung"]
      }
    ],
    projects: [
      {
        id: 1,
        title: "Fahrzeug-Cockpit & Live-Telemetrie-Dashboard",
        organization: "OCTRION GmbH",
        description: "Echtzeit-Telemetrie-Cockpit für diverse Fahrzeugflotten mit bedingtem Widget-Rendering und rollenbasierter Zugriffskontrolle.",
        architectureDescription: "React / Redux Toolkit | ApexCharts | Leaflet | Framer Motion",
        architectureImpact: "Konsolidierung heterogener Telemetriedaten in einer adaptiven Oberfläche für eine einheitliche Betriebsübersicht über alle Fahrzeugtypen.",
        features: [
          "Adaptives Widget-Raster: Dynamisches Rendering spezifischer Telemetrie (Kraftstoff, Batterie, Hydraulik) nach Fahrzeugtyp.",
          "Live-Telemetriekarten: Echtzeit-Status für Konnektivität, GPS und Gesundheit mit Rot/Gelb/Grün-Indikatoren.",
          "ApexCharts Sparklines: Hochleistungsdiagramme für Kilometerstand, Verbrauch und Füllstände mit Signalhistorie."
        ],
        techStack: ["React", "Redux Toolkit", "ApexCharts", "Leaflet", "Framer Motion", "MUI"],
        isInternalProject: true
      },
      {
        id: 2,
        title: "Logistik-GIS-Engine für Hochleistung",
        organization: "OCTRION GmbH",
        description: "Unternehmens-GIS-Plattform für Echtzeit-Telemetrie-Tracking, Routenanalyse und räumliche Heatmaps.",
        architectureDescription: "React / Redux Toolkit | Leaflet GIS | ApexCharts | Redux Saga | Framer Motion",
        architectureImpact: "Ersetzte manuelles Routen-Tracking durch automatisierte räumliche Einblicke und konfigurierbare Heatmap-Analysen.",
        features: [
          "Live-GPS-Tracking: Interaktive Karte für die gesamte Flotte mit einheiten-spezifischem Drill-down und Echtzeit-Filtern.",
          "Dual-Mode Heatmap: GIS-Engine für Deep- und Smart-Scans mit konfigurierbaren Schwellenwerten und Tour-Filtern.",
          "Multi-Telemetrie-Dashboard: Zentralisierte Ansicht für Füllstände und Betriebsstunden, angepasst an den Fahrzeugtyp."
        ],
        techStack: ["React", "Redux Toolkit", "Leaflet GIS", "ApexCharts", "Framer Motion", "Redux Saga"],
        isInternalProject: true
      },
      {
        id: 3,
        title: "Flottenwartungs- & Lebenszyklus-Plattform",
        organization: "OCTRION GmbH",
        description: "Geschäftskritische Plattform für Flottengesundheits-Monitoring, digitales Servicemanagement und Asset-Lebenszyklus.",
        architectureDescription: ".NET 9.0 Web APIs | React 19 | Syncfusion | MUI DataGrid Pro | PostgreSQL | OData",
        architectureImpact: "Digitalisierung papierbasierter Wartung in strukturierte Workflows mit Echtzeit-Gesundheitsübersicht.",
        features: [
          "Service-Dashboard: Gesundheitsindikatoren über 11 Telemetrie-Spalten mit automatischer Priorisierung kritischer Alarme.",
          "Digitaler Ticket-Lebenszyklus: End-to-End-Servicemanagement mit automatischer Zuweisung des nächsten Servicezentrums.",
          "Flottenverwaltung: Konfigurierbare Berichte, Echtzeit-Fehlerzähler und mandantenfähige Rollenverwaltung."
        ],
        techStack: ["React 19", ".NET 9.0", "Syncfusion", "MUI DataGrid Pro", "PostgreSQL", "OData", "JWT"],
        isInternalProject: true
      },
      {
        id: 4,
        title: "KI-Datenklassifizierungsplattform für Unternehmen",
        organization: "OCTRION GmbH",
        description: "Hochdurchsatz-Labeling-Plattform für KI-Trainingssätze mit fortschrittlicher Drag-and-Drop-Orchestrierung.",
        architectureDescription: "react-beautiful-dnd | Redux Saga | Framer Motion | Fragment Memoization",
        architectureImpact: "Beschleunigung von KI-Trainingszyklen durch Hochleistungs-Datenlabeling und parallele Orchestrierung.",
        features: [
          "Hochleistungs-DnD: Latenzfreie Orchestrierung massiver Datensätze durch optimierte Zustandsübergänge.",
          "Konfidenz-Feedback: Visuelle Echtzeit-Indikatoren für KI-Klassifizierungsänderungen während der Interaktion.",
          "Virtualisierte Hierarchien: Sofortiges Rendering und Interaktion für tief verschachtelte hierarchische Daten."
        ],
        techStack: ["React 19", "Redux", "react-beautiful-dnd", "Framer Motion", "MUI"],
        isInternalProject: true
      },
      {
        id: 5,
        title: "Adaptive Identitäts- & Zugriffssteuerung",
        organization: "OCTRION GmbH",
        description: "Sicherer MFA-basierter Identity Provider mit zustandslosem Session-Management und Anti-Fraud-Fingerprinting.",
        architectureDescription: "Symfony PHP | JWT + 2FA | Hybrid Fingerprinting | Doctrine ORM",
        architectureImpact: "Stärkung der Sicherheit für Profile im großen Maßstab und Reduzierung von Betrugsversuchen.",
        features: [
          "Hybrides Fingerprinting: Zuverlässige Erkennung von Identitätsduplikaten über anonyme Browser-Sitzungen.",
          "Multi-Tab-Synchronisation: Dual-TTL-Heartbeat-System zur Verhinderung von Session-Hijacking über mehrere Tabs.",
          "Automatisierte Audits: Hochvolumige Verarbeitung von Authentifizierungs-Events für Compliance-Logs."
        ],
        techStack: ["Symfony", "JWT", "FingerprintJS", "Google 2FA", "PostgreSQL", "Doctrine ORM"],
        isInternalProject: true
      }
    ]
  }
};
