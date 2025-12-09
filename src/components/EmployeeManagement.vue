<template>
  <div class="component">
    <div class="header">
      <h2>Employees ({{ employees.length }})</h2>
      <button class="btn btn-primary" @click="showForm=true">Add Employee</button>
    </div>
    
    <table class="table">
      <thead><tr><th>Name</th><th>Position</th><th>Department</th><th>Salary (ZAR)</th><th>Actions</th></tr></thead>
      <tbody>
        <tr v-for="emp in employees" :key="emp.id">
          <td>{{ emp.name }}</td>
          <td>{{ emp.position }}</td>
          <td>{{ emp.department }}</td>
          <td>R{{ formatRand(emp.salary) }}</td>
          <td>
            <button @click="editEmployee(emp)" class="btn btn-secondary">Edit</button>
            <button @click="deleteEmployee(emp.id)" class="btn btn-secondary">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div v-if="showForm" class="modal">
      <div class="modal-content">
        <h3>Add Employee</h3>
        <input v-model="newEmployee.name" placeholder="Name" class="form-control">
        <input v-model="newEmployee.position" placeholder="Position" class="form-control">
        <select v-model="newEmployee.department" class="form-control">
          <option>Development</option><option>HR</option><option>QA</option><option>Sales</option>
          <option>Marketing</option><option>IT</option><option>Finance</option><option>Support</option>
        </select>
        <input v-model.number="newEmployee.salary" placeholder="Salary (ZAR)" type="number" class="form-control">
        <div class="modal-actions">
          <button @click="showForm=false" class="btn btn-secondary">Cancel</button>
          <button @click="saveEmployee" class="btn btn-primary">Save</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
const USD_TO_ZAR = 18
export default {
  data() {
    return {
      employees: [
        {id:1, name:'Sibongile Nkosi', position:'Software Engineer', department:'Development', salary:70000*USD_TO_ZAR},
        {id:2, name:'Lungile Moyo', position:'HR Manager', department:'HR', salary:80000*USD_TO_ZAR},
        {id:3, name:'Thabo Molefe', position:'QA Analyst', department:'QA', salary:55000*USD_TO_ZAR},
        {id:4, name:'Keshav Naidoo', position:'Sales Rep', department:'Sales', salary:60000*USD_TO_ZAR},
        {id:5, name:'Zanele Khumalo', position:'Marketing Spec', department:'Marketing', salary:58000*USD_TO_ZAR},
        {id:6, name:'Sipho Zulu', position:'UI/UX Designer', department:'Design', salary:65000*USD_TO_ZAR},
        {id:7, name:'Naledi Moeketsi', position:'DevOps Engineer', department:'IT', salary:72000*USD_TO_ZAR},
        {id:8, name:'Farai Gumbo', position:'Content Strategist', department:'Marketing', salary:56000*USD_TO_ZAR},
        {id:9, name:'Karabo Dlamini', position:'Accountant', department:'Finance', salary:62000*USD_TO_ZAR},
        {id:10, name:'Fatima Patel', position:'Support Lead', department:'Support', salary:58000*USD_TO_ZAR}
      ],
      showForm: false,
      newEmployee: {name:'', position:'', department:'Development', salary:0}
    }
  },
  methods: {
    formatRand(amount) { return amount.toLocaleString('en-ZA') },
    saveEmployee() {
      this.employees.push({id:this.employees.length+1, ...this.newEmployee})
      this.showForm=false
      this.newEmployee={name:'', position:'', department:'Development', salary:0}
    },
    editEmployee(emp) {
      const newSalary = prompt(`Edit salary for ${emp.name}:`, emp.salary/USD_TO_ZAR)
      if(newSalary) emp.salary = parseInt(newSalary)*USD_TO_ZAR
    },
    deleteEmployee(id) {
      if(confirm('Delete employee?')) this.employees=this.employees.filter(e=>e.id!==id)
    }
  }
}
</script>

<style scoped>
.component { background:#1a1a2e; padding:1rem; border-radius:8px; }
.header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }
h2 { color:#b19cd9; }
.table { width:100%; background:#2d2d44; border-collapse:collapse; font-size:0.9rem; }
.table th { background:#39395c; padding:0.75rem; color:#b19cd9; text-align:left; }
.table td { padding:0.75rem; border-top:1px solid #4a4a6d; }
.btn { padding:0.25rem 0.5rem; border:none; border-radius:4px; cursor:pointer; margin:0 0.25rem; }
.btn-primary { background:#b19cd9; color:#1a1a2e; }
.btn-secondary { background:#4a4a6d; color:white; }
.modal { position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; }
.modal-content { background:#2d2d44; padding:1.5rem; border-radius:8px; min-width:300px; }
.form-control { width:100%; padding:0.5rem; background:#1a1a2e; border:1px solid #4a4a6d; color:white; border-radius:4px; margin:0.5rem 0; }
.modal-actions { display:flex; justify-content:flex-end; gap:1rem; margin-top:1rem; }
</style>