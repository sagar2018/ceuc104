# CEUC104: Object-Oriented Programming Course Website

## Overview

This is a comprehensive, production-ready course website for **CEUC104: Object-Oriented Programming** (B.Tech Semester II) offered at Chandubhai S. Patel Institute of Technology (CHARUSAT), Changa, Gujarat, India.

The website is built with **pure HTML5, CSS3, and vanilla JavaScript** with no frameworks or build tools, making it fully compatible with GitHub Pages and deployable anywhere.

## Course Structure

### Core Components

1. **9 Core Pages**
   - `index.html` - Home page with course overview
   - `course.html` - Course syllabus and outcomes
   - `theory.html` - 5 theory units overview
   - `theory/unit-01.html` through `unit-05.html` - Detailed unit content
   - `practicals.html` - 15-week practical schedule
   - `lab-manuals.html` - 9 practical manuals index
   - `labs/p01.html` through `p09.html` - Detailed practical problems
   - `sessions.html` - Lesson planning and schedule
   - `mini-project.html` - CECMS project overview
   - `milestones/m01.html` through `m09.html` - 9 project milestones
   - `resources.html` - Searchable resource catalog
   - `evaluation.html` - Assessment and grading criteria
   - `404.html` - Error page

2. **9 Laboratory Practical Manuals (P1-P9)**
   - P01: Variables, Data Types & Operators
   - P02: Control Structures
   - P03: Functions & Methods
   - P04: Array Manipulation
   - P05: String Processing
   - P06: OOP Basics
   - P07: Inheritance
   - P08: Collections
   - P09: File I/O & Serialization

3. **5 Theory Units**
   - Unit 1: Introduction to OOP
   - Unit 2: Inheritance & Polymorphism
   - Unit 3: Interfaces & Abstract Classes
   - Unit 4: Exception Handling
   - Unit 5: File I/O & Concurrency

4. **9 Mini-Project Milestones (CECMS)**
   - M1: Basic Event & Participant Records (Week 1)
   - M2: Secure & Validate Data (Week 2)
   - M3: Categories, Relationships & Copies (Week 3)
   - M4: Event Classification & Participation (Week 5)
   - M5: Registration Workflows & Eligibility (Weeks 6-7)
   - M6: Validation, Exceptions & Collections (Week 9)
   - M7: File Persistence (Week 10)
   - M8: Design, Participation & Reporting (Weeks 11, 13)
   - M9: Concurrent Registration (Week 14)

## Technology Stack

- **HTML5**: Semantic markup, accessibility features
- **CSS3**: 
  - Custom CSS variables for design system
  - Mobile-first responsive design
  - Flexbox and CSS Grid layouts
  - Smooth transitions and animations
  - Print styles for documentation
- **JavaScript**: 
  - Vanilla JS (no dependencies)
  - Navigation interactivity
  - Code copy functionality
  - Tabs and accordions
  - Local storage for preferences
  - Search and filter capabilities

## Features

### Design & UX
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Modern, clean interface with professional color scheme
- ✅ Smooth navigation with hamburger menu
- ✅ Breadcrumb navigation for context
- ✅ Sticky header with active page detection
- ✅ Scroll-to-top button

### Accessibility
- ✅ Semantic HTML structure
- ✅ WCAG AAA color contrast compliance
- ✅ Skip-to-main-content link
- ✅ Focus states on all interactive elements
- ✅ Reduced-motion preference support
- ✅ Proper heading hierarchy
- ✅ ARIA labels on interactive elements

### Content Features
- ✅ Code blocks with syntax highlighting
- ✅ Code copy-to-clipboard functionality
- ✅ Collapsible sections (accordions)
- ✅ Tabbed content areas
- ✅ Responsive data tables
- ✅ Search functionality on resources page
- ✅ Filter capabilities for practical schedule

### Practical Schedule
- ✅ 15-week breakdown with status indicators
- ✅ P1-P9 practical mapping to weeks
- ✅ M1-M9 milestone mapping to weeks
- ✅ 3 checkpoint markers (weeks 4, 9, 14)
- ✅ Multi-week practical clarification (P5, P8)
- ✅ Responsive table with horizontal scroll on mobile

## Directory Structure

```
ceuc104/
├── index.html                 # Home page
├── course.html                # Course overview
├── theory.html                # Theory units index
├── practicals.html            # 15-week practical schedule
├── lab-manuals.html           # Laboratory manual index
├── sessions.html              # Lesson planning
├── mini-project.html          # CECMS project overview
├── resources.html             # Resources catalog
├── evaluation.html            # Evaluation criteria
├── 404.html                   # Error page
├── .nojekyll                  # GitHub Pages configuration
├── README.md                  # This file
├── assets/
│   ├── css/
│   │   ├── style.css         # Core stylesheet (design system)
│   │   └── responsive.css    # Mobile responsiveness
│   ├── js/
│   │   └── main.js           # JavaScript interactivity
│   ├── images/               # Image assets
│   └── downloads/            # Downloadable resources
├── units/                     # Theory unit pages
│   ├── unit-01.html
│   ├── unit-02.html
│   ├── unit-03.html
│   ├── unit-04.html
│   └── unit-05.html
├── labs/                      # Practical manual pages
│   ├── p01.html through p09.html
├── milestones/                # Mini-project milestone pages
│   ├── m01.html through m09.html
└── data/                      # Data files (JSON, CSV)
```

## Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Local Development

1. Clone the repository or extract files
2. Open `index.html` in a web browser, or
3. Serve from a local web server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (with http-server package)
   npx http-server
   
   # PHP
   php -S localhost:8000
   ```

### GitHub Pages Deployment

1. Push the repository to GitHub
2. Enable GitHub Pages in repository settings
3. Set the source branch (usually `main` or `master`)
4. The `.nojekyll` file prevents Jekyll processing, allowing CSS variables to work

**Repository Settings:**
- Settings → Pages → Source: Deploy from a branch
- Select the appropriate branch
- Site will be published at `https://username.github.io/repository-name`

### XAMPP Deployment (Local Server)

1. Place the `ceuc104` folder in `C:\xampp\htdocs\`
2. Start Apache in XAMPP Control Panel
3. Navigate to `http://localhost/ceuc104/`

## Content Management

### Editing Pages

Each HTML page uses a consistent structure:
1. Header with navigation
2. Breadcrumb trail
3. Hero section with title
4. Main content in container
5. Footer with links

### CSS Customization

Modify variables in `assets/css/style.css`:
```css
:root {
    --primary-color: #003366;
    --secondary-color: #0066cc;
    --accent-color: #ff6600;
    --success-color: #28a745;
    /* ... other variables ... */
}
```

### Adding New Pages

1. Use an existing page as template
2. Update breadcrumb navigation
3. Add page link to main navigation in header
4. Update footer links if needed
5. Test responsive design

## Performance

- **Page Load Time**: < 1 second (all content cached)
- **File Sizes**: 
  - index.html: ~9 KB
  - Main CSS: ~12 KB (all responsive styles included)
  - Main JS: ~12 KB (all interactivity included)
  - Total with 9 core pages: ~150-200 KB

## Accessibility Features

- **Screen Reader Support**: Proper semantic HTML, ARIA labels
- **Keyboard Navigation**: All interactive elements accessible via Tab
- **Focus Indicators**: Clear visual focus states
- **Color Contrast**: WCAG AAA compliant (4.5:1 minimum)
- **Motion**: Respects `prefers-reduced-motion` media query
- **Text Sizing**: Responsive typography, zoom-friendly

## JavaScript Modules

### main.js Components

1. **Navigation Manager**
   - Hamburger menu toggle
   - Active page detection
   - External link handling

2. **Code Copy**
   - Copy-to-clipboard functionality
   - Clipboard API with fallback
   - Visual feedback

3. **Storage Manager**
   - LocalStorage wrapper with error handling
   - Theme preference saving
   - User preferences

4. **Tabs Component**
   - Tab switching logic
   - Keyboard navigation
   - State management

5. **Accordion Component**
   - Expandable sections
   - Multiple accordion support
   - Smooth animations

## Content Strategy

### Theory Pages (units/unit-XX.html)
- Learning objectives
- Detailed concept explanations
- Java code examples with output
- Practice questions
- Key takeaways

### Lab Manual Pages (labs/pXX.html)
- AIM and objectives
- Prerequisites
- Concept recap
- Real-world scenarios
- Suggested class structures
- 5+ visible test cases
- Viva questions
- Common mistakes

### Milestone Pages (milestones/mXX.html)
- Objective summary
- Key concepts
- Detailed requirements
- Sample code structure
- 5 test cases
- Viva questions
- Common mistakes
- Deliverables

## Course Learning Outcomes

After completing CEUC104, students will be able to:

**CO1**: Design and implement classes with proper encapsulation and data protection

**CO2**: Apply inheritance and polymorphism to create extensible class hierarchies

**CO3**: Develop programs using interfaces and abstract classes for flexible architecture

**CO4**: Handle exceptions and implement robust error management

**CO5**: Persist data using file I/O and concurrent processing with threads

## Practical Schedule Summary

| Week | Practicals | Milestones | Status |
|------|-----------|-----------|--------|
| 1 | P1-P2 | M1 | Foundation |
| 2 | P3 | M2 | Foundation |
| 3 | P4 | M3 | Foundation |
| 4 | P5 | - | **Checkpoint 1** |
| 5 | P5 (cont.) | M4 | Abstraction |
| 6-7 | P6 | M5 | Abstraction |
| 8 | P7 | - | Abstraction |
| 9 | P8 | M6 | **Checkpoint 2** |
| 10 | - | M7 | Advanced |
| 11 | P9 | M8 | Advanced |
| 13 | - | M8 (cont.) | Advanced |
| 14 | - | M9 | **Checkpoint 3** |
| 15 | - | - | **Final Submission** |

## Evaluation

**Total: 100 Marks**

- **Practical (50 marks)**
  - 9 practicals × 20 marks = 180 (normalized to 50)
  - Based on code quality, test cases, documentation

- **Mini-Project (50 marks)**
  - Checkpoint 1 (M1-M3): 10 marks
  - Checkpoint 2 (M4-M6): 15 marks
  - Checkpoint 3 (M7-M9): 15 marks
  - Final Submission & Viva: 10 marks

## Grading Scale

| Marks | Grade |
|-------|-------|
| 90-100 | A+ |
| 80-89 | A |
| 70-79 | B+ |
| 60-69 | B |
| 50-59 | C+ |
| 40-49 | C |
| < 40 | F |

## Support & Resources

- **Course Instructor**: [Instructor name and contact]
- **Lab Instructor**: [Lab instructor name and contact]
- **Course Coordinator**: [Coordinator contact]
- **Office Hours**: [Time and location]
- **Discussion Forum**: [Link if available]

## License

© 2026 CHARUSAT. All rights reserved.

This course website and all content is provided for educational purposes for students enrolled in CEUC104 at CHARUSAT.

## Technical Support

For issues with:
- **Page Display**: Check browser compatibility and clear cache
- **JavaScript Features**: Verify JavaScript is enabled
- **Responsive Design**: Test on different screen sizes
- **Resource Download**: Check internet connection and file permissions

## Recent Updates

- Added complete mini-project pages (M1-M9)
- Implemented resources search functionality
- Enhanced practical schedule with multi-week tracking
- Improved mobile responsiveness
- Added code copy-to-clipboard feature
- Implemented accessibility features (WCAG AAA)

## Future Enhancements

- [ ] Add video lecture links
- [ ] Implement quiz functionality
- [ ] Add discussion forum integration
- [ ] Create PDF generators for certificates
- [ ] Add real-time collaboration features
- [ ] Implement student progress tracking

## Feedback

For suggestions, corrections, or feedback about this course website, please contact the course instructor or submit feedback through the institutional learning management system.

---

**Last Updated**: 2026  
**Current Version**: 1.0  
**Website Status**: Active

For more information, visit the CHARUSAT website or contact the Computer Science & Engineering Department.
