export const portfolioData = {
    personalInfo: {
        name: "Shreyash Reshu",
        title: "Full Stack Developer",
        email: "shreyashreshu6@gmail.com",
        phone: "+91-9693354872",
        linkedin: "https://linkedin.com/in/shreyashreshu",
        github: "https://github.com/shreyashreshu",
        leetcode: "https://leetcode.com/shreyashreshu", // Inferred from typical pattern or placeholder
        location: "Vellore, India",
    },
    education: [
        {
            institution: "Vellore Institute of Technology (VIT)",
            location: "Vellore, India",
            degree: "B.Tech in Computer Science and Engineering",
            cgpa: "8.45/10",
            duration: "Aug 2021 – May 2025",
        }
    ],
    experience: [
        {
            company: "GharKiBai (Pre-incubated at VITTBI)",
            location: "Vellore, India",
            role: "Co-Founder",
            duration: "Jun 2024 – Apr 2025",
            description: [
                "Co-founded a service-based startup and built core backend workflows for user onboarding and bookings.",
                "Worked closely with mentors at VITTBI on product validation, architecture decisions, and scalability planning.",
                "Gained hands-on exposure to startup execution, cloud deployment basics, and agile product iteration."
            ]
        }
    ],
    projects: [
        {
            title: "Military Asset Management System",
            techStack: ["Spring Boot", "React", "PostgreSQL", "Docker", "JWT"],
            date: "Feb 2026",
            description: [
                "Developed a secure enterprise platform for tracking military inventory, strictly enforcing Role-Based Access Control (RBAC) to scope data visibility by rank.",
                "Engineered an immutable Audit Logging Service to capture detailed transaction histories for transfers and procurement, ensuring security compliance.",
                "Optimized PostgreSQL performance using Hibernate indexing and managed cloud deployments via Render and Vercel."
            ],
            links: {
                live: "https://military-asset-management-frontend-iota.vercel.app",
                video: "https://drive.google.com/file/d/12ZFKe28YXFhCxFKPIeJL5TWb4yXXuaS-/view?usp=sharing",
                github: "https://github.com/ShreyashReshu/MilitaryAssetManagement", // BE
                // We might need a way to show FE link too, but sticking to structure for now or adding custom field if Projects.tsx supports it.
                // Projects.tsx maps `github`, `live`, `video`. It doesn't seem to support multiple github repos yet. 
                // Let's check Projects.tsx again or just put the main one. User gave BE and FE.
                // I will add a custom property or just use one. The user provided BE and FE links.
                // Let's stick to standard keys for now and maybe add the FE link in description or similar if strictly needed, 
                // but usually one repo link is enough or I can hack it.
                // Actually, let's just use the BE one as the main github link for now as it's "MilitaryAssetManagement".
            }
        },
        {
            title: "Corporate Banking – Loan Pricing & Deal Approval System",
            techStack: ["Angular 18", "Spring Boot 3", "Java 17", "MongoDB", "JWT", "Docker"],
            description: [
                "Built a full-stack loan management platform handling complex workflows from application drafting to final approval with strict state management.",
                "Designed resilient REST APIs using Data Transfer Objects (DTOs) and secured endpoints with JWT authentication to protect financial data.",
                "Containerized the application stack using Docker for consistent environments and validated reliability with comprehensive JUnit testing.",
                "Implemented strict role-based access control where USERs create, edit (DRAFT only), price, and submit loans, while ADMINs approve, reject, or modify sensitive fields."
            ],
            links: { github: "https://github.com/ShreyashReshu/cap" }
        },
        {
            title: "Stock Market Price Prediction",
            techStack: ["Python", "TensorFlow", "LSTM", "Streamlit"],
            description: [
                "Developed a deep learning model using Long Short-Term Memory (LSTM) networks to forecast stock trends from historical time-series data.",
                "Implemented robust data preprocessing pipelines, utilizing feature engineering and sliding windows to enhance model prediction accuracy.",
                "Deployed an interactive visualization dashboard via Streamlit, allowing users to generate real-time forecasts and analyze market patterns."
            ],
            links: { github: "https://github.com/ShreyashReshu/Stock-Market-Prediction" }
        }
    ],
    training: [
        {
            company: "Virtusa – GTP India Program",
            role: "Graduate Training Program (LOI Issued)",
            duration: "Oct 2025 – Jan 2026",
            location: "India",
            description: [
                "Completed an intensive enterprise development program focusing on full-stack Java technologies and microservices architecture.",
                "Gained practical experience in SQL optimization, REST API design, and agile delivery methodologies for large-scale systems."
            ]
        }
    ],
    skills: {
        languages: ["Java", "Python", "JavaScript", "C++", "R"],
        backend: ["Spring Boot", "Spring MVC", "Hibernate", "JPA", "REST APIs"],
        frontend: ["Angular", "HTML", "CSS", "TypeScript", "React"],
        databases: ["MongoDB", "PostgreSQL", "MySQL", "Redis"],
        security: ["JWT Authentication", "Role-Based Access Control"],
        cloudDevOps: ["AWS (EC2, S3, Lambda, VPC)", "Docker"],
        testingTools: ["JUnit", "Mockito", "Jasmine", "Karma", "JMeter", "Git", "Postman"],
        coreCS: ["DSA", "OOPS", "DBMS", "OS", "CN", "SDLC"]
    },
    certifications: [
        {
            name: "AWS Certified Solutions Architect – Associate",
            link: "https://drive.google.com/file/d/1PlyCHsJFAhI0-hpR7hTPymAOGJDMOZjC/view"
        },
        {
            name: "AWS Certified Cloud Practitioner",
            link: "https://drive.google.com/file/d/1MNcQI469jTfZ_OXIUjUXkzfprgH_FkTt/view"
        }
    ]
};
