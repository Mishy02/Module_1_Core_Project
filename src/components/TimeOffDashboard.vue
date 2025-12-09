<template>
  <div class="component">
    <div class="header">
      <h2>Attendance & Leave Management</h2>
      <div class="auth">
        <span v-if="isLoggedIn" class="welcome">Welcome, Admin!</span>
        <button class="btn btn-primary" @click="toggleLogin">{{ isLoggedIn?'Logout':'Login' }}</button>
      </div>
    </div>
    
    <div v-if="isLoggedIn">
      <div class="stats">
        <div class="stat">
          <div class="stat-value">{{ totalEmployees }}</div>
          <div class="stat-label">Total Employees</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ approvedRequests }}</div>
          <div class="stat-label">Approved Leave</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ pendingRequests }}</div>
          <div class="stat-label">Pending Leave</div>
        </div>
      </div>
      
      <div class="employee-cards">
        <div v-for="employee in attendanceData" :key="employee.employeeId" class="card">
          <div class="card-header">
            <strong>{{ employee.name }}</strong>
            <span class="employee-id">ID: {{ employee.employeeId }}</span>
          </div>
          <div class="card-body">
            <div class="attendance">
              <h4>Last 5 Days Attendance:</h4>
              <div v-for="day in employee.attendance" :key="day.date" class="day" :class="day.status.toLowerCase()">
                {{ formatDate(day.date) }}: {{ day.status }}
              </div>
            </div>
            <div class="leave">
              <h4>Leave Requests:</h4>
              <div v-for="leave in employee.leaveRequests" :key="leave.date" class="leave-item" :class="leave.status.toLowerCase()">
                {{ formatDate(leave.date) }} - {{ leave.reason }} ({{ leave.status }})
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="login-message">
      <h3>Please login to view attendance data</h3>
      <p>Use admin / password123</p>
    </div>
  </div>
</template>

<script>
import attendanceData from '../store/attendance.json'

export default {
  data() {
    return {
      isLoggedIn: true, 
      attendanceData: attendanceData.attendanceAndLeave
    }
  },
  computed: {
    totalEmployees() { return this.attendanceData.length },
    approvedRequests() {
      return this.attendanceData.reduce((total, emp) => {
        return total + emp.leaveRequests.filter(l => l.status === 'Approved').length
      }, 0)
    },
    pendingRequests() {
      return this.attendanceData.reduce((total, emp) => {
        return total + emp.leaveRequests.filter(l => l.status === 'Pending').length
      }, 0)
    }
  },
  methods: {
    toggleLogin() {
      if(this.isLoggedIn) {
        this.isLoggedIn = false
      } else {
        const username = prompt('Username:')
        const password = prompt('Password:')
        this.isLoggedIn = (username === 'admin' && password === 'password123')
      }
    },
    formatDate(dateStr) {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }
}
</script>

<style scoped>
.component { background:#1a1a2e; padding:1rem; border-radius:8px; }
.header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }
h2 { color:#b19cd9; }
.auth { display:flex; align-items:center; gap:1rem; }
.welcome { color:#b19cd9; }
.stats { display:flex; gap:2rem; margin:2rem 0; justify-content:center; }
.stat { text-align:center; min-width:120px; }
.stat-value { font-size:2rem; color:#b19cd9; font-weight:bold; }
.stat-label { color:#a0a0c0; font-size:0.9rem; }
.employee-cards { display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:1rem; margin-top:1rem; }
.card { background:#2d2d44; border-radius:8px; overflow:hidden; }
.card-header { background:#39395c; padding:1rem; display:flex; justify-content:space-between; }
.card-body { padding:1rem; }
.attendance, .leave { margin-bottom:1rem; }
.attendance h4, .leave h4 { color:#b19cd9; margin-bottom:0.5rem; font-size:0.9rem; }
.day, .leave-item { padding:0.25rem 0; font-size:0.85rem; }
.day.present { color:#4caf50; }
.day.absent { color:#f44336; }
.leave-item.approved { color:#4caf50; }
.leave-item.pending { color:#ffc107; }
.leave-item.denied { color:#f44336; }
.employee-id { color:#a0a0c0; font-size:0.8rem; }
.login-message { text-align:center; padding:3rem; }
.login-message h3 { color:#b19cd9; margin-bottom:1rem; }
.login-message p { color:#a0a0c0; }
</style>