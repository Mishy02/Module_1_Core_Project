<template>
  <div id="app">
    <nav>
      <h1>ModernTech HR System</h1>
      <div class="nav-links">
        <button @click="tab='employees'" :class="{active:tab==='employees'}">Employees</button>
        <button @click="tab='payroll'" :class="{active:tab==='payroll'}">Payroll</button>
        <button @click="tab='timeoff'" :class="{active:tab==='timeoff'}">Time Off</button>
      </div>
    </nav>
    
    <main>
      <EmployeeManagement v-if="tab==='employees'"/>
      <PayrollAttendance v-if="tab==='payroll'"/>
      <TimeOffDashboard v-if="tab==='timeoff'"/>
    </main>
  </div>
</template>

<script>
import EmployeeManagement from './components/EmployeeManagement.vue'
import PayrollAttendance from './components/PayrollAttendance.vue'
import TimeOffDashboard from './components/TimeOffDashboard.vue'

export default {
  name: 'App',
  components: { EmployeeManagement, PayrollAttendance, TimeOffDashboard },
  data() { return { tab: 'employees' } }
}
</script>

<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { background:#0f0f1a; color:#e6e6ff; font-family:Arial; }
#app { min-height:100vh; }
nav { background:#1a1a2e; padding:1rem; display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #b19cd9; }
nav h1 { color:#b19cd9; font-size:1.3rem; }
.nav-links button { background:none; border:none; color:#a0a0c0; padding:0.5rem 1rem; margin-left:0.5rem; cursor:pointer; border-radius:4px; }
.nav-links button.active { background:#b19cd9; color:#1a1a2e; }
main { padding:1rem; }
.btn { padding:0.5rem 1rem; border:none; border-radius:4px; cursor:pointer; font-weight:bold; }
.btn-primary { background:#b19cd9; color:#1a1a2e; }
.btn-secondary { background:#4a4a6d; color:white; }
.form-control { width:100%; padding:0.5rem; background:#2d2d44; border:1px solid #4a4a6d; color:white; border-radius:4px; margin:0.5rem 0; }
</style>