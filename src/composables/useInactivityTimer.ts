import tokenService from "@/services/tokenService";
import { useAuthStore } from "@/stores/auth";
import { ref, onMounted, onUnmounted, getCurrentInstance } from "vue";
import { useRouter } from "vue-router";

interface InactivityOptions {
  timeout?: number; // time in milliseconds (default: 15 minutes)
  events?: string[]; // events to listen to
  onInactive?: () => void; // callback when inactivity is detected
  warningTime?: number; // time before logout to show warning (in ms)
  onWarning?: () => void; // callback to show warning
}

export function useInactivityLogout(options: InactivityOptions = {}) {
  const router = useRouter();
  const { proxy } = getCurrentInstance()!;

  const {
    timeout = 30 * 60 * 1000, // 30 minutes by default
    events = [
      "mousedown",
      //"mousemove",
      "keypress",
      "scroll",
      "touchstart",
      "click",
    ],
    onInactive,
    warningTime = 2 * 60 * 1000, // 2-minute warning
    onWarning,
  } = options;

  let inactivityTimer: number | null = null;
  let warningTimer: number | null = null;
  const isWarningActive = ref(false);
  const remainingSeconds = ref(0);
  let countdownInterval: number | null = null;

  const clearTimers = () => {
    if (inactivityTimer) {
      clearTimeout(inactivityTimer);
      inactivityTimer = null;
    }
    if (warningTimer) {
      clearTimeout(warningTimer);
      warningTimer = null;
    }
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
    isWarningActive.value = false;
    remainingSeconds.value = 0;
  };

  const logout = async () => {
    clearTimers();

    // Execute custom callback if it exists
    if (onInactive) {
      onInactive();
    } else {
      // Default logout logic
      const authStore = useAuthStore();
      const response = await proxy?.$axios.post("/Auth/logout");
      if (response?.status == 200) {
        authStore.removeSession();
        tokenService.removeAccessToken();
        sessionStorage.removeItem("__osen_auth_session__");

        router.push("/auth/login");
      } else {
      }
    }
  };
  const startCountdown = () => {
    remainingSeconds.value = Math.floor(warningTime / 1000);

    countdownInterval = window.setInterval(() => {
      remainingSeconds.value--;

      if (remainingSeconds.value <= 0) {
        clearInterval(countdownInterval!);
        countdownInterval = null;
      }
    }, 1000);
  };

  const showWarning = () => {
    isWarningActive.value = true;
    startCountdown();
    if (onWarning) {
      onWarning();
    }
  };

  const resetTimer = () => {
    clearTimers();

    // Warning timer
    if (warningTime > 0) {
      warningTimer = window.setTimeout(() => {
        showWarning();
      }, timeout - warningTime);
    }

    // Logout timer
    inactivityTimer = window.setTimeout(() => {
      logout();
    }, timeout);
  };

  const handleActivity = () => {
    resetTimer();
  };

  const startMonitoring = () => {
    events.forEach((event) => {
      window.addEventListener(event, handleActivity);
    });
    resetTimer();
  };

  const stopMonitoring = () => {
    events.forEach((event) => {
      window.removeEventListener(event, handleActivity);
    });
    clearTimers();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Don't start automatically - let the caller control when to start
  // onMounted(() => {
  //   startMonitoring();
  // });

  onUnmounted(() => {
    stopMonitoring();
  });

  return {
    isWarningActive,
    remainingSeconds,
    formatTime,
    resetTimer,
    stopMonitoring,
    startMonitoring,
  };
}
