// API Configuration
const API_BASE_URL = 'https://attendace-web-page-1.onrender.com/api';

// API Helper Functions
const API = {
    // Auth APIs
    async login(username, password) {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        return await this.handleResponse(response);
    },

    async register(userData) {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return await this.handleResponse(response);
    },

    // Admin APIs
    async getPendingFaculty() {
        const response = await fetch(`${API_BASE_URL}/admin/pending-faculty`);
        return await this.handleResponse(response);
    },

    async approveFaculty(facultyId) {
        const response = await fetch(`${API_BASE_URL}/admin/approve-faculty/${facultyId}`, {
            method: 'PUT'
        });
        return await this.handleResponse(response);
    },

    async deleteFaculty(facultyId) {
        const response = await fetch(`${API_BASE_URL}/admin/delete-faculty/${facultyId}`, {
            method: 'DELETE'
        });
        return await this.handleResponse(response);
    },

    async getDailyStats(date) {
        const url = date 
            ? `${API_BASE_URL}/admin/daily-stats?date=${date}`
            : `${API_BASE_URL}/admin/daily-stats`;
        const response = await fetch(url);
        return await this.handleResponse(response);
    },

    async getMonthlyStats(year, month) {
        let url = `${API_BASE_URL}/admin/monthly-stats`;
        const params = [];
        if (year) params.push(`year=${year}`);
        if (month) params.push(`month=${month}`);
        if (params.length > 0) url += '?' + params.join('&');
        
        const response = await fetch(url);
        return await this.handleResponse(response);
    },

    async getAllStudents(department, section) {
        let url = `${API_BASE_URL}/admin/students`;
        const params = [];
        if (department) params.push(`department=${department}`);
        if (section) params.push(`section=${section}`);
        if (params.length > 0) url += '?' + params.join('&');
        
        const response = await fetch(url);
        return await this.handleResponse(response);
    },

    async getAttendanceLog() {
        const response = await fetch(`${API_BASE_URL}/admin/attendance-log`);
        return await this.handleResponse(response);
    },

    async getSectionAttendance(department, section, date) {
        const response = await fetch(`${API_BASE_URL}/admin/section-attendance?department=${department}&section=${section}&date=${date}`);
        return await this.handleResponse(response);
    },

    // Faculty APIs
    async uploadAttendanceCSV(date, csvData, facultyId) {
        const response = await fetch(`${API_BASE_URL}/faculty/upload-attendance-csv`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date, csvData, facultyId })
        });
        return await this.handleResponse(response);
    },

    async uploadAttendanceFile(formData) {
        const response = await fetch(`${API_BASE_URL}/faculty/upload-attendance-file`, {
            method: 'POST',
            body: formData // FormData already has correct content-type
        });
        return await this.handleResponse(response);
    },

    async getAttendanceHistory(filters) {
        let url = `${API_BASE_URL}/faculty/attendance-history`;
        const params = [];
        if (filters.department) params.push(`department=${filters.department}`);
        if (filters.section) params.push(`section=${filters.section}`);
        if (filters.startDate) params.push(`startDate=${filters.startDate}`);
        if (filters.endDate) params.push(`endDate=${filters.endDate}`);
        if (params.length > 0) url += '?' + params.join('&');
        
        const response = await fetch(url);
        return await this.handleResponse(response);
    },

    async submitAttendance(date, attendanceData, facultyId) {
        const response = await fetch(`${API_BASE_URL}/faculty/submit-attendance`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date, attendanceData, facultyId })
        });
        return await this.handleResponse(response);
    },

    // Student APIs
    async getStudentAttendance(rollNumber) {
        const response = await fetch(`${API_BASE_URL}/student/attendance/${rollNumber}`);
        return await this.handleResponse(response);
    },

    async getStudentMonthlyAverage(rollNumber, year, month) {
        let url = `${API_BASE_URL}/student/monthly-average/${rollNumber}`;
        const params = [];
        if (year) params.push(`year=${year}`);
        if (month) params.push(`month=${month}`);
        if (params.length > 0) url += '?' + params.join('&');
        
        const response = await fetch(url);
        return await this.handleResponse(response);
    },

    async getStudentInfo(rollNumber) {
        const response = await fetch(`${API_BASE_URL}/student/info/${rollNumber}`);
        return await this.handleResponse(response);
    },

    async addStudents(students) {
        const response = await fetch(`${API_BASE_URL}/faculty/add-students`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ students })
        });
        return await this.handleResponse(response);
    },

    // Health check
    async healthCheck() {
        const response = await fetch(`${API_BASE_URL}/health`);
        return await this.handleResponse(response);
    },

    // Response handler
    async handleResponse(response) {
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }
        return data;
    }
};