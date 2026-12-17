# Design Specification

## UI/UX Design

### Design Principles
1. **Card-Based Layout**: Clean cards with rounded corners
2. **Purple Gradient Background**: Modern, vibrant appearance
3. **Minimal & Focused**: Each section has clear purpose
4. **Consistency**: Uniform styling and interaction patterns
5. **Responsiveness**: Works well on different screen sizes

## Visual Design Reference

The design is inspired by modern dashboard interfaces with:
- **Purple gradient background** (#7C6FDC to #9D8FE8)
- **White cards** with subtle shadows
- **Centered layout** with consistent spacing
- **Clean typography** with clear hierarchy

## Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│                PURPLE GRADIENT BACKGROUND                │
│  ┌───────────────────────────────────────────────────┐  │
│  │         GREETING CARD (Full Width)                │  │
│  │   10:45:22                                        │  │
│  │   Tuesday, January 27, 2026                       │  │
│  │   Good Morning                                    │  │
│  └───────────────────────────────────────────────────┘  │
│                                                          │
│  ┌─────────────────────────┐  ┌────────────────────┐   │
│  │   FOCUS TIMER CARD      │  │   TASKS CARD       │   │
│  │   Focus Timer           │  │   Tasks            │   │
│  │   25:00                 │  │   [Add task...]    │   │
│  │   [Start] [Stop] [Reset]│  │   ☐ task  [Delete]│   │
│  └─────────────────────────┘  └────────────────────┘   │
│                                                          │
│  ┌───────────────────────────────────────────────────┐  │
│  │         QUICK LINKS CARD (Full Width)             │  │
│  │   Quick Links                                     │  │
│  │   [Name] [URL] [Add Link]                        │  │
│  │   [Google ⓧ] [Gmail ⓧ] [Calendar ⓧ]             │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Component Specifications

### 1. Clock & Greeting Section
**Elements:**
- Large digital clock display (HH:MM:SS)
- Date display (Day, DD Month YYYY)
- Greeting message with time-based text

**Styling:**
- Centered alignment
- Large, readable font for time
- Smaller font for date
- Warm, welcoming color for greeting

**Behavior:**
- Updates every second
- Greeting changes based on current hour

### 2. Pomodoro Timer
**Elements:**
- Large timer display (MM:SS format)
- Three control buttons: Start, Stop, Reset
- Optional: Progress indicator/ring

**Styling:**
- Prominent display, easy to read from distance
- Monospace font for numbers
- Clear, distinguishable buttons
- Visual feedback on button click

**States:**
- **Idle**: Timer shows 25:00, Start button enabled
- **Running**: Timer counting down, Stop button enabled
- **Paused**: Timer stopped mid-countdown, Start button shows "Resume"
- **Completed**: Visual/audio notification (future enhancement)

**Interactions:**
- **Click Start**: Begin countdown
- **Click Stop**: Pause countdown
- **Click Reset**: Return to initial state (25:00)

### 3. To-Do List
**Elements:**
- Section title
- Input field for new tasks with "Add" button
- List of tasks with checkboxes
- Delete button per task (simpler than edit+delete)

**Task Item Layout:**
```
[☐] Task text goes here    [Delete]
```

**Styling:**
- Clean list design with subtle backgrounds
- Completed tasks: strikethrough text, muted color
- Delete button: Red background, white text
- Smooth transitions for add/remove
- Scrollable list if many tasks

**States:**
- **Incomplete**: Normal text, empty checkbox
- **Complete**: Strikethrough text, checked checkbox, muted appearance

**Interactions:**
- **Add Task**: Type in input + press Enter or click Add
- **Toggle Complete**: Click checkbox
- **Delete**: Click Delete button → immediate removal

### 4. Quick Links
**Elements:**
- Section title
- Input form always visible (Name + URL + Add Link button)
- Horizontal flex layout of link buttons
- Remove button per link (hover to show)

**Styling:**
- Purple button-style links
- Remove icon (ⓧ) appears on hover
- Inline form at top
- Wrapping flex layout

**Add Link Form:**
- Three inputs in a row: Link Name, URL, Add Link button
- Always visible (not hidden)
- Validates URL before adding

**Interactions:**
- **Add Link**: Enter name and URL → click Add Link
- **Click Link**: Open in new tab (`target="_blank"`)
- **Remove Link**: Hover → click ⓧ icon

## Color Scheme

### Purple Theme (Updated)
- **Primary**: `#6366F1` (Indigo/Purple - buttons, timer)
- **Primary Dark**: `#4F46E5` (Darker purple - hover states)
- **Primary Light**: `#818CF8` (Light purple - accents)
- **Background Gradient Start**: `#7C6FDC` (Purple)
- **Background Gradient End**: `#9D8FE8` (Lighter purple)
- **Card Background**: `#FFFFFF` (White)
- **Text Primary**: `#1F2937` (Dark gray)
- **Text Secondary**: `#6B7280` (Medium gray)
- **Danger**: `#EF4444` (Red - delete button)
- **Border**: `#E5E7EB` (Light gray)

**Visual**: Purple gradient background with white cards creates modern, professional look

## Typography

### Font Family
- **Primary**: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif` (system fonts)
- **Monospace** (for timer): `'Courier New', Courier, monospace`

### Font Sizes
- **Clock/Timer**: 48px - 72px
- **Headings**: 24px - 32px
- **Body**: 16px
- **Small**: 14px

### Font Weights
- **Bold**: 700 (headings, timer)
- **Medium**: 500 (buttons, labels)
- **Regular**: 400 (body text)

## Spacing & Layout

### Container
- Max width: 1200px
- Centered on page
- Padding: 20px

### Sections
- Margin between sections: 32px
- Padding within sections: 24px
- Border radius: 8px (for cards/containers)

### Grid/Flex
- Gap between items: 12px - 16px
- Responsive breakpoints:
  - Mobile: < 768px (single column)
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## Responsive Design

### Mobile (< 768px)
- Stack all sections vertically
- Full-width components
- Larger touch targets (min 44px)
- Hide non-essential elements if needed

### Tablet (768px - 1024px)
- 2-column layout where appropriate
- Optimize spacing

### Desktop (> 1024px)
- Full layout as designed
- Utilize horizontal space
- Potential sidebar layout for quick links

## Accessibility

### WCAG Compliance
- **Color Contrast**: Minimum 4.5:1 for text
- **Keyboard Navigation**: All interactive elements accessible via Tab
- **Focus Indicators**: Clear focus styles
- **ARIA Labels**: For icon-only buttons and semantic regions
- **Screen Reader**: Meaningful alt text and labels

### Interactive Elements
- Buttons: Clear labels, adequate size
- Inputs: Associated labels, placeholder text
- Checkboxes: Large enough to click/tap
- Links: Descriptive text (avoid "click here")

## Animations & Transitions

### Smooth Transitions
- Hover effects: 0.2s ease
- Task add/remove: 0.3s ease-in-out
- Button clicks: scale feedback

### Avoid
- Excessive animations that slow down UX
- Auto-playing animations that distract

## Data Visualization

### Timer Progress (Optional)
- Circular progress bar around timer
- Linear progress bar below timer
- Color change as time runs out

### Task Statistics (Future)
- Total tasks
- Completed today
- Completion rate

## Error States & Empty States

### Empty To-Do List
- Friendly message: "No tasks yet. Add one to get started!"
- Icon/illustration (optional)

### Empty Quick Links
- Message: "Add your favorite websites for quick access"

### Error States
- Local Storage full: Warning message
- Invalid URL: Validation feedback
- Network issues: N/A (no backend)

## Interaction Patterns

### Add Actions
1. Focus on input field
2. User types
3. Submit via Enter or button click
4. Immediate feedback (item appears)
5. Clear input field

### Edit Actions
1. Click edit button
2. Text becomes editable input
3. User modifies text
4. Submit changes (Enter or confirm button)
5. Return to display mode

### Delete Actions
1. Click delete button
2. Optional: Confirmation dialog
3. Remove item with animation
4. Update local storage

### Keyboard Shortcuts (Future)
- `Enter`: Add task / Submit form
- `Escape`: Cancel edit / Close modal
- `Space`: Start/Stop timer
- `Ctrl+K`: Focus quick add input
