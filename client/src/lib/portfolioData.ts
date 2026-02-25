/* Portfolio Data - Đoàn Dương
   Design System: Minimalist Technical
   All data sourced from CV
*/

export const personalInfo = {
  name: "Đoàn Dương",
  title: "Smart Embedded Systems & IoT Engineer",
  email: "hzduongviphz2@gmail.com",
  phone: "+84-367798580",
  location: "Hà Nội",
  bio: "A detail-oriented Smart Embedded Systems & IoT engineering student with a strong focus on low-level system optimization, parallel computing, and Edge AI. Proven ability to architect solutions from hardware interfacing (ARM, ESP32) to kernel-level memory management and GPU acceleration (CUDA).",
  interests: ["Technical", "Research & Learning", "Book", "Music", "Sport", "Pet", "Game", "Travel"],
};

export const education = [
  {
    id: 1,
    school: "Hà Nội University of Science and Technology (HUST)",
    degree: "Bachelor's Degree",
    major: "Intelligent Embedded Systems and IoT",
    startDate: "10/2022",
    endDate: "02/2027",
    gpa: "3.1/4.0",
    focus: "Hardware Interfacing, Parallel Computing & Security",
    achievement: "Co-author of Extended Research Paper Invited for VNUHCM Journal (FJCAI 2026 & VNUHCM Journal of Science and Technology Development)",
  },
];

export const projects = [
  {
    id: 1,
    title: "Parallel HOG Feature Extraction (CUDA & C++)",
    date: "12/2025 - 01/2026",
    description: "Developed a high-performance feature extraction system by parallelizing the HOG algorithm using CUDA, achieving 725 FPS (~38x speedup) compared to sequential CPU implementation.",
    highlights: [
      "Optimized GPU kernels using Shared Memory and Memory Coalescing",
      "Reduced per-frame processing latency to 3ms with high deterministic stability",
      "Analyzed system bottlenecks across Sequential, OpenMP, and CUDA platforms",
      "Real-time performance for Drone/IoT applications",
    ],
    technologies: ["CUDA", "C++", "GPU Optimization", "Parallel Computing"],
    link: "https://github.com/duongdoandanghoc/parallel-program",
  },
  {
    id: 2,
    title: "Linux Kernel Module: Virtual RAM Disk",
    date: "03/2025 - 05/2025",
    description: "Engineered a Linux Character Device Driver for a Virtual RAM Disk, enabling high-speed data sharing between kernel and user space.",
    highlights: [
      "Implemented Zero-copy mechanism using mmap and remap_pfn_range",
      "Significantly reduced CPU overhead and memory access latency",
      "Managed dynamic kernel memory using page-level allocation and list_head structures",
      "Ensured efficient resource utilization and multi-process synchronization via atomic_t",
    ],
    technologies: ["Linux", "Kernel Module", "C", "Device Driver", "Memory Management"],
    link: "https://github.com/duongdoandanghoc/He-Dieu-Hanh-Nhung",
  },
  {
    id: 3,
    title: "BFS Route Optimization Algorithm (C++)",
    date: "11/2024 - 01/2025",
    description: "Implemented BFS algorithm in C++ to solve the Knight's shortest path problem on an 8×8 board with optimal moves.",
    highlights: [
      "Guaranteed optimal moves with <1 ms execution time due to O(64) complexity",
      "Modeled board and knight states using object-oriented KNIGHT class",
      "Converted algebraic notation (e.g., a1, h8) into array indices",
      "Validated correctness against theoretical results (a1→h8 = 6 moves)",
    ],
    technologies: ["C++", "Graph Algorithms", "Data Structures", "OOP"],
    link: "https://github.com/duongdoandanghoc/Project-CTDL-GT",
  },
  {
    id: 4,
    title: "Real-time Water Quality Monitoring Prototype (Arduino)",
    date: "11/2024 - 01/2025",
    description: "Developed an Arduino-based water quality monitor integrating TDS and DS18B20 sensors with automated classification.",
    highlights: [
      "Applied median filtering to reduce sensor noise by ~30%",
      "Temperature compensation to keep error <5% vs. commercial meters",
      "Automated water classification (GOOD <300 ppm, OK 300–600 ppm, BAD >600 ppm)",
      "Delivered complete prototype within one-week sprint",
    ],
    technologies: ["Arduino", "Embedded Systems", "Sensor Integration", "IoT"],
    link: "https://github.com/duongdoandanghoc/water-quality",
  },
  {
    id: 5,
    title: "Real-time Computer Vision Pipeline for IoT Device",
    date: "11/2024 - 01/2025",
    description: "Engineered a real-time face recognition system integrating ESP32-CAM and Python with automated attendance logging.",
    highlights: [
      "Achieved >95% recognition accuracy on 5-person test set",
      "Processed video at 5–10 FPS over Wi-Fi",
      "Automated attendance logging to CSV file",
      "Modular pipeline supporting both ESP32-CAM and PC webcam inputs",
    ],
    technologies: ["Python", "Computer Vision", "ESP32", "IoT", "Face Recognition"],
    link: "https://github.com/duongdoandanghoc/FaceRecognition",
  },
  {
    id: 6,
    title: "OOP Cinema Manager",
    date: "04/2024 - 05/2024",
    description: "Architected three versions (procedural C, hybrid C++, full OOP) to model software evolution and design patterns.",
    highlights: [
      "OOP version reduced codebase from 500+ to ~300 lines while enhancing maintainability",
      "Implemented dynamic seat pricing (Economy 60k, Premium 80k, VIP 100k + 10% VAT)",
      "File-based persistence; processed 50+ test transactions without data corruption",
      "Built admin module with authentication for CRUD operations",
    ],
    technologies: ["C", "C++", "OOP", "Data Modeling", "File I/O"],
    link: "https://github.com/duongdoandanghoc/Cinema-Management-Project-KTLT-",
  },
];

export const skills = [
  {
    category: "GPU & Parallel Computing",
    items: [
      { name: "CUDA", level: 90 },
      { name: "GPU Optimization", level: 85 },
      { name: "Parallel Computing", level: 88 },
      { name: "OpenMP", level: 80 },
    ],
  },
  {
    category: "Programming Languages",
    items: [
      { name: "C++", level: 88 },
      { name: "C", level: 85 },
      { name: "Python", level: 82 },
      { name: "ARM Assembly", level: 75 },
    ],
  },
  {
    category: "Embedded Systems & IoT",
    items: [
      { name: "Linux Kernel Development", level: 85 },
      { name: "Character Device Driver", level: 82 },
      { name: "Memory Management", level: 88 },
      { name: "Arduino IDE", level: 80 },
      { name: "ESP32", level: 82 },
      { name: "ARM Architecture", level: 78 },
    ],
  },
  {
    category: "System & Software",
    items: [
      { name: "Data Modeling (OOP)", level: 85 },
      { name: "Graph Algorithms", level: 82 },
      { name: "Digital Signal Processing", level: 78 },
      { name: "Computer Vision", level: 80 },
      { name: "Edge-to-Local Communication", level: 80 },
      { name: "Data Logging", level: 82 },
    ],
  },
];

export const certifications = [
  {
    id: 1,
    name: "Python Fundamentals",
    issuer: "CodeLearn.io",
    date: "08/2022",
    link: "https://codelearn.io/lms/share/778046ef-d0a2-4db9-bfc1-a564ff899b81",
  },
  {
    id: 2,
    name: "Fundamentals of C Programming Language",
    issuer: "TEK4.VN",
    date: "09/2023",
    link: "https://tek4.vn/chung-chi/chi-tiet/1044",
  },
];

export const extracurricular = [
  {
    id: 1,
    organization: "YEC - Young Economists Club (HUST)",
    position: "Human Resources Member",
    period: "2023 - 2024",
    description: "Coordinated and successfully executed the logistics and HR management for the 'ERP Simulation Game's YEC' competition.",
  },
];

export const languages = [
  { name: "Vietnamese", level: "Proficient" },
  { name: "English", level: "Intermediate" },
  { name: "Japanese", level: "Elementary" },
];

export const coursework = {
  hardware: ["Electronic Measurement (A)", "Microprocessor Techniques", "Embedded Systems & Interfacing Design"],
  software: ["C/C++ Programming (B+)", "Parallel Programming (B+)", "Multimedia (A)"],
  systems: ["Information Security (B+)", "Embedded Operating Systems", "Computer Networks and IoT"],
};

export const stats = {
  projects: 6,
  skills: 24,
  certifications: 2,
  yearsExperience: 2,
};
