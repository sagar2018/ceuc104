/* ============================================================================
   CEUC104 — Theory Sessions / Lesson Plan Registry
   ============================================================================ */

window.CEUC104_DATA = window.CEUC104_DATA || {};

window.CEUC104_DATA.sessionsNote =
  "Theory session plan mapped across 45 syllabus hours. Exact lecture dates follow the official timetable.";

window.CEUC104_DATA.sessions = [
  {
    id: "session-01",
    sessionNo: "01",
    weekNo: 1,
    date: "Per timetable",
    unitId: "unit-01",
    topicId: "u01-intro-oop",
    title: "Course Orientation, Java 25 Setup & Introduction to OOP",
    hours: 1,
    pagePath: "sessions/session-01.html",
    resources: [],
    status: "Final"
  },
  {
    id: "u01-block",
    sessionNo: "02–10",
    weekNo: "1–4",
    date: "Per timetable",
    unitId: "unit-01",
    topicId: "u01-object-model",
    title: "OOP Foundations (Object Model, Memory, Constructors, Encapsulation, Immutability, Shallow/Deep Copy)",
    hours: 9,
    pagePath: "theory/unit-01/index.html",
    resources: [],
    status: "Final"
  },
  {
    id: "u02-block",
    sessionNo: "11–21",
    weekNo: "4–7",
    date: "Per timetable",
    unitId: "unit-02",
    topicId: "u02-inheritance",
    title: "Inheritance, Overloading, Overriding, Polymorphism & Dynamic Dispatch",
    hours: 11,
    pagePath: "theory/unit-02/index.html",
    resources: [],
    status: "Final"
  },
  {
    id: "u03-block",
    sessionNo: "22–30",
    weekNo: "8–10",
    date: "Per timetable",
    unitId: "unit-03",
    topicId: "u03-interfaces-abstract",
    title: "Abstract Classes, Interfaces, Exceptions, Generics, File I/O, Serialization & Lifetime",
    hours: 9,
    pagePath: "theory/unit-03/index.html",
    resources: [],
    status: "Final"
  },
  {
    id: "u04-block",
    sessionNo: "31–38",
    weekNo: "11–13",
    date: "Per timetable",
    unitId: "unit-04",
    topicId: "u04-ood-crc-rel",
    title: "Object-Oriented Design, CRC Cards, UML Modelling, SOLID Principles & Design Patterns",
    hours: 8,
    pagePath: "theory/unit-04/index.html",
    resources: [],
    status: "Final"
  },
  {
    id: "u05-block",
    sessionNo: "39–45",
    weekNo: "13–15",
    date: "Per timetable",
    unitId: "unit-05",
    topicId: "u05-threads-lifecycle",
    title: "Multithreading, Executors, Concurrent Collections, Reflection & Type Inference",
    hours: 7,
    pagePath: "theory/unit-05/index.html",
    resources: [],
    status: "Final"
  }
];
