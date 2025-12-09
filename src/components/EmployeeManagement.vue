<template>
  <div class="component">
    <div class="header">
      <h2>Employee Management ({{ employees.length }})</h2>
      <button class="btn btn-primary" @click="showForm=true">Add Employee</button>
    </div>
    
    <table class="table">
      <thead><tr><th>Name</th><th>Position</th><th>Department</th><th>Salary</th><th>Contact</th><th>Actions</th></tr></thead>
      <tbody>
        <tr v-for="emp in employees" :key="emp.employeeId">
          <td>{{ emp.name }}</td>
          <td>{{ emp.position }}</td>
          <td>{{ emp.department }}</td>
          <td>${{ emp.salary.toLocaleString() }}</td>
          <td>{{ emp.contact }}</td>
          <td>
            <button class="btn btn-secondary" @click="viewDetails(emp)">View</button>
            <button class="btn btn-secondary" @click="editEmployee(emp)">Edit</button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div v-if="selectedEmployee" class="modal">
      <div class="modal-content">
        <h3>Employee Details</h3>
        <p><strong>Name:</strong> {{ selectedEmployee.name }}</p>
        <p><strong>Position:</strong> {{ selectedEmployee.position }}</p>
        <p><strong>Department:</strong> {{ selectedEmployee.department }}</p>
        <p><strong>Employment History:</strong> {{ selectedEmployee.employmentHistory }}</p>
        <button @click="selectedEmployee=null" class="btn btn-primary">Close</button>
      </div>
    </div>
  </div>
</template>

<script>
import employeeData from '../store/employee_info.json'

export default {
  data() {
    return {
      employees: employeeData.employeeInformation,
      selectedEmployee: null
    }
  },
  methods: {
    viewDetails(emp) {
      this.selectedEmployee = emp
    },
    editEmployee(emp) {
      const newSalary = prompt(`Edit salary for ${emp.name}:`, emp.salary)
      if(newSalary) emp.salary = parseInt(newSalary)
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
.modal { position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; }
.modal-content { background:#2d2d44; padding:1.5rem; border-radius:8px; min-width:400px; }
.modal-content p { margin:0.5rem 0; }
</style>