# Project Structure: To-Do List Life Dashboard

## Directory Layout

```
Mini Project_Code Camp/
├── .kiro/                      # Kiro configuration and documentation
│   ├── steering/               # Context and guidance documents
│   │   ├── product.md          # Product vision and features
│   │   ├── tech.md             # Technology stack and architecture
│   │   └── structure.md        # This file - project organization
│   └── specs/                  # Detailed specifications
│       ├── requirements.md     # Functional and non-functional requirements
│       ├── design.md           # UI/UX and architecture design
│       └── tasks.md            # Development tasks and checklist
│
├── css/                        # Styles directory
│   └── styles.css              # Single CSS file for all styling
│
├── js/                         # JavaScript directory
│   └── app.js                  # Single JavaScript file for all logic
│
├── index.html                  # Main HTML file (entry point)
└── README.md                   # Project documentation for GitHub
```

## File Responsibilities

### index.html
- Document structure
- Semantic HTML5 elements
- Link to CSS and JavaScript files
- Main sections:
  - Header with clock and greeting
  - Pomodoro timer section
  - To-Do list section
  - Quick links section

### css/styles.css
- Complete styling for the application
- Organized by sections:
  - CSS variables for theming
  - Base/reset styles
  - Layout and grid
  - Component styles (clock, timer, tasks, links)
  - Responsive breakpoints
  - Utility classes

### js/app.js
- Complete application logic
- Organized by functionality:
  - Local Storage utilities
  - DOM element references
  - Clock and greeting updates
  - Pomodoro timer logic
  - To-Do list CRUD operations
  - Quick links management
  - Event listeners
  - Initialization code

## Code Organization Strategy

### Modular Organization (within single file)
Even though we use single files, organize code into clear sections with comments:

```javascript
// ===================================
// SECTION NAME
// ===================================

// Code for that section...
```

### Naming Conventions
- **CSS Classes**: Use descriptive, kebab-case names (e.g., `.timer-controls`, `.task-item`)
- **JavaScript Variables**: Use camelCase (e.g., `currentTask`, `pomodoroTimer`)
- **JavaScript Functions**: Use verb-noun pattern (e.g., `addTask()`, `updateClock()`)
- **JavaScript Constants**: Use UPPER_SNAKE_CASE for true constants (e.g., `DEFAULT_POMODORO_MINUTES`)

## Data Flow

### Local Storage Keys
- `todoTasks`: Array of task objects
- `quickLinks`: Array of link objects
- `userName`: User's custom name (future feature)
- `pomodoroMinutes`: Custom Pomodoro duration (future feature)

### State Management
- Local Storage is the single source of truth
- Read from Local Storage on page load
- Write to Local Storage on data changes
- UI reflects Local Storage state

## Scalability Considerations

### Future Extensions
The structure allows for easy addition of:
- User preferences/settings panel
- Theme customization
- Additional timer modes
- Task categories/tags
- Import/export functionality

### Browser Extension Conversion
The standalone web app can be converted to a browser extension by:
- Adding `manifest.json`
- Using chrome.storage API instead of Local Storage
- Setting as new tab page or popup

## Git Workflow

### Repository Location
- Local: `C:\Users\dzakyzidane\OneDrive\Documents\GitHub\CodingCamp-14 Desember-Dzaky`
- Remote: GitHub repository

### Commit Strategy
- Initial commit: Base structure
- Feature commits: One commit per major feature
- Final commit: Polish and documentation

### GitHub Pages
- Deploy from main branch
- Use root directory or `/docs` folder
- Access via `https://<username>.github.io/<repo-name>/`
