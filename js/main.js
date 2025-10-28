// ===================================
// MAIN.JS - COMPLETE APPLICATION LOGIC
// College Attendance Management System
// ===================================

// Global Variables
let currentUser = null;

// ===================================
// INITIALIZATION
// ===================================

function init() {
    console.log('🚀 College Attendance System - Application Started');
    console.log('📅 Date:', new Date().toLocaleDateString());
    
    renderLoginPage();
    
    // Check if backend API is running
    checkAPIHealth();
}

// Check Backend API Health
async function checkAPIHealth() {
    try {
        const health = await API.healthCheck();
        console.log('✅ Backend API Status:', health.message);
        console.log('⏰ Server Time:', health.timestamp);
    } catch (error) {
        console.error('❌ Backend API Connection Failed:', error.message);
        showAlert('⚠️ Backend server is not running. Please start the server at http://localhost:3000', 'error');
    }
}

// ===================================
// LOGIN PAGE
// ===================================

function renderLoginPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="login-container">
            <h2>🎓 College Attendance System</h2>
            <p style="text-align: center; color: #666; margin-bottom: 30px;">
                Manage attendance efficiently and effectively
            </p>
            
            <div id="alertContainer"></div>
            
            <form id="loginForm">
                <div class="form-group">
                    <label for="username">Username</label>
                    <input 
                        type="text" 
                        id="username" 
                        required 
                        placeholder="Enter your username" 
                        autocomplete="username"
                        autofocus
                    >
                </div>
                
                <div class="form-group">
                    <label for="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        required 
                        placeholder="Enter your password" 
                        autocomplete="current-password"
                    >
                </div>
                
                <button type="submit" class="btn">
                    🔐 Login
                </button>
            </form>
            
            <div class="text-center">
                <p>Don't have an account? <span class="link" onclick="renderRegisterPage()">Register here</span></p>
            </div>
            
            <div class="text-center" style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
                <p style="font-size: 12px; color: #999;">
                    <strong>Demo Accounts:</strong><br>
                    Admin: admin/admin123 | Faculty: faculty1/fac123 | Student: student1/stu123
                </p>
            </div>
        </div>
    `;

    // Attach event listener
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
}

// ===================================
// REGISTRATION PAGE
// ===================================

function renderRegisterPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="login-container">
            <h2>📝 Register New Account</h2>
            <p style="text-align: center; color: #666; margin-bottom: 30px;">
                Create your account to get started
            </p>
            
            <div id="alertContainer"></div>
            
            <form id="registerForm">
                <div class="form-group">
                    <label for="role">Select Role *</label>
                    <select id="role" required onchange="handleRoleChange()">
                        <option value="student">👨‍🎓 Student</option>
                        <option value="faculty">👨‍🏫 Faculty</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label for="name">Full Name *</label>
                    <input 
                        type="text" 
                        id="name" 
                        required 
                        placeholder="Enter your full name"
                        minlength="3"
                    >
                </div>
                
                <div class="form-group">
                    <label for="username">Username *</label>
                    <input 
                        type="text" 
                        id="username" 
                        required 
                        placeholder="Choose a unique username" 
                        autocomplete="off"
                        minlength="4"
                    >
                    <small style="color: #666; font-size: 12px;">Username must be at least 4 characters</small>
                </div>
                
                <div class="form-group">
                    <label for="password">Password *</label>
                    <input 
                        type="password" 
                        id="password" 
                        required 
                        placeholder="Choose a strong password" 
                        autocomplete="new-password"
                        minlength="6"
                    >
                    <small style="color: #666; font-size: 12px;">Password must be at least 6 characters</small>
                </div>
                
                <div class="form-group">
                    <label for="department">Department *</label>
                    <select id="department" required>
                        <option value="">Select Department</option>
                        <option value="CSE">Computer Science & Engineering (CSE)</option>
                        <option value="ECE">Electronics & Communication (ECE)</option>
                        <option value="EEE">Electrical & Electronics (EEE)</option>
                        <option value="MECH">Mechanical Engineering (MECH)</option>
                        <option value="CIVIL">Civil Engineering (CIVIL)</option>
                        <option value="IT">Information Technology (IT)</option>
                    </select>
                </div>
                
                <div class="form-group" id="rollNumberGroup">
                    <label for="rollNumber">Roll Number *</label>
                    <input 
                        type="text" 
                        id="rollNumber" 
                        required 
                        placeholder="e.g., CSE001, ECE042"
                        style="text-transform: uppercase;"
                    >
                </div>
                
                <div class="form-group">
                    <label for="section">Section *</label>
                    <input 
                        type="text" 
                        id="section" 
                        required 
                        placeholder="e.g., A, B, C" 
                        maxlength="1"
                        style="text-transform: uppercase;"
                    >
                </div>
                
                <button type="submit" class="btn">
                    ✅ Register
                </button>
                
                <button type="button" class="btn btn-secondary" onclick="renderLoginPage()">
                    ← Back to Login
                </button>
            </form>
            
            <div class="text-center" style="margin-top: 20px;">
                <small style="color: #666;">
                    * Faculty accounts require admin approval before access
                </small>
            </div>
        </div>
    `;

    // Attach event listener
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
}

// Handle Role Change in Registration Form
function handleRoleChange() {
    const role = document.getElementById('role').value;
    const rollNumberGroup = document.getElementById('rollNumberGroup');
    const rollNumberInput = document.getElementById('rollNumber');
    
    if (role === 'faculty') {
        rollNumberGroup.classList.add('hidden');
        rollNumberInput.required = false;
        rollNumberInput.value = '';
    } else {
        rollNumberGroup.classList.remove('hidden');
        rollNumberInput.required = true;
    }
}

// ===================================
// LOGIN HANDLER
// ===================================

async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    // Validation
    if (!username || !password) {
        showAlert('⚠️ Please enter both username and password', 'warning');
        return;
    }

    if (username.length < 4) {
        showAlert('⚠️ Username must be at least 4 characters', 'warning');
        return;
    }

    try {
        // Show loading state
        showAlert('⏳ Logging in... Please wait', 'info');
        
        // Disable form
        const submitBtn = document.querySelector('#loginForm button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ Logging in...';
        
        // Call API
        const response = await API.login(username, password);
        
        // Store user data
        currentUser = response.user;
        
        console.log('✅ Login Successful');
        console.log('👤 User:', currentUser.name);
        console.log('🎭 Role:', currentUser.role);
        
        // Show success message
        showAlert(`✅ Welcome ${currentUser.name}!`, 'success');
        
        // Redirect to dashboard after 1 second
        setTimeout(() => {
            renderDashboard();
        }, 1000);
        
    } catch (error) {
        console.error('❌ Login Failed:', error.message);
        showAlert('❌ ' + error.message, 'error');
        
        // Re-enable form
        const submitBtn = document.querySelector('#loginForm button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = '🔐 Login';
        }
    }
}

// ===================================
// REGISTRATION HANDLER
// ===================================

async function handleRegister(e) {
    e.preventDefault();
    
    // Get form values
    const role = document.getElementById('role').value;
    const name = document.getElementById('name').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const department = document.getElementById('department').value;
    const section = document.getElementById('section').value.trim().toUpperCase();
    const rollNumber = role === 'student' ? document.getElementById('rollNumber').value.trim().toUpperCase() : null;

    // Validation
    if (!name || !username || !password || !department || !section) {
        showAlert('⚠️ Please fill all required fields', 'warning');
        return;
    }

    if (name.length < 3) {
        showAlert('⚠️ Name must be at least 3 characters', 'warning');
        return;
    }

    if (username.length < 4) {
        showAlert('⚠️ Username must be at least 4 characters', 'warning');
        return;
    }

    if (password.length < 6) {
        showAlert('⚠️ Password must be at least 6 characters', 'warning');
        return;
    }

    if (role === 'student' && !rollNumber) {
        showAlert('⚠️ Roll number is required for students', 'warning');
        return;
    }

    if (section.length !== 1 || !/^[A-Z]$/.test(section)) {
        showAlert('⚠️ Section must be a single letter (A-Z)', 'warning');
        return;
    }

    try {
        // Show loading state
        showAlert('⏳ Registering your account... Please wait', 'info');
        
        // Disable form
        const submitBtn = document.querySelector('#registerForm button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = '⏳ Registering...';
        
        // Prepare user data
        const userData = {
            username,
            password,
            role,
            name,
            department,
            section,
            rollNumber
        };

        console.log('📝 Registering user:', { username, role, department });

        // Call API
        const response = await API.register(userData);
        
        console.log('✅ Registration Successful:', response.message);
        
        // Show appropriate message
        if (response.needsApproval) {
            showAlert(
                `✅ Registration successful, ${name}!<br><br>` +
                `⏰ Your faculty account is pending admin approval.<br>` +
                `You will be notified once your account is approved.<br><br>` +
                `Redirecting to login page...`,
                'success'
            );
        } else {
            showAlert(
                `✅ Registration successful, ${name}!<br><br>` +
                `You can now login with your credentials.<br><br>` +
                `Redirecting to login page...`,
                'success'
            );
        }

        // Redirect to login after 4 seconds
        setTimeout(() => {
            renderLoginPage();
        }, 4000);

    } catch (error) {
        console.error('❌ Registration Failed:', error.message);
        showAlert('❌ ' + error.message, 'error');
        
        // Re-enable form
        const submitBtn = document.querySelector('#registerForm button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = '✅ Register';
        }
    }
}

// ===================================
// LOGOUT
// ===================================

function logout() {
    if (confirm('🚪 Are you sure you want to logout?')) {
        console.log('👋 User logged out:', currentUser.name);
        currentUser = null;
        showAlert('✅ You have been logged out successfully', 'success');
        setTimeout(() => {
            renderLoginPage();
        }, 1500);
    }
}

// ===================================
// RENDER DASHBOARD BASED ON ROLE
// ===================================

function renderDashboard() {
    if (!currentUser) {
        console.warn('⚠️ No user logged in, redirecting to login');
        renderLoginPage();
        return;
    }

    console.log('📊 Rendering dashboard for role:', currentUser.role);

    switch (currentUser.role) {
        case 'admin':
            renderAdminDashboard();
            break;
        case 'faculty':
            renderFacultyDashboard();
            break;
        case 'student':
            renderStudentDashboard();
            break;
        default:
            console.error('❌ Invalid user role:', currentUser.role);
            showAlert('❌ Invalid user role', 'error');
            logout();
    }
}

function renderAdminDashboard() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container">
            <div class="header">
                <h1>👨‍💼 Admin Dashboard - ${currentUser.name}</h1>
                <button class="logout-btn" onclick="logout()">Logout</button>
            </div>
            <div class="dashboard">
                <div id="alertContainer"></div>
                
                <div class="card">
                    <h3>📊 Today's Attendance Statistics</h3>
                    <div id="dailyStatsContainer">
                        <div class="loading"></div> Loading...
                    </div>
                </div>

                <div class="card">
                    <h3>📈 Monthly Attendance Average</h3>
                    <div id="monthlyStatsContainer">
                        <div class="loading"></div> Loading...
                    </div>
                </div>

                <div class="card">
                    <h3>👥 Pending Faculty Approvals</h3>
                    <div id="pendingFacultyContainer">
                        <div class="loading"></div> Loading...
                    </div>
                </div>

                <div class="card">
                    <h3>📝 Attendance Log</h3>
                    <div id="attendanceLogContainer">
                        <div class="loading"></div> Loading...
                    </div>
                </div>

                
            </div>
        </div>
    `;

    loadAdminData();
}

async function loadAdminData() {
    try {
        // Load daily stats
        const dailyData = await API.getDailyStats();
        displayDailyStats(dailyData);

        // Load monthly stats
        const monthlyData = await API.getMonthlyStats();
        displayMonthlyStats(monthlyData);

        // Load pending faculty
        const pendingFaculty = await API.getPendingFaculty();
        displayPendingFaculty(pendingFaculty);

        // Load attendance log
        const attendanceLog = await API.getAttendanceLog();
        displayAttendanceLog(attendanceLog);

    } catch (error) {
        showAlert('Error loading data: ' + error.message, 'error');
    }
}

function displayAttendanceLog(log) {
    const container = document.getElementById('attendanceLogContainer');
    
    if (log.length === 0) {
        container.innerHTML = '<p>No attendance records found</p>';
        return;
    }

    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Marked By</th>
                    <th>Department</th>
                    <th>Section</th>
                    <th>Date</th>
                    <th>Time</th>
                </tr>
            </thead>
            <tbody>
                ${log.map(l => `
                    <tr>
                        <td>${l.marked_by}</td>
                        <td>${l.department}</td>
                        <td>${l.section}</td>
                        <td>${new Date(l.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                        <td>${new Date(l.marked_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}



function displayDailyStats(data) {
    const container = document.getElementById('dailyStatsContainer');
    
    if (!data.stats || data.stats.length === 0) {
        container.innerHTML = '<p>No attendance data for today</p>';
        return;
    }

    container.innerHTML = `
        <p class="mb-20"><strong>Date:</strong> ${data.date}</p>
        <div class="dept-stats">
            ${data.stats.map(s => `
                <div class="dept-card">
                    <h4>${s.department}</h4>
                    <p><strong>Present:</strong> ${s.present} / ${s.total}</p>
                    <p><strong>Absent:</strong> ${s.absent}</p>
                    <p><strong>Percentage:</strong> <span style="font-size: 20px; color: #667eea; font-weight: bold;">${s.percentage}%</span></p>
                </div>
            `).join('')}
        </div>
    `;
}

function displayMonthlyStats(data) {
    const container = document.getElementById('monthlyStatsContainer');
    
    if (!data.stats || data.stats.length === 0) {
        container.innerHTML = '<p>No attendance data for this month</p>';
        return;
    }

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];

    container.innerHTML = `
        <p class="mb-20"><strong>Period:</strong> ${monthNames[data.month - 1]} ${data.year}</p>
        <div class="dept-stats">
            ${data.stats.map(s => `
                <div class="dept-card">
                    <h4>${s.department}</h4>
                    <p><strong>Total Classes:</strong> ${s.total}</p>
                    <p><strong>Average:</strong> <span style="font-size: 24px; color: #667eea; font-weight: bold;">${s.percentage}%</span></p>
                </div>
            `).join('')}
        </div>
    `;
}

function displayPendingFaculty(faculty) {
    const container = document.getElementById('pendingFacultyContainer');
    
    if (faculty.length === 0) {
        container.innerHTML = '<p>✅ No pending approvals</p>';
        return;
    }

    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Department</th>
                    <th>Registered</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${faculty.map(f => `
                    <tr>
                        <td>${f.name}</td>
                        <td>${f.username}</td>
                        <td>${f.department}</td>
                        <td>${new Date(f.created_at).toLocaleDateString()}</td>
                        <td>
                            <button class="approve-btn" onclick="approveFacultyMember(${f.id}, '${f.name}')">
                                Approve
                            </button>
                            <button class="delete-btn" onclick="deleteFacultyMember(${f.id}, '${f.name}')">
                                Delete
                            </button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function approveFacultyMember(facultyId, facultyName) {
    if (!confirm(`Approve ${facultyName}?`)) return;

    try {
        await API.approveFaculty(facultyId);
        showAlert(`✅ ${facultyName} has been approved!`, 'success');
        loadAdminData(); // Reload data
    } catch (error) {
        showAlert('Error approving faculty: ' + error.message, 'error');
    }
}

async function deleteFacultyMember(facultyId, facultyName) {
    if (!confirm(`Delete ${facultyName}? This action cannot be undone.`)) return;

    try {
        await API.deleteFaculty(facultyId);
        showAlert(`✅ ${facultyName} has been deleted!`, 'success');
        loadAdminData(); // Reload data
    } catch (error) {
        showAlert('Error deleting faculty: ' + error.message, 'error');
    }
}

// ===================================
// ALERT SYSTEM
// ===================================

function showAlert(message, type = 'info') {
    const container = document.getElementById('alertContainer');
    if (!container) {
        console.warn('⚠️ Alert container not found');
        return;
    }

    const alertClass = `alert-${type}`;
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };

    const icon = icons[type] || 'ℹ️';

    container.innerHTML = `
        <div class="alert ${alertClass}">
            <span style="font-size: 18px;">${icon}</span>
            <span>${message}</span>
        </div>
    `;

    // Scroll to alert
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Auto-hide after 5 seconds for non-error messages
    if (type !== 'error') {
        setTimeout(() => {
            if (container) {
                container.innerHTML = '';
            }
        }, 5000);
    }
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
    });
}

// Format DateTime
function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Get Month Name
function getMonthName(monthNumber) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return monthNames[monthNumber - 1] || 'Unknown';
}

// Get Today's Date (YYYY-MM-DD format)
function getTodayDate() {
    return new Date().toISOString().split('T')[0];
}

// Validate Email (if needed in future)
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate Roll Number Format
function isValidRollNumber(rollNumber) {
    // Format: DEPT + 3 digits (e.g., CSE001, ECE042)
    const rollRegex = /^[A-Z]{2,6}\d{3}$/;
    return rollRegex.test(rollNumber);
}

// ===================================
// ERROR HANDLER
// ===================================

window.addEventListener('error', (event) => {
    console.error('🔥 JavaScript Error:', event.error);
    showAlert('An unexpected error occurred. Please refresh the page.', 'error');
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('🔥 Unhandled Promise Rejection:', event.reason);
    showAlert('An unexpected error occurred. Please try again.', 'error');
});

// ===================================
// STARTUP - Initialize Application
// ===================================

// Wait for DOM to be fully loaded
window.addEventListener('DOMContentLoaded', () => {
    console.log('==================================');
    console.log('🎓 College Attendance Management System');
    console.log('==================================');
    init();
});

// Log when page is about to unload
window.addEventListener('beforeunload', () => {
    console.log('👋 Application closing...');
});

// ===================================
// CONSOLE HELPER
// ===================================

// Add helpful console commands for debugging
console.log('%c📚 Debug Commands Available:', 'color: #667eea; font-size: 14px; font-weight: bold;');
console.log('%cgetCurrentUser() - Get current logged in user', 'color: #666;');
console.log('%ccheckAPI() - Test API connection', 'color: #666;');

window.getCurrentUser = function() {
    if (currentUser) {
        console.table(currentUser);
    } else {
        console.log('No user currently logged in');
    }
};

window.checkAPI = async function() {
    try {
        const health = await API.healthCheck();
        console.log('✅ API is running:', health);
    } catch (error) {
        console.error('❌ API is not responding:', error.message);
    }
};// Faculty Dashboard Functions

function renderFacultyDashboard() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container">
            <div class="header">
                <h1>👨‍🏫 Faculty Dashboard - ${currentUser.name}</h1>
                <button class="logout-btn" onclick="logout()">Logout</button>
            </div>
            <div class="dashboard">
                <div id="alertContainer"></div>

                <div class="card">
                    <h3>Filter Students</h3>
                    <div class="form-group">
                        <label for="departmentFilter">Department</label>
                        <select id="departmentFilter">
                            <option value="">All Departments</option>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="EEE">EEE</option>
                            <option value="MECH">MECH</option>
                            <option value="CIVIL">CIVIL</option>
                            <option value="IT">IT</option>
                            <option value="MCA">MCA</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="sectionFilter">Section</label>
                        <input type="text" id="sectionFilter" placeholder="e.g., A, B">
                    </div>
                    <button class="btn" onclick="loadStudentsForAttendance()">Load Students</button>
                </div>
                
                <div class="card">
                    <h3>📤 Take Attendance</h3>
                    <div class="form-group">
                        <label>Select Date</label>
                        <input type="date" id="attendanceDate" value="${new Date().toISOString().split('T')[0]}">
                    </div>

                    <div id="studentListContainer"></div>

                    <button class="btn" onclick="submitAttendance()" style="display:none;" id="submitAttendanceBtn">Submit Attendance</button>

                    <div class="attendance-options" style="display:none;" id="attendanceOptions">
                        <div class="option">
                            <h4>Mark All Present</h4>
                            <p>Mark all students in the list as present.</p>
                            <button class="btn" onclick="markAllPresent()">Mark All Present</button>
                        </div>
                        <div class="option" style="border: 1px solid #ccc; padding: 15px; border-radius: 5px; margin-top: 15px;">
                            <h4>Mark Absentees</h4>
                            <p>Enter the roll numbers of absent students (comma-separated).</p>
                            <textarea id="absenteeRollNumbers" placeholder="e.g., CSE001, CSE005, CSE010" style="width: 100%; min-height: 80px; margin-bottom: 10px;"></textarea>
                            <button class="btn" onclick="markAbsentees()">Mark Absentees</button>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <h3>➕ Add Students</h3>
                    <div class="upload-area">
                        <h4>Excel Format</h4>
                        <p style="font-size: 13px; color: #666; margin-bottom: 20px;">
                            <strong>Required Format:</strong><br>
                            username, password, name, department, section, rollNumber<br>
                            <em>Example:</em><br>
                            student3, stu321, Student Three, CSE, A, CSE003
                        </p>
                        <div class="form-group">
                            <label>Upload Excel File</label>
                            <input type="file" id="studentsFile" accept=".xlsx, .xls">
                        </div>
                        <button class="btn" onclick="addStudents()">➕ Add Students</button>
                    </div>
                </div>

                <div class="card">
                    <h3>📋 Recent Uploads</h3>
                    <div id="recentUploadsContainer">
                        <p>Upload history will appear here</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

async function addStudents() {
    const fileInput = document.getElementById('studentsFile');
    const file = fileInput.files[0];

    if (!file) {
        showAlert('Please select a file', 'warning');
        return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const students = XLSX.utils.sheet_to_json(worksheet);
        console.log('Parsed students:', students);

        if (students.length === 0) {
            showAlert('The Excel file is empty', 'warning');
            return;
        }

        try {
            showAlert('⏳ Adding students...', 'info');
            const result = await API.addStudents(students);
            showAlert(`✅ ${result.message}`, 'success');
            fileInput.value = ''; // Clear the file input
            document.getElementById('departmentFilter').value = '';
            document.getElementById('sectionFilter').value = '';
            loadStudentsForAttendance(); // Refresh the student list
        } catch (error) {
            showAlert('❌ Error adding students: ' + error.message, 'error');
        }
    };
    reader.readAsArrayBuffer(file);
}

function displayStudentList(students) {
    console.log(JSON.stringify(students, null, 2));
    const container = document.getElementById('studentListContainer');
    const attendanceOptions = document.getElementById('attendanceOptions');
    const submitBtn = document.getElementById('submitAttendanceBtn');

    if (!students || students.length === 0) {
        container.innerHTML = '<p>No students found.</p>';
        attendanceOptions.style.display = 'none';
        submitBtn.style.display = 'none';
        return;
    }

    let html = '<table><thead><tr><th>Roll Number</th><th>Name</th><th>Department</th><th>Section</th><th>Action</th></tr></thead><tbody>';

    students.forEach(student => {
        const rollNumber = student.roll_number || student.RollNumber || student['roll number'];
        const name = student.name || student.Name;
        const department = student.department || student.Department;
        const section = student.section || student.Section;

        html += `<tr data-roll="${rollNumber}">
            <td>${rollNumber}</td>
            <td>${name}</td>
            <td>${department}</td>
            <td>${section}</td>
            <td>
                <button class="btn-attendance present" onclick="selectStatus(this, '${rollNumber}', 'present')">Present</button>
                <button class="btn-attendance absent" onclick="selectStatus(this, '${rollNumber}', 'absent')">Absent</button>
            </td>
        </tr>`;
    });

    html += '</tbody></table>';
    container.innerHTML = html;
    attendanceOptions.style.display = 'block';
    submitBtn.style.display = 'block';
}

async function loadStudentsForAttendance(department, section) {
    const dept = department || document.getElementById('departmentFilter').value;
    const sec = section || document.getElementById('sectionFilter').value;

    try {
        showAlert('⏳ Loading students...', 'info');
        const students = await API.getAllStudents(dept, sec);
        displayStudentList(students);
        showAlert(`✅ Loaded ${students.length} students`, 'success');
    } catch (error) {
        showAlert('❌ Error loading students: ' + error.message, 'error');
    }
}

function selectStatus(btn, rollNumber, status) {
    const row = btn.closest('tr');
    const buttons = row.querySelectorAll('.btn-attendance');
    buttons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    row.dataset.status = status;
}

async function submitAttendance() {
    const date = document.getElementById('attendanceDate').value;
    if (!date) {
        showAlert('Please select a date', 'warning');
        return;
    }

    const attendanceData = [];
    const rows = document.querySelectorAll('#studentListContainer tbody tr');
    let allMarked = true;

    rows.forEach(row => {
        const rollNumber = row.dataset.roll;
        const status = row.dataset.status;
        const department = row.cells[2].innerText;
        const section = row.cells[3].innerText;

        if (!status) {
            allMarked = false;
        }

        attendanceData.push({ roll_number: rollNumber, status: status, department: department, section: section });
    });

    if (!allMarked) {
        showAlert('Please mark attendance for all students', 'warning');
        return;
    }

    try {
        showAlert('⏳ Submitting attendance...', 'info');
        const result = await API.submitAttendance(date, attendanceData, currentUser.id);
        showAlert(`✅ ${result.message}`, 'success');
        document.getElementById('studentListContainer').innerHTML = '';
        document.getElementById('attendanceOptions').style.display = 'none';
        document.getElementById('submitAttendanceBtn').style.display = 'none';
    } catch (error) {
        showAlert('❌ Error submitting attendance: ' + error.message, 'error');
    }
}

async function markAllPresent() {
    const date = document.getElementById('attendanceDate').value;
    if (!date) {
        showAlert('Please select a date', 'warning');
        return;
    }

    const rows = document.querySelectorAll('#studentListContainer tbody tr');
    if (rows.length === 0) {
        showAlert('Please upload an Excel file first', 'warning');
        return;
    }

    if (!confirm('Are you sure you want to mark all students from the uploaded file as present?')) {
        return;
    }

    const attendanceData = [];
    rows.forEach(row => {
        const rollNumber = row.dataset.roll;
        const department = row.cells[2].innerText;
        const section = row.cells[3].innerText;
        attendanceData.push({ roll_number: rollNumber, status: 'present', department: department, section: section });
    });

    try {
        showAlert('⏳ Marking all students as present...', 'info');
        const result = await API.submitAttendance(date, attendanceData, currentUser.id);
        showAlert(`✅ ${result.message}`, 'success');
        document.getElementById('studentListContainer').innerHTML = '';
        document.getElementById('attendanceOptions').style.display = 'none';
        document.getElementById('submitAttendanceBtn').style.display = 'none';
    } catch (error) {
        showAlert('❌ Error: ' + error.message, 'error');
    }
}

async function markAbsentees() {
    const date = document.getElementById('attendanceDate').value;
    if (!date) {
        showAlert('Please select a date', 'warning');
        return;
    }

    const rows = document.querySelectorAll('#studentListContainer tbody tr');
    if (rows.length === 0) {
        showAlert('Please upload an Excel file first', 'warning');
        return;
    }

    const rollNumbers = document.getElementById('absenteeRollNumbers').value.trim();
    if (!rollNumbers) {
        showAlert('Please enter the roll numbers of absent students.', 'warning');
        return;
    }

    const absenteeRollNumbers = rollNumbers.split(',').map(r => r.trim().toUpperCase()).filter(r => r);

    if (absenteeRollNumbers.length === 0) {
        showAlert('Please enter valid roll numbers.', 'warning');
        return;
    }

    if (!confirm(`Are you sure you want to mark these ${absenteeRollNumbers.length} students as absent and the rest from the file as present?`)) {
        return;
    }

    const attendanceData = [];
    rows.forEach(row => {
        const rollNumber = row.dataset.roll.toUpperCase();
        const department = row.cells[2].innerText;
        const section = row.cells[3].innerText;
        const isAbsent = absenteeRollNumbers.includes(rollNumber);
        attendanceData.push({ roll_number: rollNumber, status: isAbsent ? 'absent' : 'present', department: department, section: section });
    });

    try {
        showAlert('⏳ Submitting attendance...', 'info');
        const result = await API.submitAttendance(date, attendanceData, currentUser.id);
        showAlert(`✅ ${result.message}`, 'success');
        document.getElementById('absenteeRollNumbers').value = '';
        document.getElementById('studentListContainer').innerHTML = '';
        document.getElementById('attendanceOptions').style.display = 'none';
        document.getElementById('submitAttendanceBtn').style.display = 'none';
    } catch (error) {
        showAlert('❌ Error: ' + error.message, 'error');
    }
}// Student Dashboard Functions

let attendanceChart = null;

function renderStudentDashboard() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container">
            <div class="header">
                <h1>🎓 Student Dashboard - ${currentUser.name}</h1>
                <button class="logout-btn" onclick="logout()">Logout</button>
            </div>
            <div class="dashboard">
                <div id="alertContainer"></div>
                
                <div class="stats-grid" id="statsGrid">
                    <div class="loading"></div> Loading statistics...
                </div>

                <div class="card">
                    <h3>📊 Attendance Overview</h3>
                    <div class="pie-chart">
                        <canvas id="attendanceChart"></canvas>
                    </div>
                </div>

                <div class="card">
                    <h3>📅 Monthly Average</h3>
                    <div id="monthlyAverageContainer">
                        <div class="loading"></div> Loading...
                    </div>
                </div>

                <div class="card">
                    <h3>📝 Attendance Records</h3>
                    <div id="recordsContainer">
                        <div class="loading"></div> Loading records...
                    </div>
                </div>
            </div>
        </div>
    `;

    loadStudentData();
}

async function loadStudentData() {
    try {
        const rollNumber = currentUser.rollNumber;

        // Load attendance data
        const attendanceData = await API.getStudentAttendance(rollNumber);
        displayStudentStats(attendanceData);
        displayAttendanceChart(attendanceData);
        displayAttendanceRecords(attendanceData.records);

        // Load monthly average
        const monthlyData = await API.getStudentMonthlyAverage(rollNumber);
        displayMonthlyAverage(monthlyData);

    } catch (error) {
        showAlert('Error loading data: ' + error.message, 'error');
    }
}

function displayStudentStats(data) {
    const container = document.getElementById('statsGrid');
    container.innerHTML = `
        <div class="stat-card">
            <h3>Total Classes</h3>
            <div class="value">${data.total}</div>
        </div>
        <div class="stat-card" style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%);">
            <h3>Present</h3>
            <div class="value">${data.present}</div>
        </div>
        <div class="stat-card" style="background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);">
            <h3>Absent</h3>
            <div class="value">${data.absent}</div>
        </div>
        <div class="stat-card" style="background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);">
            <h3>Attendance %</h3>
            <div class="value">${data.percentage}%</div>
        </div>
    `;
}

function displayAttendanceChart(data) {
    const ctx = document.getElementById('attendanceChart').getContext('2d');
    
    // Destroy existing chart if any
    if (attendanceChart) {
        attendanceChart.destroy();
    }

    attendanceChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Present', 'Absent'],
            datasets: [{
                data: [data.present, data.absent],
                backgroundColor: ['#28a745', '#dc3545'],
                borderWidth: 3,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 14,
                            family: "'Segoe UI', sans-serif"
                        },
                        padding: 20
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} days (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function displayMonthlyAverage(data) {
    const container = document.getElementById('monthlyAverageContainer');
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                       'July', 'August', 'September', 'October', 'November', 'December'];
    
    container.innerHTML = `
        <div class="stat-card" style="margin: 0;">
            <h3>${monthNames[data.month - 1]} ${data.year} - Attendance</h3>
            <div class="value">${data.percentage}%</div>
            <p style="margin-top: 10px; opacity: 0.9;">
                Present: ${data.present} / ${data.total} classes
            </p>
        </div>
    `;
}

function displayAttendanceRecords(records) {
    const container = document.getElementById('recordsContainer');
    
    if (!records || records.length === 0) {
        container.innerHTML = '<p>No attendance records found</p>';
        return;
    }

    // Show only last 10 records
    const recentRecords = records.slice(0, 10);

    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Department</th>
                    <th>Section</th>
                </tr>
            </thead>
            <tbody>
                ${recentRecords.map(r => `
                    <tr>
                        <td>${new Date(r.date).toLocaleDateString('en-IN', { 
                            day: '2-digit', 
                            month: 'short', 
                            year: 'numeric' 
                        })}</td>
                        <td>${new Date(r.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</td>
                        <td>
                            <span style="
                                padding: 4px 12px; 
                                border-radius: 12px; 
                                font-weight: 500;
                                background: ${r.status === 'present' ? '#d4edda' : '#f8d7da'};
                                color: ${r.status === 'present' ? '#155724' : '#721c24'};
                            ">
                                ${r.status === 'present' ? '✓ Present' : '✗ Absent'}
                            </span>
                        </td>
                        <td>${r.department}</td>
                        <td>${r.section}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        ${records.length > 10 ? `<p class="text-center mt-20" style="color: #666;">Showing 10 of ${records.length} records</p>` : ''}
    `;
}