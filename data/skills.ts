import { SkillCategory } from "./types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Core Programming",
    description: "Languages actively used for problem solving, coursework, and systems programming",
    skills: [
      { name: "C++", level: "Proficient", iconName: "Binary", category: "languages", description: "OOP concepts, STL containers, pointers, and algorithmic problem solving" },
      { name: "Python", level: "Proficient", iconName: "Terminal", category: "languages", description: "Scripting, object-oriented design, data manipulation, and AI prototyping" },
      { name: "C", level: "Proficient", iconName: "Code2", category: "languages", description: "Low-level memory management, structs, and fundamental computing concepts" },
    ],
  },
  {
    id: "aiml",
    label: "AI, ML & Deep Learning (Actively Learning)",
    description: "Theoretical foundations and practical architectures in artificial intelligence",
    skills: [
      { name: "Machine Learning (ML)", level: "Familiar", iconName: "Cpu", category: "backend", description: "Supervised & unsupervised learning, regression, classification, loss optimization" },
      { name: "Deep Learning (DL)", level: "Familiar", iconName: "Sparkles", category: "backend", description: "Multi-layer perceptrons, forward & backpropagation, activation functions" },
      { name: "Mathematics for ML", level: "Proficient", iconName: "Layers", category: "backend", description: "Linear algebra (vectors, matrices, eigenvalues), calculus, and probability theory" },
      { name: "NumPy & PyTorch", level: "Familiar", iconName: "Boxes", category: "backend", description: "Tensor operations, vectorization, and neural network building blocks" },
    ],
  },
  {
    id: "cs-core",
    label: "CS Core & DTU Coursework",
    description: "Academic rigor and foundational computer science pillars at DTU",
    skills: [
      { name: "Data Structures & Algorithms", level: "Proficient", iconName: "FolderTree", category: "tools", description: "Arrays, linked lists, trees, graphs, sorting, and algorithmic complexity" },
      { name: "Discrete Mathematics", level: "Advanced", iconName: "Activity", category: "tools", description: "Logic, set theory, combinatorics, and proof techniques" },
      { name: "Computer Architecture", level: "Proficient", iconName: "Server", category: "tools", description: "Digital logic, CPU fundamentals, memory hierarchies, and instruction sets" },
    ],
  },
  {
    id: "tools",
    label: "Developer Workflow & Tools",
    description: "Productivity tools, version control, and environments",
    skills: [
      { name: "Git & GitHub", level: "Proficient", iconName: "GitBranch", category: "tools", description: "Version control, repositories, branching, and open source collaboration" },
      { name: "VS Code", level: "Proficient", iconName: "FileCode", category: "tools", description: "Custom extensions, C++ debugging, Python virtual environments" },
      { name: "Linux & CLI", level: "Proficient", iconName: "Terminal", category: "tools", description: "Command-line navigation, bash scripting, and build workflows" },
    ],
  },
];

