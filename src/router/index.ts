import { createRouter, createWebHistory } from "vue-router";
import { appTitle } from "@/helpers";
import { allRoutes } from "@/router/routes";
import { useAuthStore } from "@/stores/auth";
import tokenService from "@/services/tokenService";
import apiClient from "@/plugins/axios";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: allRoutes,
});

// set page title
router.beforeEach((to, from, next) => {
  const label = to.meta.label;
  if (label) {
    document.title = label + " | " + appTitle;
  } else {
    document.title = appTitle;
  }
  next();
});

// auth
router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some((route) => route.meta.requiresAuth);

  const requiredPermissions: string[] = [];
  to.matched.forEach((route) => {
    const routePermissions = route.meta?.permissions as string[] | undefined;
    if (routePermissions && routePermissions.length > 0) {
      requiredPermissions.push(...routePermissions);
    }
  });

  if (!requiresAuth) {
    return next();
  }

  const useAuth = useAuthStore();
  const isAuthenticated = useAuth.isAuthenticated();

  if (!isAuthenticated) {
    return redirectToLogin();
  }

  if (requiredPermissions.length > 0) {
    if (!tokenService.arePermissionsLoaded()) {
      await tokenService.ensurePermissionsLoaded(apiClient);
    }

    await tokenService.waitForPermissions();

    const uniquePermissions = [...new Set(requiredPermissions)];
    const hasPermission = uniquePermissions.every((perm) =>
      tokenService.hasPermission(perm)
    );
  }

  return next();

  function redirectToLogin() {
    next({ name: "auth.login", query: { redirectedFrom: to.fullPath } });
  }
});

export default router;
