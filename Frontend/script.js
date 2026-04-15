/**
 * Enterprise Task Management System - Vanilla JS Logic
 */

const API_BASE_URL = 'http://localhost:8000/api/v1';

// --- State Management Helpers ---
const setToken = (token) => localStorage.setItem('jwt_token', token);
const getToken = () => localStorage.getItem('jwt_token');
const removeToken = () => localStorage.removeItem('jwt_token');

// --- UI Helpers ---
const showMessage = (elementId, message, type = 'error') => {
    const msgBox = document.getElementById(elementId);
    if (msgBox) {
        msgBox.textContent = message;
        msgBox.className = type === 'error' ? 'msg-error' : 'msg-success';
        msgBox.style.display = 'block';
        setTimeout(() => { msgBox.style.display = 'none'; }, 5000);
    }

    // Also show as a toast for better visibility
    showToast(message, type);
};

const toggleLoader = (loaderId, show) => {
    const loader = document.getElementById(loaderId);
    if (loader) loader.style.display = show ? 'inline-block' : 'none';
};

// --- Page Initialization & Auth Guards ---
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const page = path.split('/').pop();
    const token = getToken();

    // Protection logic
    if (page === 'dashboard.html' && !token) {
        window.location.href = 'index.html';
        return;
    }

    if (page === 'index.html' && token) {
        window.location.href = 'dashboard.html';
        return;
    }

    if (page === 'dashboard.html') {
        initDashboard();
    } else {
        initAuth();
    }
});

// --- Authentication Logic ---
function initAuth() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');

    // Toggle Forms
    showRegister?.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        authTitle.textContent = 'Create Account';
        authSubtitle.textContent = 'Join TaskFlow Pro today';
    });

    showLogin?.addEventListener('click', (e) => {
        e.preventDefault();
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
        authTitle.textContent = 'Welcome Back';
        authSubtitle.textContent = 'Please enter your details to sign in';
    });

    // Handle Login
    loginForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        toggleLoader('login-loader', true);

        try {
            // Backend uses OAuth2PasswordRequestForm (form-data)
            const formData = new URLSearchParams();
            formData.append('username', email);
            formData.append('password', password);

            const response = await fetch(`${API_BASE_URL}/login/access-token`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData
            });

            const data = await response.json();

            if (response.ok) {
                // Backend returns 'access_token'
                setToken(data.access_token);
                window.location.href = 'dashboard.html';
            } else {
                showMessage('message-box', data.detail || 'Login failed. Please check credentials.');
            }
        } catch (error) {
            showMessage('message-box', 'Network error. Is the backend running?');
            console.error('Login Error:', error);
        } finally {
            toggleLoader('login-loader', false);
        }
    });

    // Handle Register
    registerForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        toggleLoader('register-loader', true);

        try {
            const response = await fetch(`${API_BASE_URL}/users/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    full_name: name,
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                showMessage('message-box', 'Registration successful! Please login.', 'success');
                registerForm.reset();
                setTimeout(() => showLogin.click(), 2000);
            } else {
                showMessage('message-box', data.detail || 'Registration failed.');
            }
        } catch (error) {
            showMessage('message-box', 'Network error. Is the backend running?');
        } finally {
            toggleLoader('register-loader', false);
        }
    });
}

// --- Dashboard Logic ---
async function initDashboard() {
    const taskList = document.getElementById('task-list');
    const addTaskForm = document.getElementById('add-task-form');
    const logoutBtn = document.getElementById('logout-btn');

    // Fetch user info
    fetchUserInfo();

    // Logout logic
    logoutBtn?.addEventListener('click', () => {
        removeToken();
        window.location.href = 'index.html';
    });

    // Handle Add Task
    addTaskForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const taskInput = document.getElementById('task-input');
        const title = taskInput.value;

        try {
            const response = await fetch(`${API_BASE_URL}/tasks/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${getToken()}`
                },
                body: JSON.stringify({ title })
            });

            if (response.ok) {
                taskInput.value = '';
                fetchTasks(); // Refresh list
            } else {
                showMessage('dashboard-message', 'Failed to add task.');
            }
        } catch (error) {
            showMessage('dashboard-message', 'Network error.');
        }
    });

    // Initial fetch
    fetchTasks();
}

async function fetchTasks() {
    const taskList = document.getElementById('task-list');
    const loader = document.getElementById('tasks-loader');

    loader.style.display = 'block';

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/`, {
            headers: {
                'Authorization': `Bearer ${getToken()}`
            }
        });

        const tasks = await response.json();

        if (response.ok) {
            window.currentTasks = tasks; // Cache for re-rendering
            renderTasks(tasks);
        } else {
            if (response.status === 401) {
                removeToken();
                window.location.href = 'index.html';
            }
            showMessage('dashboard-message', 'Failed to load tasks.');
        }
    } catch (error) {
        showMessage('dashboard-message', 'Error connecting to server.');
    } finally {
        loader.style.display = 'none';
    }
}

async function fetchUserInfo() {
    try {
        const response = await fetch(`${API_BASE_URL}/users/me`, {
            headers: {
                'Authorization': `Bearer ${getToken()}`
            }
        });

        if (response.ok) {
            const user = await response.json();
            const userDisplay = document.getElementById('user-display');
            const userAvatar = document.getElementById('user-avatar');

            if (userDisplay) {
                userDisplay.textContent = `Welcome, ${user.full_name || 'User'}`;
            }

            if (userAvatar && user.full_name) {
                userAvatar.textContent = user.full_name.charAt(0).toUpperCase();
            }

            // Save admin status for UI differentiation
            localStorage.setItem('is_admin', user.is_superuser);
            // If tasks are already loaded, re-render to show admin info
            if (window.currentTasks) renderTasks(window.currentTasks);
        }
    } catch (error) {
        console.error('Failed to fetch user info:', error);
    }
}

// --- UI Helpers ---
const showToast = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${type === 'success'
            ? '<polyline points="20 6 9 17 4 12"></polyline>'
            : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'}
        </svg>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto-remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 4000);

    toast.onclick = () => toast.remove();
};

const customModal = (title, message, options = {}) => {
    return new Promise((resolve) => {
        const overlay = document.getElementById('modal-overlay');
        const modalTitle = document.getElementById('modal-title');
        const modalMsg = document.getElementById('modal-message');
        const confirmBtn = document.getElementById('modal-confirm');
        const cancelBtn = document.getElementById('modal-cancel');
        const inputContainer = document.getElementById('modal-input-container');
        const modalInput = document.getElementById('modal-input');

        modalTitle.textContent = title;
        modalMsg.textContent = message;

        if (options.showInput) {
            inputContainer.style.display = 'block';
            modalInput.value = options.defaultValue || '';
        } else {
            inputContainer.style.display = 'none';
        }

        overlay.style.display = 'flex';

        const handleConfirm = () => {
            overlay.style.display = 'none';
            cleanup();
            resolve(options.showInput ? modalInput.value : true);
        };

        const handleCancel = () => {
            overlay.style.display = 'none';
            cleanup();
            resolve(null);
        };

        const cleanup = () => {
            confirmBtn.removeEventListener('click', handleConfirm);
            cancelBtn.removeEventListener('click', handleCancel);
        };

        confirmBtn.addEventListener('click', handleConfirm);
        cancelBtn.addEventListener('click', handleCancel);
    });
};

const formatDate = (dateString) => {
    if (!dateString) return 'Just now';

    let date;
    if (typeof dateString === 'string' && !dateString.includes('Z') && !dateString.includes('+')) {
        date = new Date(dateString + 'Z');
    } else {
        date = new Date(dateString);
    }

    if (isNaN(date.getTime())) return 'Just now';

    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
    });
};

function renderTasks(tasks) {
    const taskList = document.getElementById('task-list');
    const isAdmin = localStorage.getItem('is_admin') === 'true';

    if (!tasks || tasks.length === 0) {
        taskList.innerHTML = `
            <div style="text-align: center; padding: 4rem 2rem; background: white; border-radius: var(--radius-lg); border: 2px dashed var(--border-base);">
                <div style="font-size: 3rem; margin-bottom: 1rem;">📝</div>
                <h3 style="color: var(--text-main); margin-bottom: 0.5rem;">No tasks yet</h3>
                <p style="color: var(--text-muted);">Get started by creating your first task above.</p>
            </div>
        `;
        return;
    }

    taskList.innerHTML = tasks.map(task => {
        const ownerName = task.owner?.full_name || 'System';
        const ownerInitial = ownerName.charAt(0).toUpperCase();

        return `
            <div class="task-item fade-in">
                <div class="task-content">
                    <div class="task-info">
                        <span class="task-title">${task.title}</span>
                        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.25rem; align-items: center;">
                            <span style="font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; gap: 0.25rem;">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                ${formatDate(task.created_at)}
                            </span>
                            
                            <!-- Admin-only Creator Info -->
                            ${isAdmin ? `
                                <div class="creator-badge" title="${task.owner?.email || ''}">
                                    <div class="creator-avatar" style="background: ${ownerInitial === 'A' ? 'var(--primary-light)' : '#f3f4f6'}; color: ${ownerInitial === 'A' ? 'var(--primary)' : '#374151'};">
                                        ${ownerInitial}
                                    </div>
                                    <span style="color: var(--text-secondary); font-weight: 500;">${ownerName}</span>
                                </div>
                            ` : ''}
                            
                            <span style="font-size: 0.75rem; color: var(--primary); background: var(--primary-light); padding: 0.1rem 0.5rem; border-radius: 4px; font-weight: 600; text-transform: uppercase;">Active</span>
                        </div>
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn btn-outline btn-sm" onclick="editTask('${task.id}', '${task.title}')" title="Edit Task">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button class="btn btn-danger btn-sm" onclick="deleteTask('${task.id}')" title="Delete Task">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Global functions for inline event handlers
window.deleteTask = async (id) => {
    const confirmed = await customModal('Delete Task', 'Are you sure you want to permanently delete this task? This action cannot be undone.');
    if (!confirmed) return;

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${getToken()}`
            }
        });

        if (response.ok) {
            showToast('Task deleted successfully');
            fetchTasks();
        } else {
            showToast('Failed to delete task', 'error');
        }
    } catch (error) {
        showToast('Network error', 'error');
    }
};

window.editTask = async (id, currentTitle) => {
    const newTitle = await customModal('Edit Task', 'Update the title for this task:', {
        showInput: true,
        defaultValue: currentTitle
    });

    if (newTitle === null || newTitle === currentTitle) return;

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({ title: newTitle })
        });

        if (response.ok) {
            showToast('Task updated');
            fetchTasks();
        } else {
            showToast('Failed to update task', 'error');
        }
    } catch (error) {
        showToast('Network error', 'error');
    }
};
