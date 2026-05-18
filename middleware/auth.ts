// middleware/auth.ts
export default defineNuxtRouteMiddleware((to) => {
  if (!to.path.startsWith('/admin')) return
  if (to.path === '/admin/login') return

  const adminStore = useAdminStore()
  if (!adminStore.isLoggedIn) {
    return navigateTo('/admin/login')
  }
})
