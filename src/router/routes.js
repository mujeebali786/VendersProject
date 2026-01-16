const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'practice', component: () => import('pages/PracticePage.vue') },
      { path: 'invoices', component: () => import('pages/InvoicesPage.vue') },
    ]
  },
  {
    path: '/dashboard',
    component: () => import('layouts/DashBoard.vue'),
    children: [
      { path: 'index', component: () => import('pages/IndexPage.vue') },
      { path: 'practice', component: () => import('pages/PracticePage.vue') },
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
