# Requirements Specification

## Technical Constraints

### TC-1: Technology Stack
- **HTML** untuk struktur halaman
- **CSS** untuk tampilan dan desain
- **Vanilla JavaScript** (no frameworks seperti React, Vue, dll)
- **No backend server** required

### TC-2: Data Storage
- Gunakan **Local Storage API** pada browser
- Seluruh data disimpan di **client-side only**
- Data harus persist setelah page reload

### TC-3: Browser Compatibility
- Harus berjalan pada browser modern:
  - Google Chrome
  - Mozilla Firefox
  - Microsoft Edge
  - Safari
- Dapat digunakan sebagai **standalone web app** atau **browser extension**

## Non-Functional Requirements

### NFR-1: Simplicity
- Antarmuka **bersih dan minimalis**
- **Mudah dipahami** dan digunakan
- **No complex configuration** required
- **No test setup** required

### NFR-2: Performance
- **Fast loading time**
- **Responsive interactions** (no lag saat update data)
- Smooth UI updates

### NFR-3: Visual Design
- **Estetis dan user-friendly**
- **Clear visual hierarchy**
- **Easy-to-read typography**
- Professional appearance

## Functional Requirements

### FR-1: Clock & Greeting
#### FR-1.1: Display Current Time and Date
- **Given** user opens the dashboard
- **When** the page loads
- **Then** current time should be displayed in HH:MM:SS format
- **And** current date should be displayed
- **And** time should update every second

#### FR-1.2: Dynamic Greeting
- **Given** user is viewing the dashboard
- **When** the current time changes
- **Then** greeting should update based on time:
  - **00:00 - 10:59**: "Selamat Pagi" (Good Morning)
  - **11:00 - 14:59**: "Selamat Siang" (Good Afternoon)
  - **15:00 - 17:59**: "Selamat Sore" (Good Evening)
  - **18:00 - 23:59**: "Selamat Malam" (Good Night)

### FR-2: Pomodoro Timer
#### FR-2.1: Timer Display
- **Given** user opens the dashboard
- **When** page loads
- **Then** timer should display **25:00** (25 minutes)

#### FR-2.2: Start Timer
- **Given** timer is stopped or reset
- **When** user clicks "Start" button
- **Then** timer should count down from current time
- **And** display should update every second
- **And** button text should change to indicate running state

#### FR-2.3: Stop Timer
- **Given** timer is running
- **When** user clicks "Stop" button
- **Then** timer should pause at current time
- **And** countdown should stop
- **And** button should allow resuming

#### FR-2.4: Reset Timer
- **Given** timer is running or paused
- **When** user clicks "Reset" button
- **Then** timer should return to **25:00**
- **And** timer should be in stopped state

### FR-3: To-Do List
#### FR-3.1: Add Task
- **Given** user wants to add a task
- **When** user types task text and submits (Enter or Add button)
- **Then** task should be added to the list
- **And** task should be saved to Local Storage
- **And** input field should be cleared
- **And** task should appear in the UI immediately

#### FR-3.2: Edit Task
- **Given** user wants to modify a task
- **When** user clicks edit button on a task
- **Then** task text should become editable
- **When** user updates the text and confirms
- **Then** task should be updated in Local Storage
- **And** updated task should display in UI

#### FR-3.3: Mark Task as Complete
- **Given** user has an incomplete task
- **When** user clicks checkbox or complete button
- **Then** task should be marked as completed
- **And** task should have visual indication (strikethrough, different style)
- **And** status should be saved to Local Storage

#### FR-3.4: Delete Task
- **Given** user wants to remove a task
- **When** user clicks delete button
- **Then** task should be removed from the list
- **And** task should be removed from Local Storage
- **And** UI should update immediately

#### FR-3.5: Persist Tasks
- **Given** user has tasks in the list
- **When** user refreshes or reopens the page
- **Then** all tasks should be loaded from Local Storage
- **And** tasks should maintain their completion status

### FR-4: Quick Links
#### FR-4.1: Display Quick Links
- **Given** user has saved links
- **When** dashboard loads
- **Then** all saved links should display as buttons

#### FR-4.2: Add Quick Link
- **Given** user wants to add a quick link
- **When** user provides link name and URL
- **Then** link should be added to the list
- **And** link should be saved to Local Storage
- **And** new button should appear in UI

#### FR-4.3: Open Link
- **Given** user clicks a quick link button
- **When** button is clicked
- **Then** website should open in new tab

#### FR-4.4: Remove Link
- **Given** user wants to remove a link
- **When** user clicks remove/delete on a link
- **Then** link should be removed from list
- **And** link should be removed from Local Storage
- **And** button should disappear from UI

## Code Organization Requirements

### COR-1: Single CSS File
- Only **1 CSS file** allowed in `css/` folder
- File name: `styles.css`
- Must contain all styling for the application

### COR-2: Single JavaScript File
- Only **1 JavaScript file** allowed in `js/` folder
- File name: `app.js`
- Must contain all application logic

### COR-3: Code Quality
- Code must be **clean and readable**
- Use meaningful variable and function names
- Add comments for complex logic
- Organize code into logical sections

## Deployment Requirements

### DR-1: Git Version Control
- Use **GitHub Desktop** for version control
- Repository location: `C:\Users\dzakyzidane\OneDrive\Documents\GitHub\CodingCamp-14 Desember-Dzaky`

### DR-2: GitHub Repository
- Push code to GitHub
- Maintain clean commit history

### DR-3: GitHub Pages
- Publish site using **GitHub Pages**
- Site should be accessible via GitHub Pages URL

## Future Features (Phase 2)

### FF-1: Custom Name in Greeting
- Allow user to set custom name
- Display name in greeting (e.g., "Selamat Pagi, Dzaky")
- Save name preference in Local Storage

### FF-2: Custom Pomodoro Duration
- Allow user to change timer duration
- Save preference in Local Storage
- Validate input (reasonable time ranges)

### FF-3: Prevent Duplicate Tasks
- Check if task already exists before adding
- Show warning/error if duplicate detected
- Case-insensitive comparison
