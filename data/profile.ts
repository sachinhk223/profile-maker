export interface ContactInfo {
  phone: string;
  email: string;
  linkedInUrl: string;
  linkedInText: string;
  location: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface Certification {
  name: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  description?: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  summary: string;
  contact: ContactInfo;
  languages: Language[];
  certifications: Certification[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

export const profileData: ProfileData = {
  name: "Sachin Hassan Kumar",
  title: "Development Engineer - System Software",
  location: "Greater Munich Metropolitan Area",
  summary:
    "Experienced Software Engineer and Technical Leader with over 10 years of experience in software development and team leadership within the Telecommunications industry. Proven track record of designing, developing, and delivering high-quality software solutions in complex and fast-paced environments. Skilled in Python, Linux, algorithms, and system architecture, with a strong focus on performance and scalability. Adept at leading cross-functional teams, mentoring engineers, and driving technical excellence. Holds a Master’s degree in Communications Engineering from Technische Universität München (TUM), combining deep academic knowledge with hands-on industry expertise.",
  contact: {
    phone: "+491716155937",
    email: "sachinhassankumar@gmail.com",
    linkedInUrl: "https://www.linkedin.com/in/sachin-hassan-kumar",
    linkedInText: "linkedin.com/in/sachin-hassan-kumar",
    location: "Munich, Bavaria, Germany",
  },
  languages: [
    { name: "English", proficiency: "Full Professional" },
    { name: "German", proficiency: "Limited Working" },
    { name: "Hindi", proficiency: "Full Professional" },
    { name: "Kannada", proficiency: "Native or Bilingual" },
  ],
  certifications: [
    { name: "Learn the A to Z of Amazon Web Services (AWS)" },
    { name: "Bash for Programmers" },
    { name: "The Complete Guide to DevOps in Azure" },
    { name: "Cloud Architecture: A Guide To Design & Architect Your Cloud" },
    { name: "ISTQB certification" },
  ],
  skills: [
    {
      title: "Protocol Layers & Telecom",
      skills: ["Layer 2 (MAC/RLC/PDCP)", "TCP/IP Suite", "5G-NR (SA & NSA)", "LTE", "Mobile Radio Testing", "C-RAN architecture", "MIMO & Carrier Aggregation"],
    },
    {
      title: "Programming & Frameworks",
      skills: ["C++", "Python", "MATLAB", "C", "Java", "Qt Framework (5.6)", "OpenGL", "Unity"],
    },
    {
      title: "Tools, OS & DevOps",
      skills: ["Git", "Jenkins", "SVN", "IBM Rational Team Concert (RTC)", "Protocol Buffers (Protobuf)", "Flatbuffers", "SCPI", "JIRA", "Linux", "Gurobi Optimizer", "CI/CD"],
    },
  ],
  experience: [
    {
      id: "rohde-schwarz",
      company: "Rohde & Schwarz",
      role: "Development Engineer System Software",
      period: "December 2023 - Present",
      location: "Munich, Bavaria, Germany",
      highlights: [
        "Actively involved in developing and realizing advanced 5G concepts in the development of NR5G signal generators.",
        "Designed and implemented Signal Generator firmware to generate NR5G signals, including defining complex properties within different physical channels and their associated resource allocations.",
        "Refactored C++ firmware to accommodate complex growth in channel dependencies and indices.",
        "Managed the maintenance and development of system-level test setups for different physical channel elements.",
        "Pro-actively introduced the Flatbuffers serialization architecture in different signal generator FWs for efficient configuration loading.",
        "Defined various NR5G GUI elements and concepts along with their underlying technical dependencies.",
      ],
      technologies: ["C++", "Python", "CI/CD", "Jenkins", "Git", "Protobuf", "Flatbuffers", "CMW500", "CMX500 (OBT)"],
    },
    {
      id: "philotech",
      company: "Philotech GmbH",
      role: "Development Engineer 5G Data TestSolutions",
      period: "December 2018 - November 2023",
      location: "Munich, Bavaria, Germany",
      description: "Worked on-site in the Mobile Radio Testing division. Actively involved in realizing advanced 5G concepts in the Data Application Unit hardware. As an ISTQB certified tester, successfully contributed to projects such as Throughput, Max Throughput Wizard, IpTuning, MCSTuning, BLER measurement, ThroughputControlService, Iperfwrapper, and supporting utilities.",
      highlights: [
        "Led integration, testing, and configuration of core software components for 5G testing solutions.",
        "Extended and maintained 5G NR Maximum Throughput automated test suites.",
        "Enhanced and expanded the Continuous Integration platform for diverse hardware and software testing use cases.",
        "Realized Standalone (SA) and Non-Standalone (NSA) hardware setups for mobile radio testing across different LTE and 5G band configurations.",
      ],
      technologies: ["C++", "Python", "RTC", "Git", "SCPI", "Jenkins", "ISTQB Standards"],
    },
    {
      id: "nash-tech",
      company: "Nash Technologies GmbH",
      role: "5G-NR/LTE PHY Layer Software Developer",
      period: "February 2018 - November 2018",
      location: "Nürnberg Area, Germany",
      description: "Worked on an on-site project in a major semiconductor manufacturing company. The project involved debugging and maintenance of LTE/NR Layer 1 developed in both MATLAB and C++ Eclipse environments.",
      highlights: [
        "Maintained and improved the MATLAB and C++ Eclipse environment and the MEX Interface binding the two platforms.",
        "Updated C++ physical layer software according to 3GPP Release 14 and Release 15 specifications.",
        "Executed performance and functional test cases, achieving near 100% completion of allotted allocations through extensive debugging.",
        "Implemented and updated algorithms for advanced topics such as Higher Order MIMO transmission, Carrier Aggregation, Channel oversampling, and 256 QAM modulation.",
      ],
      technologies: ["C++", "MATLAB", "Opticm6", "Jenkins", "Git", "SharePoint", "Eclipse"],
    },
    {
      id: "nomor",
      company: "Nomor Research GmbH",
      role: "Software Engineer - Future Wireless Systems",
      period: "August 2016 - February 2018",
      location: "Munich Area, Germany",
      highlights: [
        "Contributed to the development of the second version of a proprietary real-time LTE simulator simulating radio access networks (RAN).",
        "Developed a multi-plot line graphs GUI using Qt 5.6 and the open-source QWT library to visualize Key Performance Indicators (KPIs) sent over sockets.",
        "Designed and implemented the C-RAN network architecture, defining entities like RRH, BBU, BBUPool, EPC, and signal propagation delays.",
        "Refactored the simulator core to support RAN operations across multiple network instances (UE side and Network side) via network slicing.",
        "Developed interactive 3D GUIs (using Unity) for demonstrating mmWaves inside a Wireless Virtual Factory and the 5G SDMC (Self-Organizing Dynamic Mobile Cloud).",
        "Created a 3D visualization using Unity for the Hamburg Harbour Scenario to demonstrate slice-specific M2M and V2V use cases.",
        "Developed SDMC socket interface in Qt 5.6 to control switching between virtual cell configurations.",
        "Prepared installer Bash scripts and contributed extensively to simulator documentation, white papers, and Proof of Concepts.",
      ],
      technologies: ["C++", "Qt 5.6", "QWT", "SVN", "Git", "Unity", "LTE", "5G", "C-RAN", "Network Slicing"],
    },
    {
      id: "airbus-thesis",
      company: "Airbus Group",
      role: "Master Thesis Project",
      period: "March 2015 - September 2015",
      location: "Munich, Germany",
      highlights: [
        "Thesis Title: 'Coverage and Cost Optimization of Wireless Sensor Networks'.",
        "Developed an optimization algorithm to find the best placement of base stations and their configurations, balancing cost and coverage constraints over an Area of Interest.",
        "Implemented and compared three optimization approaches: Exhaustive Search, Heuristics, and Mixed Integer Programming (MIP).",
      ],
      technologies: ["MATLAB", "C++", "Python", "Gurobi Optimizer", "GSM", "UMTS"],
    },
    {
      id: "airbus-intern",
      company: "Airbus Group",
      role: "Research Internship",
      period: "September 2014 - February 2015",
      location: "Ulm Area, Germany",
      description: "Focused on software refactoring of the QSiteAnalysis (QSA) system design tool used for positioning radars based on terrain profiles for Global Security, air surveillance, and border defense concepts.",
      highlights: [
        "Developed software simulating sensor diagrams, partitioning view and data components in Model-in-the-Loop (MiL) testing.",
        "Modeled structural software architecture in Enterprise Architect (Component, Class, Activity, and Use Case diagrams).",
        "Managed software version releases (v8.0.2 and v8.0.3) and maintained SharePoint and TortoiseSVN databases.",
        "Created user documentation, manuals, and developed a simulation GUI using the Qt Framework with OpenGL rendering.",
      ],
      technologies: ["Qt", "C++", "OpenGL", "Enterprise Architect", "TortoiseSVN", "JIRA"],
    },
    {
      id: "tum-student",
      company: "Technische Universität München (TUM)",
      role: "Working Student",
      period: "July 2014 - August 2014",
      location: "Munich, Germany",
      description: "Conducted a Techno-Economic Analysis of a Hybrid Passive Optical Network.",
      highlights: [
        "Analyzed geographical regions to minimize infrastructure cost under varying base station inter-distances and passive device splitting ratios.",
        "Prepared network database mapping using the JOSM editor from OpenStreetMap.",
        "Clustered remote nodes by implementing a Modified Dijkstra's Algorithm.",
        "Developed a MATLAB utility to analyze spatial OSM data for identifying optimal amplifier positions.",
      ],
      technologies: ["MATLAB", "OpenStreetMap", "JOSM", "Dijkstra's Algorithm"],
    },
    {
      id: "tum-assistant",
      company: "Technische Universität München (TUM)",
      role: "Student Research Assistant",
      period: "April 2014 - June 2014",
      location: "Munich, Germany",
      description: "Worked on the design of loosely-coupled standard RISC processors in a Multicore system for Invasive Computing & Communication systems.",
      highlights: [
        "Reformed the Core-Ilet-Controller (CIC) block functionalities and assisted its model transformation in MATLAB-Simulink.",
        "Developed quality assurance test cases in C programming and set up sensor data databases for quick retrieval.",
      ],
      technologies: ["C", "MATLAB", "Simulink", "Git", "RISC Architecture"],
    },
    {
      id: "mindtree",
      company: "MindTree Consulting Ltd.",
      role: "Software Engineer",
      period: "July 2013 - September 2013",
      location: "Bangalore, India",
      highlights: [
        "Contributed to designing UI layout and interactions for improving external device contextual utilities.",
        "Generated analytics reports, charts, and dashboards using the Business Objects tool.",
        "Wrote optimized unit test cases using C++ and Java.",
      ],
      technologies: ["Java", "C++", "Business Objects", "Unit Testing"],
    },
  ],
  education: [
    {
      institution: "Technische Universität München (TUM)",
      degree: "Master of Science (M.Sc.), Electrical, Electronics and Communications Engineering",
      period: "2013 - 2015",
    },
    {
      institution: "Visvesvaraya Technological University (VTU)",
      degree: "Bachelor of Engineering (B.E.), Electrical, Electronics and Communications Engineering",
      period: "2008 - 2012",
    },
  ],
};
