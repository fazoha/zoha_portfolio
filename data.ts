
import { AreaID, MapAreaContent } from './types';

export const PORTFOLIO_CONTENT: Record<AreaID, MapAreaContent> = {
  [AreaID.University]: {
    id: AreaID.University,
    title: "Education",
    subtitle: "Memorial University of Newfoundland",
    description: "What I spent four years of my life doing.",
    icon: "🎓",
    details: {
      gpa: "3.67 / 4.0",
      degree: "B.Sc. Computer Science (Dec 2025)",
      coursework: [
        "Data Structures & Algorithms", 
        "Artificial Intelligence", 
        "Operating Systems", 
        "Software Engineering", 
        "Database Systems"
      ],
      awards: [
        { title: "Site Winner - ACPC 2025", date: "Oct 2025", desc: "Top team from Memorial University at the Atlantic Canadian Programming Competition." },
        { title: "First Runner Up - HackFrost NL 4.0", date: "Feb 2024", desc: "Collaborated on an educational chatbot focused on global Indigenous cultures." }
      ]
    }
  },
  [AreaID.Internship]: {
    id: AreaID.Internship,
    title: "Experience",
    subtitle: "Software Development & Community Leadership",
    description: "Engineering efficiency for global operations and driving community engagement through structured leadership.",
    icon: "💼",
    details: {
      jobs: [
        {
          role: "Software Developer Intern",
          date: "May 2024 - Dec 2025",
          company: "Vale Base Metals",
          highlights: [
            "Led Power Apps solution saving CAD $54M in documented savings for 4,000+ initiatives.",
            "Built automated approval systems using Power Automate and Adaptive Cards, reducing latency by 40%.",
            "Developed Power BI analytics for statistical trend detection and SPC charts.",
            "Engineered end-to-end data pipelines for international mine sites using Power Query.",
            "Developed Python pipelines to parse KPIs from McKinsey reports into Power BI dashboards."
          ]
        },
        {
          role: "Lead Event Coordinator",
          date: "May 2022 - May 2023",
          company: "Bangladesh Cultural Community",
          highlights: [
            "Led and trained volunteer teams by delegating clear roles and establishing communication processes, resulting in smooth event flow.",
            "Coordinated large cultural events by organizing logistics, assigning volunteer roles, and managing schedules, resulting in smooth operations.",
            "Managed event budgets, venue bookings, and risk assessments, ensuring compliance with MUN guidelines and reducing operational issues."
          ]
        },
        {
          role: "Residence Life First Year Student Rep",
          date: "Sep 2022 - May 2023",
          company: "Memorial University",
          highlights: [
            "Facilitated communication between residents and Residence Life staff and organized inclusive community programs to address student concerns, resulting in a more supportive and engaged residence community."
          ]
        }
      ]
    }
  },
  [AreaID.Projects]: {
    id: AreaID.Projects,
    title: "Projects",
    subtitle: "The R&D Facility",
    description: "Experimenting with RAG, NLP, and intelligent systems in a high-tech science laboratory.",
    icon: "🔬",
    details: {
      projects: [
        {
          name: "Intelligent Document Q&A System",
          tech: "Next.js, FastAPI, RAG, NLP",
          desc: "Full-stack RAG pipeline with layout-aware parsing and neural reranking (Recall@10 88%).",
          link: "https://github.com/fazoha/Intelligent-Document-Q-A-System"
        },
        {
          name: "Youth Welfare Tracking Database",
          tech: "SQL, Relational Modeling",
          desc: "Normalized database for child welfare information, streamlining NGO and school relationships.",
          link: "https://github.com/fazoha/Child-Labour-Database-Comp-4754"
        },
        {
          name: "3D Model Viewer",
          tech: "JavaScript, HTML, CSS",
          desc: "Interactive interface for loading and interacting with dynamic 3D models using front-end best practices.",
          link: "https://github.com/fazoha/3D_Model_Viewer"
        },
        {
          name: "Image Classification Neural Network",
          tech: "Python",
          desc: "Feed Forward Neural Network that is trained with the MNIST data set and can now predict fashion items and classify them to one of 10 items.",
          link: "https://github.com/fazoha/Image-Classification-Neural-Network"
        },
        {
          name: "Local Messaging Application",
          tech: "Python",
          desc: "Simple python application which allows users to send and receive messages in real time.",
          link: "https://github.com/fazoha/Realtime-python-chat-app"
        }
      ]
    }
  },
  [AreaID.Skills]: {
    id: AreaID.Skills,
    title: "Skills & Tools",
    subtitle: "The Workshop",
    description: "Where logic is hammered into code and ideas are forged into functional tools.",
    icon: "🛠️",
    details: {
      languages: [
        "Python", "Java", "SQL", "JavaScript", "TypeScript", 
        "DAX", "M", "PowerShell", "JSON", "HTML", 
        "CSS", "Assembly", "C", "C++", "React"
      ],
      tools: [
        "FastAPI", "Next.js", "spaCy", "SentenceTransformers", 
        "Tailwind CSS", "Power BI", "Power Automate", 
        "Power Apps", "CI/CD (GitHubActions)"
      ]
    }
  },
  [AreaID.Future]: {
    id: AreaID.Future,
    title: "Goals",
    subtitle: "Continuous Improvement",
    description: "How I plan to keep learning and keep improving.",
    icon: "🗼",
    details: {
      goals: ["Learning AWS", "Deepening LLM Engineering", "Contributing to Open Source", "Grinding Leetcode"]
    }
  }
};
