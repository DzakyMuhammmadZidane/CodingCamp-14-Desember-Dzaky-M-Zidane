# Phase 2: Future Features Implementation Guide

Panduan implementasi untuk fitur-fitur tambahan yang sudah direncanakan.

## 🎯 Overview

Tiga fitur utama yang akan ditambahkan di Phase 2:
1. Custom Name in Greeting
2. Custom Pomodoro Duration
3. Prevent Duplicate Tasks

## 1️⃣ Feature: Custom Name in Greeting

### Description
Memungkinkan pengguna untuk mengatur nama mereka sendiri yang akan ditampilkan dalam sapaan.

**Before**: "Selamat Pagi"  
**After**: "Selamat Pagi, Dzaky"

### UI Changes Required

#### Add Settings Section (index.html)
```html
<!-- Add after greeting div in header -->
<div class="settings-section">
    <button class="btn-settings" id="settingsBtn" title="Settings">⚙️</button>
</div>

<!-- Add settings modal before closing body tag -->
<div class="modal hidden" id="settingsModal">
    <div class="modal-content">
        <div class="modal-header">
            <h3>Settings</h3>
            <button class="btn-close" id="closeSettingsBtn">✕</button>
        </div>
        <div class="modal-body">
            <div class="form-group">
                <label for="userNameInput">Your Name</label>
                <input 
                    type="text" 
                    id="userNameInput" 
                    class="form-input" 
                    placeholder="Enter your name"
                >
            </div>
            <button class="btn btn-primary" id="saveNameBtn">Save</button>
        </div>
    </div>
</div>
```

#### CSS Additions (styles.css)
```css
/* Settings Button */
.settings-section {
    position: absolute;
    top: 20px;
    right: 20px;
}

.btn-settings {
    background: rgba(255, 255, 255, 0.2);
    border: none;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    font-size: 20px;
    cursor: pointer;
    transition: background var(--transition-fast);
}

.btn-settings:hover {
    background: rgba(255, 255, 255, 0.3);
}

/* Modal */
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.modal.hidden {
    display: none;
}

.modal-content {
    background: white;
    border-radius: var(--border-radius);
    padding: var(--spacing-lg);
    max-width: 400px;
    width: 90%;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--spacing-lg);
}

.btn-close {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: var(--color-text-secondary);
}

.form-group {
    margin-bottom: var(--spacing-lg);
}

.form-group label {
    display: block;
    margin-bottom: var(--spacing-sm);
    font-weight: var(--font-weight-medium);
}
```

#### JavaScript Implementation (app.js)
```javascript
// Add to DOM References section
const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const userNameInput = document.getElementById('userNameInput');
const saveNameBtn = document.getElementById('saveNameBtn');

// Add to updateGreeting function
function updateGreeting(hour) {
    let greetingText = '';
    
    if (hour >= 0 && hour < 11) {
        greetingText = 'Selamat Pagi';
    } else if (hour >= 11 && hour < 15) {
        greetingText = 'Selamat Siang';
    } else if (hour >= 15 && hour < 18) {
        greetingText = 'Selamat Sore';
    } else {
        greetingText = 'Selamat Malam';
    }
    
    // Add custom name if exists
    const userName = getFromStorage(STORAGE_KEYS.USER_NAME, '');
    if (userName) {
        greetingText += `, ${userName}`;
    }
    
    greeting.textContent = greetingText;
}

// Add settings functions
function openSettings() {
    const userName = getFromStorage(STORAGE_KEYS.USER_NAME, '');
    userNameInput.value = userName;
    settingsModal.classList.remove('hidden');
    userNameInput.focus();
}

function closeSettings() {
    settingsModal.classList.add('hidden');
}

function saveUserName() {
    const name = userNameInput.value.trim();
    saveToStorage(STORAGE_KEYS.USER_NAME, name);
    updateGreeting(new Date().getHours());
    closeSettings();
}

// Add event listeners
settingsBtn.addEventListener('click', openSettings);
closeSettingsBtn.addEventListener('click', closeSettings);
saveNameBtn.addEventListener('click', saveUserName);

// Close modal on outside click
settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
        closeSettings();
    }
});
```

### Testing Checklist
- [ ] Settings button appears in header
- [ ] Modal opens when clicking settings
- [ ] Name input saves to Local Storage
- [ ] Greeting updates immediately after save
- [ ] Name persists after page reload
- [ ] Empty name works (back to default)
- [ ] Modal closes on outside click

---

## 2️⃣ Feature: Custom Pomodoro Duration

### Description
Memungkinkan pengguna mengubah durasi timer Pomodoro dari default 25 menit.

### UI Changes Required

#### Add to Settings Modal (index.html)
```html
<!-- Add in modal-body after userName group -->
<div class="form-group">
    <label for="pomodoroMinutesInput">Pomodoro Duration (minutes)</label>
    <input 
        type="number" 
        id="pomodoroMinutesInput" 
        class="form-input" 
        placeholder="25"
        min="1"
        max="60"
    >
    <small>Between 1-60 minutes</small>
</div>
```

#### JavaScript Implementation (app.js)
```javascript
// Add to DOM References
const pomodoroMinutesInput = document.getElementById('pomodoroMinutesInput');

// Modify timer initialization
function initTimer() {
    const savedMinutes = getFromStorage(STORAGE_KEYS.POMODORO_MINUTES, DEFAULT_POMODORO_MINUTES);
    timerState.totalSeconds = savedMinutes * 60;
    timerState.remainingSeconds = savedMinutes * 60;
    updateTimerDisplay();
}

// Modify resetTimer function
function resetTimer() {
    stopTimer();
    const savedMinutes = getFromStorage(STORAGE_KEYS.POMODORO_MINUTES, DEFAULT_POMODORO_MINUTES);
    timerState.remainingSeconds = savedMinutes * 60;
    timerState.totalSeconds = savedMinutes * 60;
    updateTimerDisplay();
    startBtn.textContent = 'Start';
}

// Update openSettings function
function openSettings() {
    const userName = getFromStorage(STORAGE_KEYS.USER_NAME, '');
    const pomodoroMinutes = getFromStorage(STORAGE_KEYS.POMODORO_MINUTES, DEFAULT_POMODORO_MINUTES);
    
    userNameInput.value = userName;
    pomodoroMinutesInput.value = pomodoroMinutes;
    
    settingsModal.classList.remove('hidden');
    userNameInput.focus();
}

// Update saveUserName to saveSetting s
function saveSettings() {
    // Save name
    const name = userNameInput.value.trim();
    saveToStorage(STORAGE_KEYS.USER_NAME, name);
    
    // Save and validate Pomodoro duration
    let minutes = parseInt(pomodoroMinutesInput.value, 10);
    
    if (isNaN(minutes) || minutes < 1) {
        minutes = 1;
    } else if (minutes > 60) {
        minutes = 60;
    }
    
    const oldMinutes = getFromStorage(STORAGE_KEYS.POMODORO_MINUTES, DEFAULT_POMODORO_MINUTES);
    
    if (minutes !== oldMinutes) {
        saveToStorage(STORAGE_KEYS.POMODORO_MINUTES, minutes);
        
        // Reset timer with new duration
        stopTimer();
        timerState.totalSeconds = minutes * 60;
        timerState.remainingSeconds = minutes * 60;
        updateTimerDisplay();
        startBtn.textContent = 'Start';
    }
    
    updateGreeting(new Date().getHours());
    closeSettings();
}

// Update event listener
saveNameBtn.textContent = 'Save Settings';
saveNameBtn.removeEventListener('click', saveUserName);
saveNameBtn.addEventListener('click', saveSettings);
```

### Testing Checklist
- [ ] Duration input appears in settings
- [ ] Input validates (1-60 range)
- [ ] Timer updates when duration changes
- [ ] Timer resets to new duration
- [ ] Duration persists after reload
- [ ] Invalid inputs are corrected automatically

---

## 3️⃣ Feature: Prevent Duplicate Tasks

### Description
Mencegah pengguna menambahkan tugas yang sama (case-insensitive comparison).

### No UI Changes Required
Fitur ini hanya memerlukan perubahan logika di JavaScript.

#### JavaScript Implementation (app.js)
```javascript
// Add helper function
/**
 * Check if task already exists (case-insensitive)
 * @param {string} taskText - Task text to check
 * @returns {boolean} True if duplicate exists
 */
function isDuplicateTask(taskText) {
    const normalizedText = taskText.trim().toLowerCase();
    return tasks.some(task => task.text.trim().toLowerCase() === normalizedText);
}

// Modify addTask function
function addTask() {
    const text = todoInput.value.trim();
    
    if (!text) {
        alert('Please enter a task!');
        return;
    }
    
    // Check for duplicate
    if (isDuplicateTask(text)) {
        alert('This task already exists! Please enter a different task.');
        todoInput.focus();
        todoInput.select();
        return;
    }
    
    const newTask = {
        id: generateId(),
        text: text,
        completed: false,
        timestamp: Date.now()
    };
    
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    
    // Clear input
    todoInput.value = '';
    todoInput.focus();
}

// Optional: Add visual feedback
function showDuplicateWarning() {
    todoInput.style.borderColor = 'var(--color-danger)';
    setTimeout(() => {
        todoInput.style.borderColor = '';
    }, 2000);
}

// Update addTask with visual feedback
function addTask() {
    const text = todoInput.value.trim();
    
    if (!text) {
        alert('Please enter a task!');
        return;
    }
    
    if (isDuplicateTask(text)) {
        showDuplicateWarning();
        alert('⚠️ This task already exists!\nPlease enter a different task.');
        todoInput.focus();
        todoInput.select();
        return;
    }
    
    // ... rest of the function
}
```

### Advanced: Show Warning Instead of Alert

#### CSS Addition
```css
.duplicate-warning {
    background-color: #fff3cd;
    border: 1px solid #ffc107;
    color: #856404;
    padding: var(--spacing-sm) var(--spacing-md);
    border-radius: var(--border-radius);
    margin-top: var(--spacing-sm);
    display: none;
    animation: fadeIn 0.3s ease;
}

.duplicate-warning.show {
    display: block;
}
```

#### HTML Addition
```html
<!-- Add after todo-input-container -->
<div class="duplicate-warning" id="duplicateWarning">
    ⚠️ This task already exists!
</div>
```

#### JavaScript Alternative
```javascript
// Add to DOM References
const duplicateWarning = document.getElementById('duplicateWarning');

// Replace showDuplicateWarning
function showDuplicateWarning() {
    duplicateWarning.classList.add('show');
    todoInput.style.borderColor = 'var(--color-warning)';
    
    setTimeout(() => {
        duplicateWarning.classList.remove('show');
        todoInput.style.borderColor = '';
    }, 3000);
}

// Update addTask
function addTask() {
    const text = todoInput.value.trim();
    
    if (!text) {
        alert('Please enter a task!');
        return;
    }
    
    if (isDuplicateTask(text)) {
        showDuplicateWarning();
        todoInput.focus();
        todoInput.select();
        return; // Don't add the task
    }
    
    // ... rest of the function
}
```

### Testing Checklist
- [ ] Cannot add exact duplicate
- [ ] Case-insensitive comparison works
- [ ] Warning shows clearly
- [ ] Input field highlighted
- [ ] Warning auto-dismisses
- [ ] Can still add after correction

---

## 🚀 Implementation Order

**Recommended sequence**:

1. **Start with #3 (Prevent Duplicate Tasks)**
   - Simplest to implement
   - No UI changes needed
   - Good warm-up

2. **Then #1 (Custom Name)**
   - Requires UI changes but straightforward
   - Independent feature

3. **Finally #2 (Custom Pomodoro Duration)**
   - Most complex
   - Requires coordination with existing timer
   - Benefits from understanding gained in #1

## 📝 Implementation Steps

### For Each Feature:

1. **Plan**
   - Review requirements
   - Identify files to modify
   - List dependencies

2. **Implement**
   - Start with HTML changes
   - Add CSS styling
   - Implement JavaScript logic
   - Test incrementally

3. **Test**
   - Follow testing checklist
   - Test edge cases
   - Test on different browsers
   - Test on mobile

4. **Document**
   - Update README.md
   - Update CHANGELOG (if created)
   - Comment code
   - Update user guide

5. **Deploy**
   - Commit changes
   - Push to GitHub
   - Verify on GitHub Pages

## 🧪 Testing Strategy

### Manual Testing
- Test each feature individually
- Test features together (integration)
- Test on different browsers
- Test responsive design
- Test data persistence

### Edge Cases to Test

**Custom Name**:
- Empty name
- Very long name
- Special characters
- Numbers only
- Spaces only

**Custom Duration**:
- Below minimum (< 1)
- Above maximum (> 60)
- Decimal numbers
- Negative numbers
- Non-numeric input
- Empty input

**Duplicate Tasks**:
- Exact match
- Different case (TASK vs task)
- Extra spaces
- Completed task vs new task
- Edited task becoming duplicate

## 📋 Commit Messages

Good commit message format:

```
Feature: Add custom name in greeting

- Add settings modal with name input
- Save name to Local Storage
- Update greeting to include name
- Add settings button in header
- Tests passed on Chrome, Firefox, Edge
```

## 🎯 Success Criteria

Each feature is complete when:
- [ ] All requirements met
- [ ] UI is intuitive and consistent
- [ ] Code is clean and commented
- [ ] Data persists correctly
- [ ] No console errors
- [ ] Responsive on all devices
- [ ] Tested on target browsers
- [ ] Documentation updated
- [ ] Deployed successfully

## 📚 Resources

- **Local Storage API**: [MDN Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **Form Validation**: [MDN Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- **Modal Design**: Material Design Guidelines
- **UX Best Practices**: Nielsen Norman Group

---

**Ready to start?** Pick feature #3 and begin implementation! 🚀
