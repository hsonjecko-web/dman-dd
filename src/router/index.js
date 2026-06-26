import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginPage.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/DashboardPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/customers',
    name: 'Customers',
    component: () => import('../views/CustomersPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/add-customer',
    name: 'AddCustomer',
    component: () => import('../views/AddCustomerPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/sales',
    name: 'Sales',
    component: () => import('../views/SalesPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/add-sale',
    name: 'AddSale',
    component: () => import('../views/AddSalePage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/installments',
    name: 'Installments',
    component: () => import('../views/InstallmentsPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/add-installment',
    name: 'AddInstallment',
    component: () => import('../views/AddInstallmentPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/due-today',
    name: 'DueToday',
    component: () => import('../views/DueTodayPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/incomplete-installments',
    name: 'IncompleteInstallments',
    component: () => import('../views/IncompleteInstallmentsPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/reports',
    name: 'Reports',
    component: () => import('../views/ReportsPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/daily-dues',
    name: 'DailyDues',
    component: () => import('../views/DailyDuesReport.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/daily-payments',
    name: 'DailyPayments',
    component: () => import('../views/DailyPaymentsReport.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/daily-sales',
    name: 'DailySales',
    component: () => import('../views/DailySalesReport.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/monthly-payments',
    name: 'MonthlyPayments',
    component: () => import('../views/MonthlyPaymentsReport.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/managers',
    name: 'Managers',
    component: () => import('../views/ManagersPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/create-manager',
    name: 'CreateManager',
    component: () => import('../views/CreateManagerPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/permissions-groups',
    name: 'PermissionsGroups',
    component: () => import('../views/PermissionsGroupsPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/create-group',
    name: 'CreateGroup',
    component: () => import('../views/CreateGroupPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/SettingsPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/archive',
    name: 'Archive',
    component: () => import('../views/ArchivePage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const loggedIn = localStorage.getItem('loggedIn') === 'true'
  if (to.meta.requiresAuth !== false && !loggedIn) {
    next('/login')
  } else if (to.path === '/login' && loggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router
