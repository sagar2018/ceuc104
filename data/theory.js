/* ============================================================================
   CEUC104 — Theory Units & Modular Topic Registry
   Add or update a single topic entry here after dropping its HTML page or file.
   Official topic names follow the syllabus; Java 25 notes clarify non-Java terms.
   ============================================================================ */

window.CEUC104_DATA = window.CEUC104_DATA || {};

window.CEUC104_DATA.theoryUnits = [
  {
    id: "unit-01",
    number: 1,
    title: "OOP Foundations",
    hours: 10,
    weightPct: 22,
    coIds: ["CO1"],
    coConflictNote: "",
    indexPath: "theory/unit-01/index.html",
    summary:
      "Core object-oriented modelling principles: object model, class–object relationships, object creation and memory, constructors, encapsulation, access control, immutability, and object copying.",
    javaNote:
      "Syllabus mentions destructors and RAII for comparative OOP understanding. Java 25 uses constructors, garbage collection, and try-with-resources (AutoCloseable) rather than C++ destructors or deterministic RAII."
  },
  {
    id: "unit-02",
    number: 2,
    title: "Basic OOP Concepts: Inheritance, Polymorphism",
    hours: 11,
    weightPct: 25,
    coIds: ["CO2"],
    coConflictNote: "",
    indexPath: "theory/unit-02/index.html",
    summary:
      "Inheritance hierarchies, ad-hoc/subtype/parametric polymorphism, dynamic behaviour, this/super references, virtual dispatch mechanisms, and static vs dynamic binding.",
    javaNote:
      "Syllabus includes multiple inheritance, operator overloading, and templates as general OOP concepts. Java 25 does not support multiple class inheritance or user-defined operator overloading; it provides interfaces, method overloading, and type-erased generics."
  },
  {
    id: "unit-03",
    number: 3,
    title: "Advanced OOP Concepts and Modular Programming",
    hours: 9,
    weightPct: 20,
    coIds: ["CO4"],
    coConflictNote: "",
    indexPath: "theory/unit-03/index.html",
    summary:
      "Interfaces and abstract classes, exception hierarchy and design, generic programming, modular code organization, file I/O persistence, serialization, and memory/lifetime overview.",
    javaNote:
      "Syllabus mentions templates/specialization and namespaces conceptually. In Java 25, generics use type erasure (not C++ template specialization), and modular organization uses packages and the Java Platform Module System (JPMS)."
  },
  {
    id: "unit-04",
    number: 4,
    title: "Object-Oriented Design and Design Patterns",
    hours: 8,
    weightPct: 18,
    coIds: ["CO3"],
    coConflictNote: "",
    indexPath: "theory/unit-04/index.html",
    summary:
      "Class design with CRC cards, object relationships (association, aggregation, composition), UML modelling, cohesion/coupling, SOLID principles, interface vs inheritance trade-offs, and introductory design patterns.",
    javaNote:
      "Mixins, traits, and protocols are discussed conceptually; Java 25 models shared contracts and reusable default behaviour via interfaces (including default and static methods) and sealed hierarchies."
  },
  {
    id: "unit-05",
    number: 5,
    title: "Concurrent Programming & Language Design Issues",
    hours: 7,
    weightPct: 15,
    coIds: ["CO5"],
    coConflictNote: "",
    indexPath: "theory/unit-05/index.html",
    summary:
      "Processes vs threads, thread lifecycle, concurrent programming with executors/futures/concurrent collections/parallel streams, actor model overview, reflection, meta-programming, and type inference.",
    javaNote:
      "In Java 25, concurrency covers platform threads, synchronization, java.util.concurrent executors/collections, and modern language updates such as local variable type inference (var) and standard reflection APIs."
  }
];

window.CEUC104_DATA.theoryTopics = [
  /* ── Unit 1: OOP Foundations ─────────────────────────────────────────── */
  {
    id: "u01-intro-oop",
    unitId: "unit-01",
    order: 1,
    officialTitle: "Introduction to Object-Oriented Programming",
    searchTags: ["oop", "paradigm", "abstraction", "java 25", "introduction"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/introduction-to-oop.html",
    relatedPracticals: ["P1"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u01-object-model",
    unitId: "unit-01",
    order: 2,
    officialTitle: "Object Model and Characteristics of OOP",
    searchTags: ["object model", "state", "behavior", "identity"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/object-model.html",
    relatedPracticals: ["P1"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u01-class-object-rel",
    unitId: "unit-01",
    order: 3,
    officialTitle: "Class–Object Relationship",
    searchTags: ["class", "object", "instance", "members"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/class-object-relationship.html",
    relatedPracticals: ["P1"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u01-creation-memory",
    unitId: "unit-01",
    order: 4,
    officialTitle: "Object Creation and Memory Management",
    searchTags: ["heap", "stack", "allocation", "garbage collection", "references"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/object-creation-and-memory.html",
    relatedPracticals: ["P1", "P3"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u01-constructors-raii",
    unitId: "unit-01",
    order: 5,
    officialTitle: "Constructors and Destructors, Resource Acquisition Is Initialization (RAII)",
    searchTags: ["constructor", "overloading", "destructor", "raii", "try-with-resources", "autocloseable"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/constructors-and-resource-management.html",
    relatedPracticals: ["P1"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01",
    javaScopeNote: "Destructors and RAII are C++ concepts retained from the comparative syllabus. Java 25 relies on constructors, garbage collection, and try-with-resources (AutoCloseable) for deterministic resource closing."
  },
  {
    id: "u01-encapsulation",
    unitId: "unit-01",
    order: 6,
    officialTitle: "Encapsulation and Data Protection, Access Modifiers (Public, Private, Protected)",
    searchTags: ["encapsulation", "access modifiers", "validation", "private", "protected", "public"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/encapsulation-and-access-modifiers.html",
    relatedPracticals: ["P2"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u01-immutability",
    unitId: "unit-01",
    order: 7,
    officialTitle: "Immutability Models",
    searchTags: ["immutable", "final", "records", "defensive copy"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/immutability-models.html",
    relatedPracticals: ["P2"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u01-copying-binding",
    unitId: "unit-01",
    order: 8,
    officialTitle: "Object Copying and Binding Concepts, Deep Copy vs. Shallow Copy",
    searchTags: ["shallow copy", "deep copy", "reference", "copy constructor", "aliasing"],
    coIds: ["CO1"],
    pagePath: "theory/unit-01/object-copying-and-binding.html",
    relatedPracticals: ["P3"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },

  /* ── Unit 2: Inheritance & Polymorphism ──────────────────────────────── */
  {
    id: "u02-inheritance",
    unitId: "unit-02",
    order: 1,
    officialTitle: "Inheritance, Multiple Inheritance, Multilevel Inheritance",
    searchTags: ["inheritance", "extends", "multilevel", "multiple inheritance", "interfaces"],
    coIds: ["CO2"],
    pagePath: "theory/unit-02/inheritance-hierarchies.html",
    relatedPracticals: ["P4"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01",
    javaScopeNote: "Java 25 supports single class inheritance (extends) and multiple interface implementation (implements)—not multiple class inheritance."
  },
  {
    id: "u02-polymorphism-adhoc",
    unitId: "unit-02",
    order: 2,
    officialTitle: "Polymorphism, Ad-hoc Polymorphism (Function/Operator Overloading)",
    searchTags: ["polymorphism", "ad-hoc", "method overloading", "operator overloading"],
    coIds: ["CO2"],
    pagePath: "theory/unit-02/polymorphism-and-overloading.html",
    relatedPracticals: ["P4", "P5"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01",
    javaScopeNote: "Java 25 supports method overloading (ad-hoc polymorphism) and does NOT support user-defined operator overloading."
  },
  {
    id: "u02-subtype-parametric",
    unitId: "unit-02",
    order: 3,
    officialTitle: "Subtype Polymorphism (Method Overriding) and Parametric Polymorphism (Templates/Generics)",
    searchTags: ["overriding", "subtype", "parametric", "generics", "templates"],
    coIds: ["CO2"],
    pagePath: "theory/unit-02/subtype-and-parametric-polymorphism.html",
    relatedPracticals: ["P5", "P6"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01",
    javaScopeNote: "Java 25 implements parametric polymorphism with generics (type erasure), not C++ templates."
  },
  {
    id: "u02-dynamic-behaviour",
    unitId: "unit-02",
    order: 4,
    officialTitle: "Dynamic Behaviour, this Pointer, super/Base Class Reference, Virtual Table (vtable), Static vs. Dynamic Binding",
    searchTags: ["this", "super", "vtable", "dynamic dispatch", "static binding", "dynamic binding"],
    coIds: ["CO2"],
    pagePath: "theory/unit-02/dynamic-binding-and-dispatch.html",
    relatedPracticals: ["P5"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },

  /* ── Unit 3: Advanced OOP Concepts & Modular Programming ─────────────── */
  {
    id: "u03-interfaces-abstract",
    unitId: "unit-03",
    order: 1,
    officialTitle: "Interface and Abstract Classes",
    searchTags: ["interface", "abstract class", "contract", "default method"],
    coIds: ["CO4"],
    pagePath: "theory/unit-03/interfaces-and-abstract-classes.html",
    relatedPracticals: ["P6"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u03-exceptions",
    unitId: "unit-03",
    order: 2,
    officialTitle: "Exception Hierarchy and Design Considerations",
    searchTags: ["exception", "checked", "unchecked", "custom exception", "try-catch"],
    coIds: ["CO4"],
    pagePath: "theory/unit-03/exception-hierarchy-and-design.html",
    relatedPracticals: ["P6"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u03-generics-modules",
    unitId: "unit-03",
    order: 3,
    officialTitle: "Generic Programming, Templates and Specialization, Modular Programming through Namespaces",
    searchTags: ["generics", "templates", "packages", "modules", "namespaces", "jpms"],
    coIds: ["CO4"],
    pagePath: "theory/unit-03/generics-and-modular-programming.html",
    relatedPracticals: ["P6"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01",
    javaScopeNote: "Templates/specialization and namespaces are comparative syllabus terms. Java 25 provides type-erased generics, packages, and the Java Platform Module System (JPMS)."
  },
  {
    id: "u03-file-io-serialization",
    unitId: "unit-03",
    order: 4,
    officialTitle: "File Handling, Object Persistence, I/O Streams, Serialization and Deserialization",
    searchTags: ["file io", "csv", "streams", "serialization", "deserialization", "persistence"],
    coIds: ["CO4"],
    pagePath: "theory/unit-03/file-io-and-serialization.html",
    relatedPracticals: ["P7"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u03-lifetime-variance",
    unitId: "unit-03",
    order: 5,
    officialTitle: "Object Memory and Lifetime Management, Covariance, Contravariance, Invariance, and Escape Analysis",
    searchTags: ["stack", "heap", "covariance", "contravariance", "invariance", "escape analysis", "wildcards"],
    coIds: ["CO4"],
    pagePath: "theory/unit-03/memory-variance-and-escape-analysis.html",
    relatedPracticals: ["P6", "P7"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },

  /* ── Unit 4: OOD & Design Patterns ───────────────────────────────────── */
  {
    id: "u04-ood-crc-rel",
    unitId: "unit-04",
    order: 1,
    officialTitle: "Introduction to Object-Oriented Design (OOD), CRC Cards, Association, Aggregation, Composition",
    searchTags: ["ood", "crc cards", "association", "aggregation", "composition"],
    coIds: ["CO3"],
    pagePath: "theory/unit-04/ood-crc-and-relationships.html",
    relatedPracticals: ["P8"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u04-uml-modelling",
    unitId: "unit-04",
    order: 2,
    officialTitle: "UML Modelling, Use-Case Driven Design, Class, Sequence and Activity Diagrams",
    searchTags: ["uml", "use case", "class diagram", "sequence diagram", "activity diagram"],
    coIds: ["CO3"],
    pagePath: "theory/unit-04/uml-modelling.html",
    relatedPracticals: ["P8"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u04-solid-cohesion",
    unitId: "unit-04",
    order: 3,
    officialTitle: "Cohesion, Coupling, Modularity, SOLID Principles, Reusability and Extensibility",
    searchTags: ["solid", "cohesion", "coupling", "srp", "ocp", "lsp", "isp", "dip"],
    coIds: ["CO3"],
    pagePath: "theory/unit-04/solid-cohesion-and-coupling.html",
    relatedPracticals: ["P8"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u04-design-patterns",
    unitId: "unit-04",
    order: 4,
    officialTitle: "Interface-Based vs Inheritance-Based Design, Design Patterns, Common Mistakes, Mixins, Traits and Protocols",
    searchTags: ["design patterns", "composition over inheritance", "mixins", "traits", "protocols"],
    coIds: ["CO3"],
    pagePath: "theory/unit-04/design-patterns-and-tradeoffs.html",
    relatedPracticals: ["P8"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },

  /* ── Unit 5: Concurrent Programming & Language Design Issues ─────────── */
  {
    id: "u05-threads-lifecycle",
    unitId: "unit-05",
    order: 1,
    officialTitle: "Process vs Thread, Thread Model, Thread Lifecycle, Thread Creation and Management",
    searchTags: ["thread", "process", "lifecycle", "runnable", "synchronization"],
    coIds: ["CO5"],
    pagePath: "theory/unit-05/threads-and-lifecycle.html",
    relatedPracticals: ["P9"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u05-modern-concurrency",
    unitId: "unit-05",
    order: 2,
    officialTitle: "Modern Concurrent Programming: Concurrent Collections, Futures, Executors, Parallel Streams and Actor Model Basics",
    searchTags: ["executor", "future", "concurrent collections", "parallel streams", "actor model", "race condition"],
    coIds: ["CO5"],
    pagePath: "theory/unit-05/modern-concurrency-and-executors.html",
    relatedPracticals: ["P9"],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  },
  {
    id: "u05-reflection-type-inference",
    unitId: "unit-05",
    order: 3,
    officialTitle: "Reflection, Meta Programming, Parsing OOP Constructs, and Overview of Type Inference",
    searchTags: ["reflection", "meta programming", "type inference", "var", "language design"],
    coIds: ["CO5"],
    pagePath: "theory/unit-05/reflection-and-type-inference.html",
    relatedPracticals: [],
    resources: [],
    status: "Final",
    lastUpdated: "2027-01-01"
  }
];
