import type { Experience } from "@/types/portfolio";

export const experience: readonly Experience[] = [
  {
    organization: "PT Bayan Resources Tbk",
    role: "IT and Network Engineer Intern",
    dates: "August 2026 - December 2026",
    description: "Supported day-to-day IT and network operations at the PT Dermaga Perkasapratama site, covering enterprise networking, end-user support, CCTV and wireless connectivity in an industrial environment.",
    responsibilities: [
      "Assisted with LAN cabling, IP addressing, subnet configuration and patch-panel connections",
      "Maintained Ubiquiti NanoStation links and troubleshot PoE and CCTV systems",
      "Set up fingerprint attendance systems and supported server infrastructure, including UPS installation",
      "Troubleshot intranet connectivity with ping and tracert, and handled hardware, printer and remote-access support",
    ],
    technologies: ["MikroTik", "Fortinet", "Sophos", "FTTH and fiber optics", "Ubiquiti", "TCP/IP"],
  },
  {
    organization: "Bank Mandiri Indonesia x Rakamin Academy",
    role: "Project-Based Intern, Mobile Apps Developer",
    dates: "June 2026 - July 2026",
    description: "Built and tested mobile application features in a remote, Agile project-based internship.",
    responsibilities: ["Developed Android and iOS features in Kotlin, including UI components and REST API integrations", "Implemented SQLite storage and wrote unit tests", "Managed commits and delivery through GitLab version control workflows"],
    technologies: ["Kotlin", "Android", "REST APIs", "SQLite", "GitLab"],
  },
  {
    organization: "SOC Elite Programme - APU x Techforte",
    role: "SOC Analyst Trainee",
    dates: "April 2026 - June 2026",
    description: "Practiced security monitoring and incident documentation in a supervised SOC training environment.",
    responsibilities: ["Monitored suspicious logs and security events in the APU environment", "Investigated potential security anomalies", "Documented findings for SOC lead review", "Practiced incident escalation workflows"],
    technologies: ["Log analysis", "Incident reporting", "SOC operations"],
  },
  {
    organization: "Persatuan Pelajar Indonesia Malaysia",
    role: "Data & IT Officer, Bureau of Data and IT",
    dates: "2025 - 2026",
    description: "Supported internal data, access, and operational technology workflows for the organization.",
    responsibilities: ["Developed an internal ticketing workflow", "Managed organizational data workflows", "Supported data access control", "Helped maintain internal system reliability with IT and operations"],
  },
] as const;
