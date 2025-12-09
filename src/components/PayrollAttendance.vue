<template>
  <div class="component">
    <div class="header">
      <h2>Payroll Management</h2>
      <button class="btn btn-primary" @click="generatePayslips()">Generate Payslips</button>
    </div>
    
    <table class="table">
      <thead><tr><th>Employee</th><th>Hours Worked</th><th>Leave Deductions</th><th>Final Salary</th><th>Monthly</th><th>Actions</th></tr></thead>
      <tbody>
        <tr v-for="record in payrollData" :key="record.employeeId">
          <td>{{ getEmployeeName(record.employeeId) }}</td>
          <td>{{ record.hoursWorked }}</td>
          <td>{{ record.leaveDeductions }} hours</td>
          <td>${{ record.finalSalary.toLocaleString() }}</td>
          <td>${{ Math.round(record.finalSalary/12).toLocaleString() }}</td>
          <td>
            <button class="btn btn-secondary" @click="viewPayslip(record)">View</button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div class="summary">
      <h3>Payroll Summary</h3>
      <p>Total Employees: {{ payrollData.length }}</p>
      <p>Total Annual Payroll: ${{ totalAnnualPayroll.toLocaleString() }}</p>
      <p>Average Annual Salary: ${{ averageSalary.toLocaleString() }}</p>
      <p>Total Monthly Payroll: ${{ totalMonthlyPayroll.toLocaleString() }}</p>
    </div>
  </div>
</template>

<script>
import payrollData from '../store/payroll_data.json'
import employeeData from '../store/employee_info.json'

export default {
  data() {
    return {
      payrollData: payrollData.payrollData,
      employees: employeeData.employeeInformation
    }
  },
  computed: {
    totalAnnualPayroll() {
      return this.payrollData.reduce((sum, p) => sum + p.finalSalary, 0)
    },
    averageSalary() {
      return Math.round(this.totalAnnualPayroll / this.payrollData.length)
    },
    totalMonthlyPayroll() {
      return Math.round(this.totalAnnualPayroll / 12)
    }
  },
  methods: {
    getEmployeeName(employeeId) {
      const emp = this.employees.find(e => e.employeeId === employeeId)
      return emp ? emp.name : `Employee ${employeeId}`
    },
    generatePayslips() {
      alert(`Generated ${this.payrollData.length} payslips!\nTotal Monthly: $${this.totalMonthlyPayroll.toLocaleString()}`)
    },
    viewPayslip(record) {
      const emp = this.employees.find(e => e.employeeId === record.employeeId)
      alert(`Payslip for ${emp.name}:\n\nAnnual: $${record.finalSalary}\nMonthly: $${Math.round(record.finalSalary/12)}\nDeductions: ${record.leaveDeductions} hours`)
    }
  }
}
</script>

<style scoped>
.component { background:#1a1a2e; padding:1rem; border-radius:8px; }
.header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }
h2 { color:#b19cd9; }
.table { width:100%; background:#2d2d44; border-collapse:collapse; font-size:0.9rem; margin-bottom:1rem; }
.table th { background:#39395c; padding:0.75rem; color:#b19cd9; text-align:left; }
.table td { padding:0.75rem; border-top:1px solid #4a4a6d; }
.summary { background:#2d2d44; padding:1rem; border-radius:4px; }
.summary h3 { color:#b19cd9; margin-bottom:1rem; }
.summary p { margin:0.5rem 0; color:#a0a0c0; }
</style>