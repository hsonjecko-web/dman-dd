import { ref } from 'vue'

const customers = ref(JSON.parse(localStorage.getItem('customers') || '[]'))
const sales = ref(JSON.parse(localStorage.getItem('sales') || '[]'))
const installments = ref(JSON.parse(localStorage.getItem('installments') || '[]'))
const managers = ref(JSON.parse(localStorage.getItem('managers') || '[]'))
const groups = ref(JSON.parse(localStorage.getItem('permissionGroups') || '[]'))

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data.value))
}

export function useData() {
  // Customers
  function addCustomer(customer) {
    customer.id = Date.now().toString()
    customer.createdAt = new Date().toISOString()
    customers.value.push(customer)
    save('customers', customers)
    return customer
  }

  function updateCustomer(id, data) {
    const idx = customers.value.findIndex(c => c.id === id)
    if (idx !== -1) {
      customers.value[idx] = { ...customers.value[idx], ...data }
      save('customers', customers)
      return true
    }
    return false
  }

  function deleteCustomer(id) {
    customers.value = customers.value.filter(c => c.id !== id)
    save('customers', customers)
  }

  function getCustomer(id) {
    return customers.value.find(c => c.id === id)
  }

  // Sales
  function addSale(sale) {
    sale.id = Date.now().toString()
    sale.createdAt = new Date().toISOString()
    sales.value.push(sale)
    save('sales', sales)
    return sale
  }

  function deleteSale(id) {
    sales.value = sales.value.filter(s => s.id !== id)
    save('sales', sales)
  }

  function getSale(id) {
    return sales.value.find(s => s.id === id)
  }

  // Installments
  function addInstallment(inst) {
    inst.id = Date.now().toString()
    inst.createdAt = new Date().toISOString()
    inst.status = inst.status || 'pending'
    installments.value.push(inst)
    save('installments', installments)
    return inst
  }

  function updateInstallment(id, data) {
    const idx = installments.value.findIndex(i => i.id === id)
    if (idx !== -1) {
      installments.value[idx] = { ...installments.value[idx], ...data }
      save('installments', installments)
      return true
    }
    return false
  }

  function deleteInstallment(id) {
    installments.value = installments.value.filter(i => i.id !== id)
    save('installments', installments)
  }

  function getInstallment(id) {
    return installments.value.find(i => i.id === id)
  }

  // Managers
  function addManager(manager) {
    manager.id = Date.now().toString()
    manager.createdAt = new Date().toISOString()
    managers.value.push(manager)
    save('managers', managers)
    return manager
  }

  function deleteManager(id) {
    managers.value = managers.value.filter(m => m.id !== id)
    save('managers', managers)
  }

  // Permission Groups
  function addGroup(group) {
    group.id = Date.now().toString()
    group.createdAt = new Date().toISOString()
    groups.value.push(group)
    save('permissionGroups', groups)
    return group
  }

  function deleteGroup(id) {
    groups.value = groups.value.filter(g => g.id !== id)
    save('permissionGroups', groups)
  }

  // Helpers
  function getCustomersForSale(saleId) {
    return installments.value.filter(i => i.saleId === saleId)
  }

  function getTodayInstallments() {
    const today = new Date().toISOString().split('T')[0]
    return installments.value.filter(i => i.dueDate === today && i.status !== 'paid')
  }

  function getIncompleteInstallments() {
    return installments.value.filter(i => i.status !== 'paid')
  }

  return {
    customers, sales, installments, managers, groups,
    addCustomer, updateCustomer, deleteCustomer, getCustomer,
    addSale, deleteSale, getSale,
    addInstallment, updateInstallment, deleteInstallment, getInstallment,
    addManager, deleteManager,
    addGroup, deleteGroup,
    getCustomersForSale, getTodayInstallments, getIncompleteInstallments
  }
}
