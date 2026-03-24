
import { PortfolioData } from './types';

export const INITIAL_DATA: PortfolioData = {
  name: "Mayur Waghmare",
  title: "XR Game Developer & Simulation Engineer",
  summary: "XR Game Developer with 3+ years of experience designing and building immersive simulations and games using Unity3D and C#. Skilled in VR hardware integration (Meta Quest 2, HTC Vive), gameplay mechanics, and cross-platform optimization. Expert in custom hardware integration for training simulators.",
  email: "mayurw81@gmail.com",
  phone: "+91-9764859504",
  linkedin: "linkedin.com/in/mayur-waghmare-b40620159",
  location: "Wardha, Maharashtra, India",
  resumeUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
  homeConfig: {
    heroTitle: "Mayur Waghmare",
    heroSubtitle: "XR Game Developer & Simulation Engineer",
    heroSummary: "Crafting high-fidelity immersive training modules and industrial simulations. I bridge the gap between physical hardware and virtual environments to create effective, safe, and engaging learning experiences.",
    heroBackgroundImage: "https://picsum.photos/seed/vr-bg/1920/1080?blur=4",
    overviewTitle: "Immersive Solutions for Real-World Challenges",
    overviewSummary: "Specializing in high-fidelity VR training and industrial simulations. I bridge the gap between physical hardware and virtual environments to create effective, safe, and engaging learning experiences.",
    overviewImage: "https://picsum.photos/seed/vr/800/800"
  },
  skills: [
    { 
      name: "Programming", 
      skills: [
        { name: "C#", proficiency: 95, description: "Primary language for Unity development, expert in async/await and LINQ." },
        { name: "C++", proficiency: 75, description: "Used for low-level optimizations and Unreal Engine basics." },
        { name: "OOP", proficiency: 90, description: "Strong foundation in object-oriented principles and design patterns." },
        { name: "Data Structures", proficiency: 85, description: "Efficient implementation of algorithms for game logic." }
      ] 
    },
    { 
      name: "Engines & SDKs", 
      skills: [
        { name: "Unity3D", proficiency: 98, description: "3+ years of professional experience building complex XR applications." },
        { name: "Meta Quest SDK", proficiency: 95, description: "Expert in hand tracking, passthrough, and spatial anchors." },
        { name: "HTC Vive", proficiency: 90, description: "Proficient with SteamVR and OpenXR for PCVR development." }
      ] 
    },
    { 
      name: "Specialized", 
      skills: [
        { name: "Gameplay Mechanics", proficiency: 92, description: "Designing intuitive and responsive interaction systems." },
        { name: "VR Interactions", proficiency: 96, description: "Specialized in physics-based interactions and haptics." },
        { name: "Performance Tuning", proficiency: 88, description: "Optimizing draw calls, memory, and frame rates for mobile VR." }
      ] 
    },
    { 
      name: "Tools", 
      skills: [
        { name: "Git", proficiency: 90, description: "Version control for collaborative development." },
        { name: "Profiling Tools", proficiency: 85, description: "Unity Profiler, Frame Debugger, and RenderDoc." }
      ] 
    }
  ],
  experience: [
    {
      id: "exp1",
      role: "Unity Developer – VR & Simulation",
      company: "SIMBOTT Technologies LLP",
      period: "Sep 2023 – Present",
      location: "Mumbai",
      highlights: [
        "Developed immersive VR simulations for training and education.",
        "Designed custom VR mechanics optimized for Meta Quest 2, 3 and HTC Vive.",
        "Increased performance by 25% through efficient memory management.",
        "Integrated custom hardware like HTC Vive trackers for precise physical tool tracking."
      ]
    },
    {
      id: "exp2",
      role: "VR Game Developer",
      company: "Newcreax",
      period: "Mar 2022 – Sep 2023",
      location: "Nagpur",
      highlights: [
        "Developed VR games from concept to release.",
        "Implemented hardware compatibility across headsets, reducing device-related issues by 30%.",
        "Collaborated with artists to build immersive environments.",
        "Improved sprint velocity by 15% via Agile/Scrum methodologies."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Engineering (Information Technology)",
      institution: "Nagpur University",
      period: "Nov 2020",
      grade: "8.24 CGPA"
    }
  ],
  projects: [
    {
      id: "p1",
      title: "VR Welding Simulator",
      techStack: ["Unity", "C#", "Meta Quest"],
      description: "A high-fidelity welding training simulation with realistic sparks and mesh deformation.",
      outcomes: ["Improved trainee task accuracy by 20%", "Custom hardware integration for realistic handling", "Oculus Mixed Reality support"],
      imageUrl: "https://picsum.photos/seed/welding/800/600"
    },
    {
      id: "p2",
      title: "Plasma Cutting VR",
      techStack: ["Unity", "VR SDKs", "HTC Vive"],
      description: "Realistic physics-based cutting simulation with particle effects.",
      outcomes: ["Precision tool handling using Vive Trackers", "Dynamic physics-based cutting interactions"],
      imageUrl: "https://picsum.photos/seed/plasma/800/600"
    },
    {
      id: "p3",
      title: "Chemistry Simulator",
      techStack: ["Unity", "Liquid Volume Pro 2", "Obi Liquid"],
      description: "Virtual lab for chemical experiments featuring realistic fluid dynamics.",
      outcomes: ["Accurate pouring and mixing interactions", "Real-time chemical reaction visualizations"],
      imageUrl: "https://picsum.photos/seed/chem/800/600"
    },
    {
      id: "p4",
      title: "Fire Extinguisher VR",
      techStack: ["Unity", "Meta Quest"],
      description: "Safety training simulation with realistic fire propagation.",
      outcomes: ["Hardware-integrated fire extinguisher mapping", "Supports both controller and hand tracking"],
      imageUrl: "https://picsum.photos/seed/fire/800/600"
    }
  ]
};
