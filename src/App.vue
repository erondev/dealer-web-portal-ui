<template>
  <RouterView />
  <template>
    <div>
      <router-view />
      <b-modal
        v-model="isWarningActive"
        title="Inactivity warning"
        header-class="bg-warning text-white"
        hide-header
        hide-footer
        size="sm"
        body-class="p-4"
      >
        <div class="text-center">
          <i class="ti ti-alert-circle h1 text-warning"></i>
          <h4 class="mt-2">Inactivity Warning</h4>
          <p>Your session is about to expire due to inactivity.</p>
          <p>
            You will be logged out in
            {{ formatTime(remainingSeconds) }} seconds.
          </p>

          <b-button
            type="button"
            variant="warning"
            class="my-2"
            data-bs-dismiss="modal"
            @click="continueSession"
            >Continue Session</b-button
          >
        </div>
      </b-modal>
    </div>
  </template>
</template>

<script setup lang="ts">
import { RouterView, useRouter } from "vue-router";
import { useLayoutStore } from "@/stores/layout";
import { useAuthStore } from "@/stores/auth";
import { onMounted, watch } from "vue";
//import configureFakeBackend from "@/helpers/fake-backend";
import { useInactivityLogout } from "./composables/useInactivityTimer";

const router = useRouter();
const authStore = useAuthStore();

const {
  isWarningActive,
  remainingSeconds,
  formatTime,
  resetTimer,
  stopMonitoring,
  startMonitoring,
} = useInactivityLogout({
  timeout: 30 * 60 * 1000, // 30 minutes
  warningTime: 2 * 60 * 1000, // 2 minutes warning
});

const continueSession = () => {
  resetTimer();
};

// Watch for authentication changes
watch(
  () => authStore.isAuthenticated(),
  (isAuthenticated) => {
    if (isAuthenticated) {
      // Start monitoring when user logs in
      startMonitoring();
    } else {
      // Stop monitoring when user logs out
      stopMonitoring();
    }
  }
);

// Watch for route changes to handle login
router.afterEach((to, from) => {
  // If navigating from login to authenticated area, reset timer
  if (
    from.name === "auth.login" &&
    to.meta.requiresAuth &&
    authStore.isAuthenticated()
  ) {
    resetTimer();
  }
});

onMounted(() => {
  useLayoutStore().init();

  // Check if already authenticated and start monitoring
  const isAuth = authStore.isAuthenticated();

  if (isAuth) {
    startMonitoring();
  } else {
    stopMonitoring();
  }
});

//configureFakeBackend()
</script>
