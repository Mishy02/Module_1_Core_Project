<template>
  <div class="component">
    <div class="header">
      <h2>Payroll Management</h2>
      <button class="btn btn-primary" @click="downloadAll()">Download All Payslips</button>
    </div>
    
    <table class="table">
      <thead><tr><th>Employee</th><th>Hours</th><th>Overtime</th><th>Net Pay (ZAR)</th><th>Payslip</th></tr></thead>
      <tbody>
        <tr v-for="record in payrolls" :key="record.id">
          <td>{{ record.name }}</td>
          <td>{{ record.hours }}</td>
          <td>{{ record.overtime }}h</td>
          <td>R{{ formatRand(record.netPay) }}</td>
          <td>
            <button @click="downloadPayslip(record)" class="btn btn-download">
              <i class="bi bi-download"></i> Download
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div class="summary">
      <p><strong>Total Monthly Payroll:</strong> R{{ formatRand(totalPayroll) }}</p>
      <p><strong>Average Salary:</strong> R{{ formatRand(averageSalary) }}</p>
      <p><strong>Total Employees:</strong> {{ payrolls.length }}</p>
    </div>
    
    <div v-if="showPayslip" class="modal">
      <div class="modal-content">
        <h3>Payslip Preview</h3>
        <div class="payslip">
          <h4>ModernTech Solutions</h4>
          <p><strong>Employee:</strong> {{ currentPayslip.name }}</p>
          <p><strong>Net Monthly Pay:</strong> R{{ formatRand(currentPayslip.netPay) }}</p>
          <p><strong>Date:</strong> {{ currentPayslip.date }}</p>
        </div>
        <div class="modal-actions">
          <button @click="showPayslip=false" class="btn btn-secondary">Close</button>
          <button @click="printPayslip()" class="btn btn-primary">Print</button>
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
      payrolls: [
        {id:1, name:'Sibongile Nkosi', hours:160, overtime:10, netPay:5500*USD_TO_ZAR},
        {id:2, name:'Lungile Moyo', hours:160, overtime:5, netPay:4500*USD_TO_ZAR},
        {id:3, name:'Thabo Molefe', hours:160, overtime:2, netPay:4200*USD_TO_ZAR},
        {id:4, name:'Keshav Naidoo', hours:160, overtime:8, netPay:3800*USD_TO_ZAR},
        {id:5, name:'Zanele Khumalo', hours:160, overtime:15, netPay:5200*USD_TO_ZAR},
        {id:6, name:'Sipho Zulu', hours:160, overtime:6, netPay:4100*USD_TO_ZAR},
        {id:7, name:'Naledi Moeketsi', hours:160, overtime:12, netPay:4800*USD_TO_ZAR},
        {id:8, name:'Farai Gumbo', hours:160, overtime:3, netPay:3500*USD_TO_ZAR},
        {id:9, name:'Karabo Dlamini', hours:160, overtime:7, netPay:3900*USD_TO_ZAR},
        {id:10, name:'Fatima Patel', hours:160, overtime:4, netPay:4600*USD_TO_ZAR}
      ],
      showPayslip: false,
      currentPayslip: {}
    }
  },
  computed: {
    totalPayroll() { return this.payrolls.reduce((sum, p) => sum + p.netPay, 0) },
    averageSalary() { return Math.round(this.totalPayroll / this.payrolls.length) }
  },
  methods: {
    formatRand(amount) { return amount.toLocaleString('en-ZA', {minimumFractionDigits:2}) },
    
    downloadAll() {
      alert(`Downloading ${this.payrolls.length} payslips as ZIP!`)
    },
    
    downloadPayslip(record) {
      const payslipContent = `
        MODERNTECH SOLUTIONS - PAYSLIP
        ------------------------------
        Employee: ${record.name}
        Date: ${new Date().toLocaleDateString()}
        Hours Worked: ${record.hours}
        Overtime: ${record.overtime} hours
        Net Pay: R${this.formatRand(record.netPay)}
        
        Currency: South African Rand (ZAR)
        * 1 USD ≈ 18 ZAR
        
        This is an official payslip.
      `
      
      const blob = new Blob([payslipContent], { type: 'text/plain' })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Payslip_${record.name.replace(/\s+/g, '_')}.txt`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
      
      this.currentPayslip = {
        name: record.name,
        netPay: record.netPay,
        date: new Date().toLocaleDateString()
      }
      this.showPayslip = true
    },
    
    printPayslip() {
      const printWindow = window.open('', '_blank')
      printWindow.document.write(`
        <html><head><title>Payslip - ${this.currentPayslip.name}</title></head>
        <body style="font-family:Arial; padding:20px;">
          <h2>ModernTech Solutions</h2>
          <h3>PAYSLIP</h3>
          <p><strong>Employee:</strong> ${this.currentPayslip.name}</p>
          <p><strong>Net Pay:</strong> R${this.formatRand(this.currentPayslip.netPay)}</p>
          <p><strong>Date:</strong> ${this.currentPayslip.date}</p>
          <p><strong>Currency:</strong> South African Rand (ZAR)</p>
        </body></html>
      `)
      printWindow.document.close()
      printWindow.print()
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
.btn { padding:0.25rem 0.75rem; border:none; border-radius:4px; cursor:pointer; font-weight:bold; }
.btn-primary { background:#b19cd9; color:#1a1a2e; }
.btn-download { background:#4caf50; color:white; }
.summary { background:#2d2d44; padding:1rem; border-radius:4px; }
.summary p { margin:0.5rem 0; color:#a0a0c0; }
.modal { position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; }
.modal-content { background:#2d2d44; padding:1.5rem; border-radius:8px; min-width:300px; }
.payslip { background:white; color:#333; padding:1rem; border-radius:4px; margin:1rem 0; }
.modal-actions { display:flex; justify-content:flex-end; gap:1rem; margin-top:1rem; }
</style>