/* ============================================
   PROJECTFLOW AI - COMPLETE JAVASCRIPT
   UPDATED: Password accepts any format
   FLOW: Register → Login Page → Login → Dashboard
   ============================================ */

// ============================================
// DATA STORAGE
// ============================================
const STORAGE_KEY = 'projectflow_data';

function loadData() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    return {
        users: [
            {
                id: '1',
                fullName: 'Alex Morgan',
                email: 'alex@demo.com',
                password: 'demo123',
                avatar: 'AM',
                role: 'Project Manager'
            }
        ],
        currentUser: null,
        projects: [],
        tasks: [],
        notifications: [],
        activities: []
    };
}

function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let appData = loadData();

// ============================================
// UTILITY FUNCTIONS
// ============================================
function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
        setTimeout(() => {
            errorEl.style.display = 'none';
        }, 5000);
    }
}

function showToast(message, type) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 14px 24px;
        border-radius: 10px;
        color: white;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        background: ${type === 'error' ? '#EF4444' : '#10B981'};
        box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        font-family: 'Inter', -apple-system, sans-serif;
        font-size: 14px;
        font-weight: 500;
        max-width: 400px;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function timeAgo(dateString) {
    if (!dateString) return '';
    const now = new Date();
    const date = new Date(dateString);
    const seconds = Math.floor((now - date) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
    if (seconds < 604800) return Math.floor(seconds / 86400) + 'd ago';
    return formatDate(dateString);
}

// ============================================
// CURSOR FOLLOWER
// ============================================
function initCursorFollower() {
    const cursor = document.getElementById('cursorFollower');
    if (!cursor) return;

    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;
        
        cursorX += dx * 0.1;
        cursorY += dy * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ============================================
// PARTICLES BACKGROUND
// ============================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        container.appendChild(particle);
    }
}

// ============================================
// PASSWORD TOGGLE
// ============================================
function initPasswordToggle() {
    const toggleBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('loginPassword');
    
    if (!toggleBtn || !passwordInput) return;
    
    toggleBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        const eyeIcon = toggleBtn.querySelector('svg');
        if (type === 'text') {
            eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
        } else {
            eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
        }
    });
}

// ============================================
// PASSWORD STRENGTH METER (Visual only, no restrictions)
// ============================================
function initPasswordStrength() {
    const passwordInput = document.getElementById('registerPassword');
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthText = document.getElementById('strengthText');
    
    if (!passwordInput || !strengthBars.length) return;
    
    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        let strength = 0;
        
        if (password.length >= 1) strength++;
        if (password.length >= 4) strength++;
        if (password.length >= 6) strength++;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength = 4;
        
        strengthBars.forEach((bar, index) => {
            bar.className = 'strength-bar';
            if (index < strength) {
                if (strength <= 2) {
                    bar.classList.add('active', 'weak');
                } else if (strength <= 3) {
                    bar.classList.add('active', 'medium');
                } else {
                    bar.classList.add('active', 'strong');
                }
            }
        });
        
        if (strengthText) {
            if (password.length === 0) {
                strengthText.textContent = '';
            } else if (password.length < 4) {
                strengthText.textContent = 'Too short';
                strengthText.style.color = '#EF4444';
            } else if (password.length < 6) {
                strengthText.textContent = 'Could be stronger';
                strengthText.style.color = '#F59E0B';
            } else if (password.length < 8) {
                strengthText.textContent = 'Good';
                strengthText.style.color = '#3B82F6';
            } else {
                strengthText.textContent = 'Strong password!';
                strengthText.style.color = '#10B981';
            }
        }
    });
    
    const confirmInput = document.getElementById('registerConfirmPassword');
    const confirmMessage = document.getElementById('confirmMessage');
    
    if (confirmInput && confirmMessage) {
        confirmInput.addEventListener('input', () => {
            if (confirmInput.value === '') {
                confirmMessage.textContent = '';
            } else if (confirmInput.value === passwordInput.value) {
                confirmMessage.textContent = '✓ Passwords match';
                confirmMessage.style.color = '#10B981';
            } else {
                confirmMessage.textContent = '✗ Passwords do not match';
                confirmMessage.style.color = '#EF4444';
            }
        });
    }
}

// ============================================
// LOGIN FORM
// ============================================
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe')?.checked;

        if (!email || !password) {
            showError('loginError', 'Please fill in all fields');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {

                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));

                if (rememberMe) {
                    localStorage.setItem('rememberedEmail', email);
                }

                showToast('Login successful!', 'success');

                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);

            } else {
                showError('loginError', data.error || 'Invalid credentials');
            }

        } catch (error) {
            console.error(error);
            showError('loginError', 'Server error');
        }
    });
}

// ============================================
// REGISTER FORM - ACCEPTS ANY PASSWORD FORMAT
// ============================================
function initRegisterForm() {
    const registerForm = document.getElementById("registerForm");

    if (!registerForm) return;

    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const fullName = document.getElementById("registerName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("registerConfirmPassword").value;
        const agreeTerms = document.getElementById("agreeTerms")?.checked;

        if (!fullName || !email || !password || !confirmPassword) {
            showError("registerError", "Please fill in all fields");
            return;
        }

        if (password !== confirmPassword) {
            showError("registerError", "Passwords do not match");
            return;
        }

        if (!agreeTerms) {
            showError("registerError", "Please agree to the Terms of Service");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullName,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("token", data.token);

                showToast("Account created successfully!", "success");

                setTimeout(() => {
                    window.location.href = "index.html";
                }, 1000);

            } else {
                showError("registerError", data.error || "Registration failed");
            }

        } catch (error) {
            console.error(error);
            showError("registerError", "Server error");
        }
    });
}
// ============================================
// DASHBOARD INITIALIZATION
// ============================================
function initDashboard() {
    console.log('🔍 Checking authentication...');
    
   const currentUser = JSON.parse(localStorage.getItem('user'));

if (!currentUser) {
    console.log('❌ No user found. Redirecting...');
    window.location.href = 'index.html';
    return;
}

appData.currentUser = currentUser;
    
    console.log('✅ User authenticated:', appData.currentUser.fullName);
    
    const sidebarAvatar = document.getElementById('sidebarAvatar');
    const sidebarUserName = document.getElementById('sidebarUserName');
    const sidebarUserRole = document.getElementById('sidebarUserRole');
    const topbarAvatar = document.getElementById('topbarAvatar');
    
    if (sidebarAvatar) sidebarAvatar.textContent = appData.currentUser.avatar;
    if (sidebarUserName) sidebarUserName.textContent = appData.currentUser.fullName;
    if (sidebarUserRole) sidebarUserRole.textContent = appData.currentUser.role || 'Member';
    if (topbarAvatar) topbarAvatar.textContent = appData.currentUser.avatar;
    
    updateStats();
    loadProjects();
    loadTasks();
    loadNotifications();
    loadActivities();
    loadSuggestions();
    updateTaskDonut();
    updateProjectSelect();
    setupDashboardEvents();
    
    console.log('✅ Dashboard initialized successfully');
}

function setupDashboardEvents() {
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        filterContent(e.target.value.toLowerCase());
    });
    
    document.getElementById('refreshButton')?.addEventListener('click', () => {
        appData = loadData();
        initDashboard();
        showToast('Dashboard refreshed', 'success');
    });
    
    document.getElementById('themeButton')?.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        showToast('Theme toggled', 'success');
    });
    
    document.getElementById('logoutButton')?.addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
           localStorage.removeItem('token');
localStorage.removeItem('user');
window.location.href = 'index.html';
        }
    });
    
    document.getElementById('openProjectForm')?.addEventListener('click', () => {
        document.getElementById('projectDialog').showModal();
    });
    
    document.getElementById('closeProjectForm')?.addEventListener('click', () => {
        document.getElementById('projectDialog').close();
    });
    
    document.getElementById('projectForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        createProject();
    });
    
    document.getElementById('taskForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        createTask();
    });
    
    document.getElementById('markReadButton')?.addEventListener('click', () => {
        if (appData.notifications) {
            appData.notifications.forEach(n => n.read = true);
            saveData(appData);
            loadNotifications();
            updateStats();
            showToast('All notifications marked as read', 'success');
        }
    });
    
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            document.querySelectorAll('.nav-list a').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Setup notification button
    const notifBtn = document.querySelector('.notification-btn');
    if (notifBtn) {
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleNotificationPanel();
        });
    }

    // Setup profile dropdown items
    setTimeout(() => {
        const dropdownItems = document.querySelectorAll('.profile-dropdown-item');
        dropdownItems.forEach(item => {
            if (item.textContent.includes('Settings') || item.textContent.includes('⚙️')) {
                item.onclick = openSettingsModal;
            }
            if (item.textContent.includes('Profile') || item.textContent.includes('👤')) {
                item.onclick = function() {
                    const dd = document.getElementById('profileDropdown');
                    if (dd) dd.classList.remove('active');
                    showToast('Profile page coming soon!');
                };
            }
        });
    }, 500);
}

// ============================================
// NOTIFICATION PANEL
// ============================================
let notifPanelOpen = false;

function toggleNotificationPanel() {
    const existing = document.getElementById('notifPanel');
    if (existing) {
        existing.remove();
        notifPanelOpen = false;
        return;
    }
    
    notifPanelOpen = true;
    
    const panel = document.createElement('div');
    panel.id = 'notifPanel';
    panel.style.cssText = `
        position: fixed; top: 72px; right: 24px; width: 380px; max-height: 500px;
        z-index: 300; overflow-y: auto; padding: 20px; animation: fadeInUp 0.2s ease;
        box-shadow: var(--shadow-lg); background: var(--bg-card); backdrop-filter: blur(20px);
        border: 1px solid var(--border); border-radius: var(--radius-xl);
    `;
    
    panel.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;border-bottom:1px solid var(--border);padding-bottom:12px;">
            <h3 style="font-size:16px;color:var(--text-primary);">🔔 Notifications</h3>
            <div style="display:flex;gap:8px;">
                <button onclick="markAllNotificationsRead()" style="background:none;border:none;color:var(--primary-light);cursor:pointer;font-size:12px;">Mark All Read</button>
                <button onclick="document.getElementById('notifPanel').remove();notifPanelOpen=false;" style="width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,0.1);border:none;color:var(--text-secondary);cursor:pointer;">✕</button>
            </div>
        </div>
        <div id="notifPanelList"></div>
    `;
    
    document.body.appendChild(panel);
    renderNotificationPanelList();
    
    setTimeout(() => {
        document.addEventListener('click', closeNotifPanel);
    }, 100);
}

function closeNotifPanel(e) {
    const panel = document.getElementById('notifPanel');
    const btn = document.querySelector('.notification-btn');
    if (panel && !panel.contains(e.target) && !(btn && btn.contains(e.target))) {
        panel.remove();
        notifPanelOpen = false;
        document.removeEventListener('click', closeNotifPanel);
    }
}

function renderNotificationPanelList() {
    const el = document.getElementById('notifPanelList');
    if (!el) return;
    
    const allNotifications = [
        { type: 'warning', text: 'Mobile App Development is at risk - deadline approaching', time: '5 min ago', read: false },
        { type: 'success', text: 'Security Audit completed successfully', time: '30 min ago', read: false },
        { type: 'info', text: 'New team member joined the workspace', time: '1 hour ago', read: false },
        { type: 'alert', text: 'Performance Optimization has 5 overdue tasks', time: '2 hours ago', read: true },
        { type: 'success', text: 'Weekly report generated successfully', time: '3 hours ago', read: true },
        { type: 'info', text: 'System update scheduled for tonight', time: '5 hours ago', read: true },
        { type: 'alert', text: 'Database backup completed', time: '1 day ago', read: true },
    ];
    
    el.innerHTML = allNotifications.map(n => `
        <div style="display:flex;gap:10px;padding:12px;background:rgba(15,15,25,0.5);border-radius:8px;margin-bottom:8px;border-left:3px solid ${n.type==='warning'||n.type==='alert'?'var(--danger)':n.type==='success'?'var(--success)':'var(--primary)'};${!n.read?'background:rgba(99,102,241,0.1);':''}">
            <div style="flex:1;">
                <p style="font-size:13px;color:var(--text-primary);">${n.text}</p>
                <small style="color:var(--text-muted);">${n.time} ${!n.read?'· <span style="color:var(--primary);">New</span>':''}</small>
            </div>
            ${!n.read ? '<div style="width:8px;height:8px;border-radius:50%;background:var(--primary);margin-top:6px;flex-shrink:0;"></div>' : ''}
        </div>
    `).join('');
    
    const dot = document.querySelector('.notification-dot');
    const unread = allNotifications.filter(n => !n.read).length;
    if (dot) dot.style.display = unread > 0 ? 'block' : 'none';
}

function markAllNotificationsRead() {
    const dots = document.querySelectorAll('#notifPanelList div[style*="New"]');
    dots.forEach(d => d.remove());
    const items = document.querySelectorAll('#notifPanelList div[style*="rgba(99,102,241,0.1)"]');
    items.forEach(item => item.style.background = 'rgba(15,15,25,0.5)');
    const dot = document.querySelector('.notification-dot');
    if (dot) dot.style.display = 'none';
    showToast('All notifications marked as read');
}

// ============================================
// SETTINGS MODAL
// ============================================
function openSettingsModal() {
    const dd = document.getElementById('profileDropdown');
    if (dd) dd.classList.remove('active');
    
    const existing = document.getElementById('settingsModal');
    if (existing) existing.remove();
    
    const modal = document.createElement('div');
    modal.id = 'settingsModal';
    modal.style.cssText = `
        display:flex; position:fixed; top:0; left:0; right:0; bottom:0;
        background:rgba(0,0,0,0.7); backdrop-filter:blur(4px);
        z-index:1000; align-items:center; justify-content:center;
    `;
    
    const userName = document.getElementById('sidebarUserName')?.textContent || 'Alex Morgan';
    const userEmail = document.getElementById('dropdownEmail')?.textContent || 'alex@demo.com';
    
    modal.innerHTML = `
        <div style="width:90%;max-width:600px;padding:32px;max-height:90vh;overflow-y:auto;background:var(--bg-card);backdrop-filter:blur(20px);border:1px solid var(--border);border-radius:var(--radius-xl);box-shadow:var(--shadow-lg);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;">
                <h2 style="font-size:20px;font-weight:700;color:var(--text-primary);">⚙️ Settings</h2>
                <button onclick="closeSettingsModal()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.1);border:none;color:var(--text-secondary);cursor:pointer;font-size:16px;">✕</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:20px;">
                <div style="border-bottom:1px solid var(--border);padding-bottom:16px;">
                    <h3 style="font-size:15px;margin-bottom:12px;color:var(--text-primary);">👤 Profile Settings</h3>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="display:block;font-size:13px;font-weight:500;margin-bottom:6px;color:var(--text-secondary);">Full Name</label>
                        <input type="text" id="settingsName" value="${userName}" style="width:100%;padding:10px 14px;background:rgba(15,15,25,0.8);border:1px solid var(--border);border-radius:var(--radius-md);color:var(--text-primary);font-size:14px;font-family:'Inter',sans-serif;outline:none;">
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="display:block;font-size:13px;font-weight:500;margin-bottom:6px;color:var(--text-secondary);">Email</label>
                        <input type="email" id="settingsEmail" value="${userEmail}" disabled style="width:100%;padding:10px 14px;background:rgba(15,15,25,0.4);border:1px solid var(--border);border-radius:var(--radius-md);color:var(--text-muted);font-size:14px;font-family:'Inter',sans-serif;outline:none;opacity:0.6;">
                    </div>
                </div>
                
                <div style="border-bottom:1px solid var(--border);padding-bottom:16px;">
                    <h3 style="font-size:15px;margin-bottom:12px;color:var(--text-primary);">🎨 Appearance</h3>
                    <div style="display:flex;align-items:center;justify-content:space-between;">
                        <span style="font-size:14px;color:var(--text-primary);">Toggle Dark/Light Mode</span>
                        <button onclick="toggleTheme();closeSettingsModal();" style="padding:8px 16px;border-radius:var(--radius-md);background:rgba(255,255,255,0.08);border:1px solid var(--border);color:var(--text-primary);cursor:pointer;font-size:13px;font-weight:500;">Toggle Theme</button>
                    </div>
                </div>
                
                <div style="border-bottom:1px solid var(--border);padding-bottom:16px;">
                    <h3 style="font-size:15px;margin-bottom:12px;color:var(--text-primary);">🔔 Notification Preferences</h3>
                    <div style="display:flex;flex-direction:column;gap:8px;">
                        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--text-primary);font-size:14px;">
                            <input type="checkbox" checked style="width:18px;height:18px;cursor:pointer;accent-color:var(--primary);"> Email notifications
                        </label>
                        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--text-primary);font-size:14px;">
                            <input type="checkbox" checked style="width:18px;height:18px;cursor:pointer;accent-color:var(--primary);"> Push notifications
                        </label>
                        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--text-primary);font-size:14px;">
                            <input type="checkbox" style="width:18px;height:18px;cursor:pointer;accent-color:var(--primary);"> AI Insights alerts
                        </label>
                    </div>
                </div>
                
                <button onclick="saveSettings()" style="width:100%;padding:12px;border-radius:var(--radius-md);background:linear-gradient(135deg,var(--primary),var(--primary-dark));border:none;color:white;font-size:15px;font-weight:600;cursor:pointer;">💾 Save Settings</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeSettingsModal();
    });
}

function closeSettingsModal() {
    const modal = document.getElementById('settingsModal');
    if (modal) modal.remove();
}

function saveSettings() {
    const name = document.getElementById('settingsName')?.value;
    if (name && name.trim()) {
        document.getElementById('sidebarUserName').textContent = name;
        document.getElementById('welcomeName').textContent = name.split(' ')[0];
        document.getElementById('dropdownName').textContent = name;
        
        const avatar = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        document.getElementById('sidebarAvatar').textContent = avatar;
        document.getElementById('welcomeAvatar').textContent = avatar;
        document.getElementById('topbarAvatar').textContent = avatar;
        
        if (appData.currentUser) {
            appData.currentUser.fullName = name;
            appData.currentUser.avatar = avatar;
            saveData(appData);
        }
        
        const user = JSON.parse(localStorage.getItem('projectflow_user') || '{}');
        user.name = name;
        user.avatar = avatar;
        localStorage.setItem('projectflow_user', JSON.stringify(user));
    }
    closeSettingsModal();
    showToast('Settings saved successfully! ✅');
}

// ============================================
// DASHBOARD STATS
// ============================================
function updateStats() {
    const totalProjects = appData.projects ? appData.projects.length : 0;
    const activeProjects = appData.projects ? appData.projects.filter(p => p.status === 'active').length : 0;
    const totalTasks = appData.tasks ? appData.tasks.length : 0;
    const completedTasks = appData.tasks ? appData.tasks.filter(t => t.status === 'completed').length : 0;
    const productivity = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    const totalEl = document.querySelector('[data-count="totalProjects"]');
    const activeEl = document.querySelector('[data-count="activeProjects"]');
    const completedEl = document.querySelector('[data-count="completedTasks"]');
    const productivityEl = document.querySelector('[data-count="productivityScore"]');
    
    if (totalEl) totalEl.textContent = totalProjects;
    if (activeEl) activeEl.textContent = activeProjects;
    if (completedEl) completedEl.textContent = completedTasks;
    if (productivityEl) productivityEl.textContent = productivity;
    
    const bar = document.getElementById('productivityBar');
    if (bar) bar.style.width = productivity + '%';
    
    const projectCount = document.getElementById('projectCount');
    if (projectCount) projectCount.textContent = totalProjects;
    
    const notificationCount = document.getElementById('notificationCount');
    if (notificationCount && appData.notifications) {
        const unread = appData.notifications.filter(n => !n.read).length;
        notificationCount.textContent = unread;
        notificationCount.style.display = unread > 0 ? 'inline' : 'none';
    }
}

// ============================================
// PROJECTS CRUD
// ============================================
function createProject() {
    const name = document.getElementById('projectName')?.value.trim();
    const description = document.getElementById('projectDescription')?.value.trim();
    const health = document.getElementById('projectHealth')?.value || 'Green';
    
    if (!name) {
        showToast('Please enter a project name', 'error');
        return;
    }
    
    if (!appData.projects) appData.projects = [];
    
    const project = {
        id: Date.now().toString(),
        name,
        description: description || '',
        health,
        status: 'active',
        progress: 0,
        createdAt: new Date().toISOString(),
        userId: appData.currentUser.id
    };
    
    appData.projects.push(project);
    addActivity('created', 'project', project.id, `Created project "${name}"`);
    addNotification('project', `New project "${name}" created successfully`);
    generateSuggestions(project);
    saveData(appData);
    
    document.getElementById('projectDialog').close();
    document.getElementById('projectForm').reset();
    initDashboard();
    showToast(`Project "${name}" created successfully`, 'success');
}

function loadProjects() {
    const projectList = document.getElementById('projectList');
    if (!projectList) return;
    
    if (!appData.projects || appData.projects.length === 0) {
        projectList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--text-secondary);">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 16px; opacity: 0.5;">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                </svg>
                <p>No projects yet</p>
                <p style="font-size: 13px; margin-top: 8px;">Create your first project!</p>
            </div>
        `;
        return;
    }
    
    projectList.innerHTML = appData.projects.map(project => {
        const healthClass = project.health === 'Green' ? 'green' : project.health === 'Amber' ? 'amber' : 'red';
        const progress = calculateProjectProgress(project.id);
        const taskCount = getProjectTaskCount(project.id);
        
        return `
            <div class="project-item">
                <div class="project-item-header">
                    <strong>${escapeHtml(project.name)}</strong>
                    <span class="status-badge ${project.health}">${project.health}</span>
                </div>
                <div class="project-progress-bar">
                    <div class="project-progress-fill ${healthClass}" style="width: ${progress}%"></div>
                </div>
                <div class="project-stats">
                    <span>${progress}% complete</span>
                    <span>${taskCount} tasks</span>
                </div>
            </div>
        `;
    }).join('');
}

function calculateProjectProgress(projectId) {
    if (!appData.tasks) return 0;
    const projectTasks = appData.tasks.filter(t => t.projectId === projectId);
    if (projectTasks.length === 0) return 0;
    const completed = projectTasks.filter(t => t.status === 'completed').length;
    return Math.round((completed / projectTasks.length) * 100);
}

function getProjectTaskCount(projectId) {
    if (!appData.tasks) return 0;
    return appData.tasks.filter(t => t.projectId === projectId).length;
}

function updateProjectSelect() {
    const select = document.getElementById('taskProject');
    if (!select) return;
    
    if (!appData.projects || appData.projects.length === 0) {
        select.innerHTML = '<option value="">No projects yet</option>';
        return;
    }
    
    select.innerHTML = '<option value="">Select Project</option>' + 
        appData.projects.map(p => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('');
}

// ============================================
// TASKS CRUD
// ============================================
function createTask() {
    const projectId = document.getElementById('taskProject')?.value;
    const name = document.getElementById('taskName')?.value.trim();
    const priority = document.getElementById('taskPriority')?.value || 'MEDIUM';
    
    if (!projectId) {
        showToast('Please select a project', 'error');
        return;
    }
    
    if (!name) {
        showToast('Please enter a task name', 'error');
        return;
    }
    
    if (!appData.tasks) appData.tasks = [];
    
    const task = {
        id: Date.now().toString(),
        name,
        priority: priority.toUpperCase(),
        status: 'pending',
        projectId,
        createdAt: new Date().toISOString(),
        userId: appData.currentUser.id
    };
    
    appData.tasks.push(task);
    addActivity('created', 'task', task.id, `Added task "${name}"`);
    saveData(appData);
    
    document.getElementById('taskForm').reset();
    initDashboard();
    showToast(`Task "${name}" added successfully`, 'success');
}

function loadTasks() {
    const taskList = document.getElementById('taskList');
    if (!taskList) return;
    
    if (!appData.tasks || appData.tasks.length === 0) {
        taskList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--text-secondary);">
                <p>No tasks yet</p>
                <p style="font-size: 13px; margin-top: 8px;">Add your first task!</p>
            </div>
        `;
        return;
    }
    
    const displayTasks = appData.tasks.slice(0, 10);
    
    taskList.innerHTML = displayTasks.map(task => {
        const project = appData.projects ? appData.projects.find(p => p.id === task.projectId) : null;
        const priorityClass = task.priority === 'HIGH' ? 'high' : task.priority === 'MEDIUM' ? 'medium' : 'low';
        
        return `
            <div class="task-item ${task.status === 'completed' ? 'completed' : ''}">
                <div class="task-checkbox ${task.status === 'completed' ? 'checked' : ''}" 
                     onclick="toggleTask('${task.id}')"></div>
                <div class="task-info">
                    <span class="task-name">${escapeHtml(task.name)}</span>
                    <div class="task-meta">
                        ${project ? escapeHtml(project.name) : 'No project'} · ${formatDate(task.createdAt)}
                    </div>
                </div>
                <span class="task-priority ${priorityClass}">${task.priority}</span>
                <button class="delete-task" onclick="deleteTask('${task.id}')" title="Delete task">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    </svg>
                </button>
            </div>
        `;
    }).join('');
}

function toggleTask(taskId) {
    const task = appData.tasks.find(t => t.id === taskId);
    if (task) {
        task.status = task.status === 'completed' ? 'pending' : 'completed';
        if (task.status === 'completed') {
            addActivity('completed', 'task', task.id, `Completed task "${task.name}"`);
            addNotification('task', `Task "${task.name}" marked as complete`);
        }
        saveData(appData);
        initDashboard();
    }
}

function deleteTask(taskId) {
    const task = appData.tasks.find(t => t.id === taskId);
    if (task && confirm(`Delete task "${task.name}"?`)) {
        appData.tasks = appData.tasks.filter(t => t.id !== taskId);
        addActivity('deleted', 'task', taskId, `Deleted task "${task.name}"`);
        saveData(appData);
        initDashboard();
        showToast('Task deleted', 'success');
    }
}

// ============================================
// NOTIFICATIONS & ACTIVITIES
// ============================================
function addNotification(type, message) {
    if (!appData.notifications) appData.notifications = [];
    appData.notifications.unshift({
        id: Date.now().toString(), type, message, read: false, createdAt: new Date().toISOString()
    });
    if (appData.notifications.length > 50) appData.notifications = appData.notifications.slice(0, 50);
}

function loadNotifications() {
    const list = document.getElementById('notificationList');
    if (!list) return;
    
    if (!appData.notifications || appData.notifications.length === 0) {
        list.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--text-secondary);">No notifications</p>';
        return;
    }
    
    list.innerHTML = appData.notifications.slice(0, 5).map(n => `
        <div class="notification-item ${n.read ? '' : 'unread'}">
            ${!n.read ? '<div class="notification-dot"></div>' : ''}
            <div class="notification-content">
                <p>${escapeHtml(n.message)}</p>
                <small>${timeAgo(n.createdAt)}</small>
            </div>
        </div>
    `).join('');
}

function addActivity(action, entityType, entityId, details) {
    if (!appData.activities) appData.activities = [];
    appData.activities.unshift({
        id: Date.now().toString(), action, entityType, entityId, details,
        userId: appData.currentUser ? appData.currentUser.id : 'system',
        createdAt: new Date().toISOString()
    });
    if (appData.activities.length > 100) appData.activities = appData.activities.slice(0, 100);
}

function loadActivities() {
    const list = document.getElementById('activityList');
    if (!list) return;
    
    if (!appData.activities || appData.activities.length === 0) {
        list.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--text-secondary);">No recent activity</p>';
        return;
    }
    
    list.innerHTML = appData.activities.slice(0, 5).map(a => `
        <div class="timeline-item">
            <p>${escapeHtml(a.details)}</p>
            <small>${timeAgo(a.createdAt)}</small>
        </div>
    `).join('');
}

// ============================================
// AI SUGGESTIONS
// ============================================
function generateSuggestions(project) {
    const suggestions = [
        `Break down "${project.name}" into smaller milestones`,
        `Set up weekly reviews for ${project.name}`,
        `Use time-blocking for ${project.name} tasks`,
        `Create a risk matrix for ${project.name}`,
        `Document key decisions for ${project.name}`
    ];
    
    if (!appData.activities) appData.activities = [];
    
    suggestions.sort(() => Math.random() - 0.5).slice(0, 3).forEach(s => {
        appData.activities.unshift({
            id: Date.now().toString(), action: 'ai_suggestion', entityType: 'project',
            entityId: project.id, details: `💡 ${s}`, userId: 'ai', createdAt: new Date().toISOString()
        });
    });
}

function loadSuggestions() {
    const list = document.getElementById('suggestionList');
    if (!list) return;
    
    if (!appData.activities) {
        list.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--text-secondary);">Create a project for AI suggestions</p>';
        return;
    }
    
    const suggestions = appData.activities.filter(a => a.userId === 'ai').slice(0, 5);
    
    if (suggestions.length === 0) {
        list.innerHTML = '<p style="text-align: center; padding: 40px; color: var(--text-secondary);">Create a project for AI suggestions</p>';
        return;
    }
    
    list.innerHTML = suggestions.map(s => `
        <div class="suggestion-item">
            <p>${escapeHtml(s.details)}</p>
            <small>AI Assistant · ${timeAgo(s.createdAt)}</small>
        </div>
    `).join('');
}

// ============================================
// TASK DONUT CHART
// ============================================
function updateTaskDonut() {
    const donut = document.getElementById('taskDonut');
    const legend = document.getElementById('taskLegend');
    if (!donut || !legend) return;
    
    const total = appData.tasks ? appData.tasks.length : 0;
    
    if (total === 0) {
        donut.style.background = 'conic-gradient(#334155 0% 100%)';
        legend.innerHTML = '<p style="color: var(--text-secondary);">No tasks yet</p>';
        return;
    }
    
    const completed = appData.tasks.filter(t => t.status === 'completed').length;
    const pending = appData.tasks.filter(t => t.status === 'pending').length;
    const cp = (completed / total) * 100;
    const pp = (pending / total) * 100;
    
    donut.style.background = `conic-gradient(#10B981 0% ${cp}%, #6366F1 ${cp}% ${cp + pp}%, #334155 ${cp + pp}% 100%)`;
    legend.innerHTML = `
        <div class="legend-item"><span class="legend-color" style="background:#10B981"></span>Completed (${completed})</div>
        <div class="legend-item"><span class="legend-color" style="background:#6366F1"></span>Pending (${pending})</div>
    `;
}

// ============================================
// SEARCH
// ============================================
function filterContent(query) {
    if (!query) { loadProjects(); loadTasks(); return; }
    
    if (appData.projects) {
        const filtered = appData.projects.filter(p => p.name.toLowerCase().includes(query));
        const list = document.getElementById('projectList');
        if (list && filtered.length) {
            list.innerHTML = filtered.map(p => {
                const hc = p.health === 'Green' ? 'green' : p.health === 'Amber' ? 'amber' : 'red';
                return `<div class="project-item">
                    <div class="project-item-header"><strong>${highlightMatch(p.name, query)}</strong><span class="status-badge ${p.health}">${p.health}</span></div>
                    <div class="project-progress-bar"><div class="project-progress-fill ${hc}" style="width:${calculateProjectProgress(p.id)}%"></div></div>
                </div>`;
            }).join('');
        }
    }
}

function highlightMatch(text, query) {
    return text.replace(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>');
}

// ============================================
// THEME TOGGLE
// ============================================
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) themeIcon.textContent = isLight ? '☀️' : '🌙';
    showToast(isLight ? 'Light mode ☀️' : 'Dark mode 🌙');
}

// ============================================
// PROFILE DROPDOWN
// ============================================
function toggleProfileDropdown() {
    const dd = document.getElementById('profileDropdown');
    if (dd) dd.classList.toggle('active');
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initCursorFollower();
    
    // Check for saved theme
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-theme');
        setTimeout(() => {
            const ti = document.getElementById('themeIcon');
            if (ti) ti.textContent = '☀️';
        }, 100);
    }
    
    // Close profile dropdown on outside click
    document.addEventListener('click', function(e) {
        const dd = document.getElementById('profileDropdown');
        const pb = document.getElementById('profileBtn');
        const sa = document.getElementById('sidebarAvatar');
        if (dd && !dd.contains(e.target) && !(pb && pb.contains(e.target)) && !(sa && sa.contains(e.target))) {
            dd.classList.remove('active');
        }
    });
    
    const path = window.location.pathname.toLowerCase();
    
    if (path.includes('dashboard')) {
        initDashboard();
    } else if (path.includes('register')) {
        initParticles();
        initPasswordStrength();
        initRegisterForm();
    } else {
        initParticles();
        initPasswordToggle();
        initLoginForm();
    }
});

// Add styles
const style = document.createElement('style');
style.textContent = `
    @keyframes shake{0%,100%{transform:translateX(0)}10%,30%,50%,70%,90%{transform:translateX(-10px)}20%,40%,60%,80%{transform:translateX(10px)}}
    @keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
    @keyframes slideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}
    .error-message{background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);color:#EF4444;padding:10px 14px;border-radius:8px;font-size:13px;text-align:center}
`;
document.head.appendChild(style);
// ============================================
// API SERVICE
// ============================================
const API_URL = 'http://localhost:5000/api';

const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  },

  // Auth
  login: (data) => api.request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => api.request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  getMe: () => api.request('/auth/me'),

  // Projects
  getProjects: () => api.request('/projects'),
  createProject: (data) => api.request('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id, data) => api.request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id) => api.request(`/projects/${id}`, { method: 'DELETE' }),

  // Tasks
  getTasks: (projectId) => api.request(`/tasks/project/${projectId}`),
  createTask: (data) => api.request('/tasks', { method: 'POST', body: JSON.stringify(data) }),
  updateTask: (id, data) => api.request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTask: (id) => api.request(`/tasks/${id}`, { method: 'DELETE' }),
  toggleTask: (id) => api.request(`/tasks/${id}/toggle`, { method: 'PATCH' }),
};
// ============================================
// API CONFIGURATION
// ============================================
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` })
        },
        ...options
    };

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// ============================================
// AUTH API
// ============================================
const authAPI = {
    register: async (userData) => {
        const data = await apiCall('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
        return data;
    },
    
    login: async (email, password) => {
        const data = await apiCall('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
        return data;
    },
    
    getMe: async () => {
        const data = await apiCall('/auth/me');
        return data;
    }
};

// ============================================
// PROJECTS API
// ============================================
const projectsAPI = {
    getAll: async () => {
        const data = await apiCall('/projects');
        return data;
    },
    
    create: async (projectData) => {
        const data = await apiCall('/projects', {
            method: 'POST',
            body: JSON.stringify(projectData)
        });
        return data;
    },
    
    update: async (id, projectData) => {
        const data = await apiCall(`/projects/${id}`, {
            method: 'PUT',
            body: JSON.stringify(projectData)
        });
        return data;
    },
    
    delete: async (id) => {
        const data = await apiCall(`/projects/${id}`, {
            method: 'DELETE'
        });
        return data;
    }
};

// ============================================
// TASKS API
// ============================================
const tasksAPI = {
    getByProject: async (projectId) => {
        const data = await apiCall(`/tasks/project/${projectId}`);
        return data;
    },
    
    create: async (taskData) => {
        const data = await apiCall('/tasks', {
            method: 'POST',
            body: JSON.stringify(taskData)
        });
        return data;
    },
    
    update: async (id, taskData) => {
        const data = await apiCall(`/tasks/${id}`, {
            method: 'PUT',
            body: JSON.stringify(taskData)
        });
        return data;
    },
    
    delete: async (id) => {
        const data = await apiCall(`/tasks/${id}`, {
            method: 'DELETE'
        });
        return data;
    },
    
    toggleComplete: async (id) => {
        const data = await apiCall(`/tasks/${id}/toggle`, {
            method: 'PATCH'
        });
        return data;
    }
};
