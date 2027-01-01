/* ============================================================================
   CEUC104 — Central Course, Outcomes & Evaluation Metadata
   Single source of truth used by index, course, mini-project, and evaluation pages.
   Update values here only when officially approved by the course coordinator.
   ============================================================================ */

window.CEUC104_DATA = window.CEUC104_DATA || {};

window.CEUC104_DATA.course = {
  code: "CEUC104",
  title: "Object-Oriented Programming",
  program: "B.Tech Semester II",
  term: "Even Semester 2026–27",
  institution: "Charotar University of Science and Technology (CHARUSAT)",
  facultyDivision: "Faculty of Technology and Engineering (FTE)",
  language: "Java 25",
  credits: { total: 5, theory: 3, practical: 2 },
  hoursPerWeek: { theory: 3, practical: 4, total: 7, lab1: 2, lab2: 2 },
  totalHours: { theory: 45, practical: 60, total: 105 },
  weeks: 15,
  syllabusReference: "CEUC104 Object Oriented Programming_final_1 July 2026.docx",
  calendarReference: "EVEN SEM Academic Calendar 2026 -27.pdf",
  lastUpdated: "2027-01-01",
  overview:
    "CEUC104 introduces students to Object-Oriented Programming using Java 25. Students progress from core object modelling, encapsulation, and immutability through inheritance, polymorphism, abstraction, generics, exceptions, persistence, object-oriented design principles, and concurrent programming.",
  outcomesNote:
    "Final approved Course Outcomes (CO1–CO5). Official CO descriptions are preserved without renumbering: CO3 covers object-oriented design and patterns (Unit 4), and CO4 covers modular and robust programming (Unit 3).",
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
    theorySplitConfirmed: false,
    theorySplitNote:
      "Theory component splits follow official institutional assessment circulars.",
    practicalTotal: 100,
    practicalTrack: {
      label: "Numbered Practicals (P1–P9)",
      count: 9,
      rawPerPractical: 20,
      rawTotal: 180,
      normalizedMarks: 50,
      optionalProblemPolicy:
        "Optional Problem C exercises carry no marks unless officially approved and announced by the course coordinator."
    },
    projectTrack: {
      label: "Mini-Project (CECMS)",
      totalMarks: 50,
      milestoneSplitNote:
        "Marks are allocated at checkpoint level only. Individual milestone-level mark splits are not published.",
      checkpoints: [
        { id: "CP1", label: "Checkpoint 1", week: 4, dateRange: "11–17 Jan 2027", milestones: "M1–M3", marks: 10 },
        { id: "CP2", label: "Checkpoint 2", week: 9, dateRange: "15–21 Feb 2027", milestones: "M4–M6", marks: 10 },
        { id: "CP3", label: "Checkpoint 3", week: 14, dateRange: "22–28 Mar 2027", milestones: "M7–M9", marks: 15 },
        { id: "FINAL", label: "Final Integration, Viva & Demo", week: 15, dateRange: "29 Mar–4 Apr 2027", milestones: "Full CECMS", marks: 15 }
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
        detail: "Remediation/resubmission opportunities follow the course owner's scheduled reserve windows and announced limits."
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
  ],
  syllabusConflicts: [
    {
      area: "Unit 3 & Unit 4 CO mapping (Final)",
      observed:
        "Prior website versions swapped CO3 and CO4 descriptions to match unit numbers.",
      actionTaken:
        "Finalized: official CO descriptions are preserved (CO3 = design → Unit 4; CO4 = modular/robust programming → Unit 3) without renumbering."
    },
    {
      area: "Theory & practical assessment totals (Final)",
      observed:
        "Prior course.html listed unverified theory splits (20/20/60) and practical entries summing to 120.",
      actionTaken:
        "Finalized single-source marks model in data/course.js: 100 theory (splits per official institutional circulars) + 50 normalized practicals + 50 CECMS mini-project (10/10/15/15) = 200 total."
    },
    {
      area: "Lab reserve windows vs academic calendar exams (Final)",
      observed:
        "Lab Weeks 8 and 12 are designated reserve/revision/review windows in the practical schedule and distinct from institute-wide academic calendar examinations.",
      actionTaken:
        "Week 8 and Week 12 remain labelled strictly as lab reserve windows. Official institutional examination schedules follow EVEN SEM Academic Calendar 2026 -27.pdf."
    }
  ]
};
