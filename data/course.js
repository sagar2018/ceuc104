/* ============================================================================
   CEUC104 — Central Course, Outcomes & Evaluation Metadata
   ============================================================================ */

window.CEUC104_DATA = window.CEUC104_DATA || {};

window.CEUC104_DATA.course = {
  code: "CEUC104",
  title: "Object-Oriented Programming",
  program: "B.Tech Semester II",
  term: "Even Semester 2026–27",
  institution: "Charotar University of Science and Technology (CHARUSAT)",
  language: "Java 25",
  credits: { total: 5, theory: 3, practical: 2 },
  hoursPerWeek: { theory: 3, practical: 4, total: 7, lab1: 2, lab2: 2 },
  totalHours: { theory: 45, practical: 60, total: 105 },
  weeks: 15,
  overview:
    "CEUC104 introduces students to Object-Oriented Programming using Java 25. Students progress from core object modelling, encapsulation, and immutability through inheritance, polymorphism, abstraction, generics, exceptions, persistence, object-oriented design principles, and concurrent programming.",
  outcomesNote:
    "Official CO descriptions are preserved without renumbering: CO3 covers object-oriented design and patterns (Unit 4), and CO4 covers modular and robust programming (Unit 3).",
  courseOutcomes: [
    {
      id: "CO1",
      shortTitle: "OOP Principles & Modelling",
      description:
        "Apply the core principles of object-oriented programming—encapsulation, abstraction, access control, and object relationships—to model real-world entities as classes with appropriate construction, copying, and lifetime behavior.",
      unitRef: "Unit 1",
      conflictFlag: false
    },
    {
      id: "CO2",
      shortTitle: "Inheritance & Polymorphism",
      description:
        "Implement inheritance hierarchies and the forms of polymorphism (ad-hoc, subtype, parametric), and explain the runtime mechanisms, dynamic dispatch and virtual tables, that produce dynamic behaviour.",
      unitRef: "Unit 2",
      conflictFlag: false
    },
    {
      id: "CO3",
      shortTitle: "Object-Oriented Design & Patterns",
      description:
        "Design object-oriented solutions using UML models, SOLID principles, and appropriate design patterns, and evaluate trade-offs between interface-based and inheritance-based designs.",
      unitRef: "Unit 4 (Final)",
      conflictFlag: false
    },
    {
      id: "CO4",
      shortTitle: "Modular & Robust Programming",
      description:
        "Develop modular and robust programs using abstract types, generic programming, exception handling, and object persistence through file I/O and serialization.",
      unitRef: "Unit 3 (Final)",
      conflictFlag: false
    },
    {
      id: "CO5",
      shortTitle: "Concurrency & Language Features",
      description:
        "Analyze concurrent and runtime language features—threads, reflection, meta-programming, and type inference—and compare how object-oriented abstractions are realized across different programming languages.",
      unitRef: "Unit 5",
      conflictFlag: false
    }
  ],
  evaluation: {
    totalMarks: 200,
    theoryTotal: 100,
    practicalTotal: 100,
    marksDistribution: [
      {
        section: "Theory (Internal)",
        total: 50,
        items: [
          { no: 1, pedagogy: "Continuous Internal Evaluation (CIE)", marks: 20, syllabus: "Unit 1, 2" },
          { no: 2, pedagogy: "Continuous and Comprehensive Evaluation (CCE)", marks: 20, syllabus: "Unit 1, 2, 3" },
          { no: 3, pedagogy: "NPTEL (Programming In Java)", marks: 10, syllabus: "" }
        ]
      },
      {
        section: "Practical (Internal)",
        total: 50,
        items: [
          { no: 1, pedagogy: "(CCE)", marks: 20, syllabus: "Unit 1, 2, 3" },
          { no: 2, pedagogy: "Termwork + Mini Project", marks: 20, syllabus: "All" },
          { no: 3, pedagogy: "Debugging Quiz", marks: 10, syllabus: "" }
        ]
      },
      {
        section: "Practical (External)",
        total: 50,
        items: [
          { no: 1, pedagogy: "Viva", marks: 10, syllabus: "" },
          { no: 2, pedagogy: "Practical Exam", marks: 40, syllabus: "" }
        ]
      }
    ],
    theoryExternalNote:
      "Theory (External) accounts for the remaining 50 marks of the 100-mark Theory component (200 total course marks).",
    projectTrack: {
      label: "Mini-Project (CECMS)",
      termworkNote:
        "Evaluated under Practical (Internal) — Termwork + Mini Project (20 marks, All syllabus) and Practical (External) — Viva (10 marks). Review checkpoints are scheduled across Weeks 4, 9, 14, and 15.",
      checkpoints: [
        { id: "CP1", label: "Checkpoint 1", week: 4, dateRange: "11–17 Jan 2027", milestones: "M1–M3" },
        { id: "CP2", label: "Checkpoint 2", week: 9, dateRange: "15–21 Feb 2027", milestones: "M4–M6" },
        { id: "CP3", label: "Checkpoint 3", week: 14, dateRange: "22–28 Mar 2027", milestones: "M7–M9" },
        { id: "FINAL", label: "Final Integration, Viva & Demo", week: 15, dateRange: "29 Mar–4 Apr 2027", milestones: "Full CECMS" }
      ]
    },
    policies: [
      {
        title: "Individual Implementation",
        detail: "Every student must independently write, compile, run, and defend their own practical and mini-project code."
      },
      {
        title: "Common Mini-Project",
        detail: "All students implement the same approved problem statement: Campus Event and Competition Management System (CECMS) as a Java 25 console application."
      },
      {
        title: "Competency-Based Hybrid Evaluation",
        detail: "Assessment combines working code verification, live demonstration, and oral questioning (viva) on design decisions and runtime behaviour."
      },
      {
        title: "Limited Resubmission",
        detail: "Remediation/resubmission opportunities follow the scheduled reserve windows and announced limits."
      },
      {
        title: "Hybrid Submission",
        detail: "Submissions follow the approved laboratory and repository workflow (including final Git submission in Week 15)."
      },
      {
        title: "No AI Coding Tools for Implementation",
        detail: "AI code generation tools are prohibited for implementing practical solutions and mini-project source code."
      }
    ]
  },
  textbooks: [
    {
      id: "T1",
      title: "Java: The Complete Reference",
      authors: "Herbert Schildt and Danny Coward",
      edition: "13th Edition",
      publisher: "McGraw Hill",
      year: "2024",
      isbn: "978-1265058432",
      note: "Covers Java SE 21; pair with official Java 25 API documentation for JDK 25 updates."
    },
    {
      id: "T2",
      title: "Object-Oriented Analysis, Design and Implementation: An Integrated Approach",
      authors: "Brahma Dathan and Sarnath Ramnath",
      edition: "3rd Edition",
      publisher: "Universities Press",
      year: "2024",
      isbn: "978-9393330765",
      note: "Primary reference for UML modelling, OOD, design principles, and case-study-driven Java design."
    }
  ]
};
