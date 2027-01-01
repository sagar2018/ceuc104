/* ============================================================================
   CEUC104 — CECMS Mini-Project & Milestones (M1–M9) Registry
   Official Name: Campus Event and Competition Management System (CECMS)
   Checkpoint marks are defined centrally in data/course.js (10 / 10 / 15 / 15 = 50).
   ============================================================================ */

window.CEUC104_DATA = window.CEUC104_DATA || {};

window.CEUC104_DATA.project = {
  shortName: "CECMS",
  fullName: "Campus Event and Competition Management System (CECMS)",
  type: "Individual, common semester-long Java 25 console application",
  inScope: [
    "Simulated roles via console menus (no real authentication)",
    "Configurable campus events and categories",
    "Individual and team registrations",
    "Capacity limits and eligibility checks",
    "Participation tracking and competition results",
    "Console summary reports",
    "Text/CSV persistence and Java object serialization/restoration",
    "Thread-safe concurrent registration"
  ],
  outOfScope: [
    "Real user authentication, login credentials, or password storage",
    "Payment processing or financial gateways",
    "Ticket generation, QR codes, or PDF passes",
    "Graphical user interface (GUI) or web frontend",
    "External relational/NoSQL databases",
    "Networking, sockets, or REST APIs"
  ],
  srsStatus: "Final",
  srsNote:
    "Approved CECMS milestone sequence and scope."
};

window.CEUC104_DATA.milestones = [
  {
    id: "M1",
    slug: "m01",
    number: 1,
    title: "Basic event and participant records",
    weeks: [2],
    dateRange: "28 Dec 2026–3 Jan 2027",
    checkpointId: "CP1",
    previousMilestone: null,
    alignedPractical: "P1",
    pagePath: "milestones/m01.html",
    linkedResources: [],
    status: "Final",
    summary: "Model foundational campus event and participant records as clean Java 25 classes with constructors and core operations."
  },
  {
    id: "M2",
    slug: "m02",
    number: 2,
    title: "Secure and validate data",
    weeks: [3],
    dateRange: "4–10 Jan 2027",
    checkpointId: "CP1",
    previousMilestone: "M1",
    alignedPractical: "P2",
    pagePath: "milestones/m02.html",
    linkedResources: [],
    status: "Final",
    summary: "Apply encapsulation, access control, invariant checks, and immutable value modelling to protect CECMS records."
  },
  {
    id: "M3",
    slug: "m03",
    number: 3,
    title: "Categories, relationships and copies",
    weeks: [4],
    dateRange: "11–17 Jan 2027",
    checkpointId: "CP1",
    previousMilestone: "M2",
    alignedPractical: "P3",
    pagePath: "milestones/m03.html",
    linkedResources: [],
    status: "Final",
    summary: "Model configurable event categories, object relationships, and safe independent copying (shallow vs deep copy). Reviewed at Checkpoint 1 (Week 4)."
  },
  {
    id: "M4",
    slug: "m04",
    number: 4,
    title: "Event classification and individual/team participation",
    weeks: [5],
    dateRange: "18–24 Jan 2027",
    checkpointId: "CP2",
    previousMilestone: "M3",
    alignedPractical: "P4",
    pagePath: "milestones/m04.html",
    linkedResources: [],
    status: "Final",
    summary: "Classify campus events using inheritance hierarchies and support both individual and team participation structures."
  },
  {
    id: "M5",
    slug: "m05",
    number: 5,
    title: "Registration workflows, capacity and eligibility",
    weeks: [6, 7],
    dateRange: "25 Jan–7 Feb 2027",
    checkpointId: "CP2",
    previousMilestone: "M4",
    alignedPractical: "P5",
    parts: [
      { id: "part-a", label: "Part A", week: 6, title: "Registration workflows" },
      { id: "part-b", label: "Part B", week: 7, title: "Registration, capacity and eligibility" }
    ],
    pagePath: "milestones/m05.html",
    linkedResources: [],
    status: "Final",
    summary: "Two-week milestone covering polymorphic registration workflows (Week 6, Part A) and capacity/eligibility enforcement (Week 7, Part B)."
  },
  {
    id: "M6",
    slug: "m06",
    number: 6,
    title: "Validation, exceptions and collections",
    weeks: [9],
    dateRange: "15–21 Feb 2027",
    checkpointId: "CP2",
    previousMilestone: "M5",
    alignedPractical: "P6",
    pagePath: "milestones/m06.html",
    linkedResources: [],
    status: "Final",
    summary: "Strengthen CECMS with interfaces/abstract types, domain exceptions, generics, and Java Collections. Reviewed at Checkpoint 2 (Week 9)."
  },
  {
    id: "M7",
    slug: "m07",
    number: 7,
    title: "Text/CSV, serialization and restoration",
    weeks: [10],
    dateRange: "22–28 Feb 2027",
    checkpointId: "CP3",
    previousMilestone: "M6",
    alignedPractical: "P7",
    pagePath: "milestones/m07.html",
    linkedResources: [],
    status: "Final",
    summary: "Starts in Week 10, after Checkpoint 2. Implement text/CSV persistence, Java object serialization, and reliable restoration of CECMS data."
  },
  {
    id: "M8",
    slug: "m08",
    number: 8,
    title: "Design, participation, results, reports, refactoring and role-based menus",
    weeks: [11, 13],
    dateRange: "1–7 Mar & 15–21 Mar 2027",
    checkpointId: "CP3",
    previousMilestone: "M7",
    alignedPractical: "P8",
    parts: [
      { id: "part-a", label: "Part A", week: 11, title: "Design, participation, results and reports" },
      { id: "part-b", label: "Part B", week: 13, title: "Refactoring and role-based menus" }
    ],
    pagePath: "milestones/m08.html",
    linkedResources: [],
    status: "Final",
    summary: "Two-week milestone spanning Weeks 11 and 13 (Week 12 is project review, documentation and defect resolution). Adds participation, results, reports, refactoring, and simulated role-based console menus."
  },
  {
    id: "M9",
    slug: "m09",
    number: 9,
    title: "Thread-safe concurrent registration",
    weeks: [14],
    dateRange: "22–28 Mar 2027",
    checkpointId: "CP3",
    previousMilestone: "M8",
    alignedPractical: "P9",
    pagePath: "milestones/m09.html",
    linkedResources: [],
    status: "Final",
    summary: "Protect shared event capacity and registration state under concurrent registration threads. Reviewed at Checkpoint 3 (Week 14) ahead of final Week 15 integration, Git submission, viva, and demo."
  }
];
