/* ============================================================================
   CEUC104 — Central Resources Registry
   Contains only verified public references and approved course folder links.
   ============================================================================ */

window.CEUC104_DATA = window.CEUC104_DATA || {};

window.CEUC104_DATA.resources = [
  /* ── Course Shared Folders (verify student view permissions on Drive) ── */
  {
    id: "res-drive-course",
    title: "CEUC104 Course Drive Folder",
    category: "Course Folders",
    type: "Google Drive Folder",
    scope: "All Units",
    version: "2026–27 Even",
    audience: "Students (access controlled)",
    publicAvailability: "Final",
    verifiedUrl: "https://drive.google.com/drive/folders/1yhQvduI6Fn-tgOZvXdXvuVqEW7LMiWVf?usp=share_link",
    description: "Central Google Drive folder for CEUC104 course materials (institutional view access required)."
  },
  {
    id: "res-drive-sessions",
    title: "Theory Sessions Drive Folder",
    category: "Course Folders",
    type: "Google Drive Folder",
    scope: "Theory Sessions",
    version: "2026–27 Even",
    audience: "Students (access controlled)",
    publicAvailability: "Final",
    verifiedUrl: "https://drive.google.com/drive/folders/1apCxZrq7t-Cv4c7sFjWLHn4KFwHSCqpv",
    description: "Google Drive folder for session-wise theory material and handouts (institutional view access required)."
  },
  {
    id: "res-drive-practicals",
    title: "Practicals & Lab Manuals Drive Folder",
    category: "Course Folders",
    type: "Google Drive Folder",
    scope: "P1–P9",
    version: "2026–27 Even",
    audience: "Students (access controlled)",
    publicAvailability: "Final",
    verifiedUrl: "https://drive.google.com/drive/folders/1CD7pGnp_U4dXW9Cr3MIShG9A4lntyKjM",
    description: "Google Drive folder for student laboratory manuals and reference handouts (institutional view access required)."
  },

  /* ── Official Java 25 Documentation & Specifications ─────────────────── */
  {
    id: "res-java25-api",
    title: "Java SE 25 & JDK 25 API Specification",
    category: "Java 25 Docs",
    type: "Official API Docs",
    scope: "All Units / P1–P9",
    version: "Java 25",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://docs.oracle.com/en/java/javase/25/docs/api/index.html",
    description: "Primary official API reference for packages, classes, interfaces, collections, I/O, serialization, and java.util.concurrent in Java 25."
  },
  {
    id: "res-jls-25",
    title: "The Java Language Specification — Java SE 25 Edition",
    category: "Java 25 Docs",
    type: "Official Specification",
    scope: "Units 1–5",
    version: "Java 25",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://docs.oracle.com/en/java/javase/25/docs/specs/jls/index.html",
    description: "Authoritative specification for Java syntax, type rules, inheritance, overriding, generics, exceptions, and language semantics."
  },
  {
    id: "res-jvms-25",
    title: "The Java Virtual Machine Specification — Java SE 25 Edition",
    category: "Java 25 Docs",
    type: "Official Specification",
    scope: "Unit 2 / Unit 3 / Unit 5",
    version: "Java 25",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://docs.oracle.com/en/java/javase/25/docs/specs/jvms/index.html",
    description: "Reference for JVM runtime data areas, class loading, bytecode invocation, and execution model."
  },
  {
    id: "res-dev-java",
    title: "Oracle Dev.java Learning Portal",
    category: "Java 25 Docs",
    type: "Official Tutorials",
    scope: "Units 1–5",
    version: "Modern Java",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://dev.java/learn/",
    description: "Oracle's modern Java learning trails covering language basics, OOP, classes, inheritance, interfaces, collections, exceptions, I/O, and concurrency."
  },
  {
    id: "res-jdk25-hub",
    title: "JDK 25 Documentation Hub",
    category: "Java 25 Docs",
    type: "Official Guide",
    scope: "Week 1 / All Units",
    version: "Java 25",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://docs.oracle.com/en/java/javase/25/",
    description: "Central Oracle portal for JDK 25 release notes, tool guides (javac, java, jshell, jar), and developer documentation."
  },

  /* ── Official Course Textbooks ───────────────────────────────────────── */
  {
    id: "res-book-t1",
    title: "Java: The Complete Reference (13th Edition)",
    category: "Textbooks",
    type: "Textbook",
    scope: "Units 1–5",
    version: "ISBN 978-1265058432",
    audience: "Students",
    publicAvailability: "Published",
    localPath: null,
    verifiedUrl: null,
    description: "Herbert Schildt and Danny Coward, McGraw Hill (2024). Official course textbook. Covers Java SE 21; consult the Java 25 API specification for JDK 25 changes."
  },
  {
    id: "res-book-t2",
    title: "Object-Oriented Analysis, Design and Implementation (3rd Edition)",
    category: "Textbooks",
    type: "Textbook",
    scope: "Unit 4 / CECMS",
    version: "ISBN 978-9393330765",
    audience: "Students",
    publicAvailability: "Published",
    localPath: null,
    verifiedUrl: null,
    description: "Brahma Dathan and Sarnath Ramnath, Universities Press (2024). Official textbook for UML modelling, OOD principles, design patterns, and integrated Java case studies."
  },

  /* ── Approved Development Tools & IDEs ───────────────────────────────── */
  {
    id: "res-ide-intellij",
    title: "IntelliJ IDEA",
    category: "Tools & IDEs",
    type: "IDE",
    scope: "Week 1 / P1–P9 / CECMS",
    version: "Latest (supports JDK 25)",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://www.jetbrains.com/idea/",
    description: "Recommended Java IDE with project SDK configuration, debugger, and refactoring support."
  },
  {
    id: "res-ide-eclipse",
    title: "Eclipse IDE for Java Developers",
    category: "Tools & IDEs",
    type: "IDE",
    scope: "Week 1 / P1–P9 / CECMS",
    version: "Latest",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://www.eclipse.org/",
    description: "Open-source Java IDE commonly used in university laboratories."
  },
  {
    id: "res-ide-vscode",
    title: "Visual Studio Code",
    category: "Tools & IDEs",
    type: "Editor / IDE",
    scope: "Week 1 / P1–P9 / CECMS",
    version: "Latest (with Extension Pack for Java)",
    audience: "Students",
    publicAvailability: "Published",
    verifiedUrl: "https://code.visualstudio.com/",
    description: "Lightweight editor usable with a local JDK 25 installation and Java extensions."
  }
];
