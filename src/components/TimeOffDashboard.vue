<template>
  <div class="component">
    <div class="header">
      <h2>Time Off Dashboard</h2>
      <button class="btn btn-primary" @click="toggleLogin">
        {{ isLoggedIn ? 'Logout' : 'Login' }}
      </button>
    </div>
    
    <div v-if="isLoggedIn">
      <div class="stats">
        <div class="stat">
          <div class="stat-value">{{ timeOffs.length }}</div>
          <div class="stat-label">Total Requests</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ approvedCount }}</div>
          <div class="stat-label">Approved</div>
        </div>
        <div class="stat">
          <div class="stat-value">{{ pendingCount }}</div>
          <div class="stat-label">Pending</div>
        </div>
      </div>
      
      <div class="requests">
        <div v-for="req in timeOffs" :key="req.id" class="request" :class="req.status">
          <div class="req-info">
            <strong>{{ req.name }}</strong> ({{ req.department }})
            <div class="req-details">{{ req.days }} days - {{ req.reason }}</div>
          </div>
          <span class="req-status">{{ req.status }}</span>
        </div>
      </div>
    </div>
    
    <div v-else class="login-message">
      <h3>Please login to view dashboard</h3>
      <p>Use admin / password123</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isLoggedIn: true,
      timeOffs: [
        {id:1, name:'Sibongile Nkosi', department:'Development', days:5, reason:'Vacation', status:'approved'},
        {id:2, name:'Lungile Moyo', department:'HR', days:3, reason:'Sick Leave', status:'pending'},
        {id:3, name:'Thabo Molefe', department:'QA', days:7, reason:'Family Event', status:'approved'},
        {id:4, name:'Keshav Naidoo', department:'Sales', days:2, reason:'Doctor', status:'approved'},
        {id:5, name:'Zanele Khumalo', department:'Marketing', days:10, reason:'Holiday', status:'pending'},
        {id:6, name:'Sipho Zulu', department:'Design', days:4, reason:'Personal', status:'approved'},
        {id:7, name:'Naledi Moeketsi', department:'IT', days:1, reason:'Emergency', status:'approved'},
        {id:8, name:'Farai Gumbo', department:'Marketing', days:6, reason:'Training', status:'denied'},
        {id:9, name:'Karabo Dlamini', department:'Finance', days:3, reason:'Medical', status:'approved'},
        {id:10, name:'Fatima Patel', department:'Support', days:8, reason:'Maternity', status:'pending'}
      ]
    }
  },
  computed: {
    approvedCount() { return this.timeOffs.filter(r => r.status === 'approved').length },
    pendingCount() { return this.timeOffs.filter(r => r.status === 'pending').length }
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
    }
  }
}
</script>

<style scoped>
.component { background:#1a1a2e; padding:1rem; border-radius:8px; }
.header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }
h2 { color:#b19cd9; }
.stats { display:flex; gap:2rem; margin:2rem 0; justify-content:center; }
.stat { text-align:center; min-width:100px; }
.stat-value { font-size:2rem; color:#b19cd9; font-weight:bold; }
.stat-label { color:#a0a0c0; font-size:0.9rem; }
.requests { margin-top:1rem; }
.request { padding:1rem; margin:0.5rem 0; border-radius:4px; display:flex; justify-content:space-between; align-items:center; }
.request.approved { background:rgba(76,175,80,0.2); color:#4caf50; }
.request.pending { background:rgba(255,193,7,0.2); color:#ffc107; }
.request.denied { background:rgba(244,67,54,0.2); color:#f44336; }
.req-details { font-size:0.85rem; color:#a0a0c0; margin-top:0.25rem; }
.req-status { font-weight:bold; text-transform:uppercase; }
.login-message { text-align:center; padding:2rem; color:#a0a0c0; }
.login-message h3 { color:#b19cd9; margin-bottom:1rem; }
</style>