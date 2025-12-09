<template>
  <div id="app">
    <div v-if="!isLoggedIn" class="login-screen">
      <div class="login-card">
        <h1><i class="bi bi-building"></i> ModernTech HR</h1>
        <input v-model="username" placeholder="Username" class="form-control">
        <input v-model="password" type="password" placeholder="Password" class="form-control">
        <button @click="login" class="btn btn-primary">Login</button>
        <p class="demo">Demo: admin / password123</p>
      </div>
    </div>
    
    <div v-else class="main-app">
      <nav>
        <h2>ModernTech HR</h2>
        <div class="nav-links">
          <button @click="tab='employees'" :class="{active:tab==='employees'}">Employees</button>
          <button @click="tab='payroll'" :class="{active:tab==='payroll'}">Payroll</button>
          <button @click="tab='timeoff'" :class="{active:tab==='timeoff'}">Time Off</button>
          <button @click="logout" class="btn-logout">Logout</button>
        </div>
      </nav>
      
      <main>
        <EmployeeManagement v-if="tab==='employees'"/>
        <PayrollAttendance v-if="tab==='payroll'"/>
        <TimeOffDashboard v-if="tab==='timeoff'"/>
      </main>
    </div>
  </div>
</template>

<script>
import EmployeeManagement from './components/EmployeeManagement.vue'
import PayrollAttendance from './components/PayrollAttendance.vue'
import TimeOffDashboard from './components/TimeOffDashboard.vue'

export default {
  name: 'App',
  components: { EmployeeManagement, PayrollAttendance, TimeOffDashboard },
  data() { 
    return { 
      isLoggedIn: false,
      tab: 'employees',
      username: '',
      password: ''
    } 
  },
  methods: {
    login() {
      if((this.username === 'admin' && this.password === 'password123')) {
        this.isLoggedIn = true
      } else alert('Use: admin / password123')
    },
    logout() {
      this.isLoggedIn = false
      this.tab = 'employees'
    }
  }
}
</script>

<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { background:#0f0f1a; color:#e6e6ff; font-family:Arial; }
.login-screen { min-height:100vh; display:flex; align-items:center; justify-content:center; background:#1a1a2e; }
.login-card { background:#2d2d44; padding:2rem; border-radius:12px; width:90%; max-width:400px; text-align:center; }
.login-card h1 { color:#b19cd9; margin-bottom:1.5rem; }
.form-control { width:100%; padding:0.75rem; background:#1a1a2e; border:1px solid #4a4a6d; color:white; border-radius:8px; margin-bottom:1rem; }
.btn-primary { width:100%; padding:0.75rem; background:#b19cd9; color:#1a1a2e; border:none; border-radius:8px; font-weight:bold; cursor:pointer; }
.demo { margin-top:1rem; color:#a0a0c0; font-size:0.9rem; }
nav { background:#1a1a2e; padding:1rem; display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #b19cd9; }
.nav-links { display:flex; gap:0.5rem; }
.nav-links button { background:none; border:none; color:#a0a0c0; padding:0.5rem 1rem; cursor:pointer; border-radius:4px; }
.nav-links button.active { background:#b19cd9; color:#1a1a2e; }
.btn-logout { background:#f44336; color:white; border:none; padding:0.5rem 1rem; border-radius:4px; cursor:pointer; }
main { padding:1rem; }
</style>