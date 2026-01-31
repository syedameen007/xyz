const roleRounds = {
  frontend: [
    { id: 1, type: "mcq", name: "Frontend Basics" },
    { id: 2, type: "ui_task", name: "UI Task" },
    { id: 3, type: "coding", name: "JS Coding" },
    { id: 4, type: "camera", name: "HR + Tech Interview" }
  ],

  backend: [
    { id: 1, type: "mcq", name: "Backend Basics" },
    { id: 2, type: "coding", name: "API Coding" },
    { id: 3, type: "system_design", name: "System Design" },
    { id: 4, type: "camera", name: "Technical Interview" }
  ],

  fullstack: [
    { id: 1, type: "mcq", name: "Fullstack Basics" },
    { id: 2, type: "coding", name: "Coding Round" },
    { id: 3, type: "system_design", name: "Design Round" },
    { id: 4, type: "camera", name: "Final Interview" }
  ],

  hr: [
    { id: 1, type: "aptitude", name: "Aptitude Test" },
    { id: 2, type: "behavioral", name: "Behavioral Test" },
    { id: 3, type: "camera", name: "HR Interview" }
  ]
};

export default roleRounds;
