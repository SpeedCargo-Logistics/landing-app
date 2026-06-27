import { createApp } from 'vue'
import App from './App.vue'

import { createRouter, createMemoryHistory } from 'vue-router'
import PreviewPage from './pages/PreviewPage.vue'
import VerificationPage from './pages/VerificationPage.vue'
import ResetPasswordConfirmationPage from './pages/ResetPasswordConfirmationPage.vue'
import PriceDetailsPage from './pages/PriceDetailsPage.vue'

const routes = [
  { path: '/', component: PreviewPage },
  { path: '/confirm-reset-password', name: 'confirm-reset-password', component: ResetPasswordConfirmationPage },
  { path: '/verification', name: 'verification', component: VerificationPage },
  { path: '/price-docs', name: 'price-api-docs', component: PriceDetailsPage },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

createApp(App)
  .use(router)
  .component('VerificationPage', VerificationPage)
  .component('ResetPasswordConfirmationPage', ResetPasswordConfirmationPage)
  .mount('#app')
