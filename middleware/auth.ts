// middleware/auth.ts
export default defineNuxtRouteMiddleware((to) => {
  if (!to.path.startsWith('/admin')) return
  if (to.path === '/admin/login') return

  if (import.meta.server) {
    const cookie = useCookie('jwt')
    if (!cookie.value) return navigateTo('/admin/login')
    return
  }

  const adminStore = useAdminStore()
  if (!adminStore.isLoggedIn) {
    return navigateTo('/admin/login')
  }
})
