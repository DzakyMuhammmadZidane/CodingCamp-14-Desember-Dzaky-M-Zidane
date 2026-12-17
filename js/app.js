// ===================================
// LOCAL STORAGE UTILITIES
// ===================================

const STORAGE_KEYS = {
    TASKS: 'todoTasks',
    LINKS: 'quickLinks',
    USER_NAME: 'userName',
    POMODORO_MINUTES: 'pomodoroMinutes'
};

/**
 * Get data from Local Storage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {any} Parsed data or default value
 */
function getFromStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error(`Error reading from localStorage (${key}):`, error);
        return defaultValue;
    }
}

/**
 * Save data to Local Storage
 * @param {string} key - Storage key
 * @param {any} value - Value to store
 */
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error saving to localStorage (${key}):`, error);
        // Handle storage quota exceeded
        if (error.name === 'QuotaExceededError') {
            alert('Storage limit reached. Please delete some items.');
        }
    }
}

/**
 * Remove data from Local Storage
 * @param {string} key - Storage key
 */
function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error(`Error removing from localStorage (${key}):`, error);
    }
}

// ===================================
// DOM ELEMENT REFERENCES
// ===================================

// Clock & Greeting
const timeDisplay = document.getElementById('timeDisplay');
const dateDisplay = document.getElementById('dateDisplay');
const greeting = document.getElementById('greeting');

// Pomodoro Timer
const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

// To-Do List
const todoInput = document.getElementById('todoInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');

// Quick Links
const linksContainer = document.getElementById('linksContainer');
const linkNameInput = document.getElementById('linkNameInput');
const linkUrlInput = document.getElementById('linkUrlInput');
const saveLinkBtn = document.getElementById('saveLinkBtn');

// ===================================
// CLOCK & GREETING
// ===================================

/**
 * Update clock display with current time
 */
function updateClock() {
    const now = new Date();
    
    // Format time (HH:MM:SS)
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
    
    // Format date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('id-ID', options);
    dateDisplay.textContent = dateString;
    
    // Update greeting
    updateGreeting(now.getHours());
}

/**
 * Update greeting based on current hour
 * @param {number} hour - Current hour (0-23)
 */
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
    
    greeting.textContent = greetingText;
}

// Update clock every second
setInterval(updateClock, 1000);

// ===================================
// POMODORO TIMER
// ===================================

const DEFAULT_POMODORO_MINUTES = 25;

let timerState = {
    totalSeconds: DEFAULT_POMODORO_MINUTES * 60,
    remainingSeconds: DEFAULT_POMODORO_MINUTES * 60,
    isRunning: false,
    intervalId: null
};

/**
 * Format seconds to MM:SS
 * @param {number} totalSeconds - Total seconds
 * @returns {string} Formatted time
 */
function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Update timer display
 */
function updateTimerDisplay() {
    timerDisplay.textContent = formatTime(timerState.remainingSeconds);
}

/**
 * Start or resume timer
 */
function startTimer() {
    if (timerState.isRunning) return;
    
    timerState.isRunning = true;
    startBtn.textContent = 'Resume';
    
    timerState.intervalId = setInterval(() => {
        if (timerState.remainingSeconds > 0) {
            timerState.remainingSeconds--;
            updateTimerDisplay();
        } else {
            // Timer completed
            stopTimer();
            alert('Pomodoro completed! Great job! 🎉');
            resetTimer();
        }
    }, 1000);
}

/**
 * Stop/pause timer
 */
function stopTimer() {
    if (!timerState.isRunning) return;
    
    timerState.isRunning = false;
    clearInterval(timerState.intervalId);
    timerState.intervalId = null;
    startBtn.textContent = 'Resume';
}

/**
 * Reset timer to initial state
 */
function resetTimer() {
    stopTimer();
    timerState.remainingSeconds = timerState.totalSeconds;
    updateTimerDisplay();
    startBtn.textContent = 'Start';
}

// Timer button event listeners
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// ===================================
// TO-DO LIST
// ===================================

let tasks = [];

/**
 * Generate unique ID for tasks
 * @returns {string} Unique ID
 */
function generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

/**
 * Load tasks from Local Storage
 */
function loadTasks() {
    tasks = getFromStorage(STORAGE_KEYS.TASKS, []);
    renderTasks();
}

/**
 * Save tasks to Local Storage
 */
function saveTasks() {
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
}

/**
 * Render tasks to DOM
 */
function renderTasks() {
    todoList.innerHTML = '';
    
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        todoList.appendChild(taskElement);
    });
}

/**
 * Create task DOM element
 * @param {Object} task - Task object
 * @returns {HTMLElement} Task element
 */
function createTaskElement(task) {
    const taskItem = document.createElement('div');
    taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
    taskItem.dataset.id = task.id;
    
    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => toggleTaskComplete(task.id));
    
    // Task text
    const taskText = document.createElement('span');
    taskText.className = 'task-text';
    taskText.textContent = task.text;
    
    // Actions container
    const actions = document.createElement('div');
    actions.className = 'task-actions';
    
    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));
    
    actions.appendChild(deleteBtn);
    
    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskText);
    taskItem.appendChild(actions);
    
    return taskItem;
}

/**
 * Add new task
 */
function addTask() {
    const text = todoInput.value.trim();
    
    if (!text) {
        alert('Please enter a task!');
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

/**
 * Toggle task completion status
 * @param {string} taskId - Task ID
 */
function toggleTaskComplete(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

/**
 * Delete task
 * @param {string} taskId - Task ID
 */
function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasks();
    renderTasks();
}

// To-Do List event listeners
addTaskBtn.addEventListener('click', addTask);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// ===================================
// QUICK LINKS
// ===================================

let links = [];

/**
 * Load links from Local Storage
 */
function loadLinks() {
    links = getFromStorage(STORAGE_KEYS.LINKS, []);
    renderLinks();
}

/**
 * Save links to Local Storage
 */
function saveLinks() {
    saveToStorage(STORAGE_KEYS.LINKS, links);
}

/**
 * Render links to DOM
 */
function renderLinks() {
    linksContainer.innerHTML = '';
    
    links.forEach(link => {
        const linkElement = createLinkElement(link);
        linksContainer.appendChild(linkElement);
    });
}

/**
 * Create link DOM element
 * @param {Object} link - Link object
 * @returns {HTMLElement} Link element
 */
function createLinkElement(link) {
    const linkItem = document.createElement('div');
    linkItem.className = 'link-item';
    linkItem.dataset.id = link.id;
    
    // Link button
    const linkBtn = document.createElement('a');
    linkBtn.href = link.url;
    linkBtn.target = '_blank';
    linkBtn.rel = 'noopener noreferrer';
    linkBtn.className = 'link-btn';
    linkBtn.textContent = link.name;
    
    // Remove button
    const removeBtn = document.createElement('button');
    removeBtn.className = 'link-remove-btn';
    removeBtn.innerHTML = '✕';
    removeBtn.title = 'Remove link';
    removeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        deleteLink(link.id);
    });
    
    linkItem.appendChild(linkBtn);
    linkItem.appendChild(removeBtn);
    
    return linkItem;
}

/**
 * Validate URL format
 * @param {string} url - URL string
 * @returns {boolean} Is valid
 */
function isValidUrl(url) {
    try {
        const urlObj = new URL(url);
        return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
    } catch (error) {
        return false;
    }
}

/**
 * Add new link
 */
function addLink() {
    const name = linkNameInput.value.trim();
    const url = linkUrlInput.value.trim();
    
    if (!name || !url) {
        alert('Please enter both name and URL!');
        return;
    }
    
    if (!isValidUrl(url)) {
        alert('Please enter a valid URL (starting with http:// or https://)');
        return;
    }
    
    const newLink = {
        id: generateId(),
        name: name,
        url: url
    };
    
    links.push(newLink);
    saveLinks();
    renderLinks();
    
    // Clear inputs
    linkNameInput.value = '';
    linkUrlInput.value = '';
    linkNameInput.focus();
}

/**
 * Delete link
 * @param {string} linkId - Link ID
 */
function deleteLink(linkId) {
    links = links.filter(l => l.id !== linkId);
    saveLinks();
    renderLinks();
}

// Quick Links event listeners
saveLinkBtn.addEventListener('click', addLink);

linkUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addLink();
});

linkNameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') linkUrlInput.focus();
});

// ===================================
// INITIALIZATION
// ===================================

/**
 * Initialize application
 */
function initApp() {
    console.log('Initializing Life Dashboard...');
    
    // Initialize clock
    updateClock();
    
    // Initialize timer display
    updateTimerDisplay();
    
    // Load data from Local Storage
    loadTasks();
    loadLinks();
    
    console.log('Life Dashboard ready! ✨');
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
