import type { App } from "vue";
import apiClient from "./axios";

export default {
  install: (app: App) => {
    app.config.globalProperties.$axios = apiClient;
  },
};
