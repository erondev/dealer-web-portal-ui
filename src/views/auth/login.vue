<template>
  <AuthLayout show-footer>
    <!--
    <h3 class="fw-semibold mb-2">Dealer Web Portal</h3>

    <p class="text-muted mb-4">Enter your username and password</p>

    <div class="d-flex justify-content-center gap-2 mb-3">
      <a href="#!" class="btn btn-soft-danger avatar-lg"><i class="ti ti-brand-google-filled fs-24"></i></a>
      <a href="#!" class="btn btn-soft-success avatar-lg"><i class="ti ti-brand-apple fs-24"></i></a>
      <a href="#!" class="btn btn-soft-primary avatar-lg"><i class="ti ti-brand-facebook fs-24"></i></a>
      <a href="#!" class="btn btn-soft-info avatar-lg"><i class="ti ti-brand-linkedin fs-24"></i></a>
    </div> -->

    <!-- <p class="fs-13 fw-semibold">Or Login With Email</p> -->

    <b-form @submit.prevent="handleSignIn" class="text-start mb-3">
      <b-form-group label="Username" class="mb-3">
        <div class="position-relative">
          <Icon
            icon="mdi:account"
            class="position-absolute start-0 top-50 translate-middle-y ms-2 text-muted fs-18"
            style="z-index: 10"
          />
          <b-form-input
            type="text"
            id="login-username"
            name="username"
            v-model="v.username.$model"
            placeholder="Enter your username"
            class="ps-4"
          />
        </div>

        <div v-if="v.username.$error" class="text-danger">
          <span v-for="(err, idx) in v.username.$errors" :key="idx">
            {{ err.$message }}
          </span>
        </div>
      </b-form-group>

      <b-form-group label="Password" class="mb-3">
        <div class="position-relative">
          <Icon
            icon="mdi:lock"
            class="position-absolute start-0 top-50 translate-middle-y ms-2 text-muted fs-18"
            style="z-index: 10"
          />
          <b-form-input
            :type="showPassword ? 'text' : 'password'"
            id="login-password"
            name="password"
            v-model="v.password.$model"
            placeholder="Enter your password"
            class="ps-4"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="btn btn-link position-absolute end-0 top-50 translate-middle-y text-muted"
            style="z-index: 10"
          >
            <Icon
              :icon="showPassword ? 'mdi:eye-off' : 'fluent:eye-12-filled'"
              class="fs-18"
            />
          </button>
        </div>
        <div v-if="v.password.$errors" class="text-danger">
          <span v-for="(err, idx) in v.password.$errors" :key="idx">
            {{ err.$message }}
          </span>
        </div>
      </b-form-group>

      <div class="d-flex justify-content-between mb-3">
        <b-form-checkbox v-model="rememberMe">Remember me</b-form-checkbox>
        <!--<router-link :to="{name:'auth.recover-password'}" class="text-muted border-bottom border-dashed">Forget
          Password
        </router-link>-->
      </div>

      <b-alert
        v-if="error.length > 0"
        variant="danger"
        id="errorAlert"
        class="d-flex align-items-center"
        :model-value="modelValue"
      >
        <Icon icon="solar:danger-triangle-bold-duotone" class="fs-20 me-1" />
        <div class="lh-1"><strong>Error - </strong> {{ error }}</div>
      </b-alert>

      <div class="d-grid">
        <b-button variant="primary" type="submit">
          <b-spinner small class="me-1" v-if="postData" /> Login</b-button
        >
      </div>
    </b-form>

    <!-- <p class="text-danger fs-14 mb-4">Don't have an account?
      <router-link :to="{name:'auth.register'}"
                   class="fw-semibold text-dark ms-1">Sign Up !
      </router-link>
    </p> -->
  </AuthLayout>
</template>

<script setup lang="ts">
import AuthLayout from "@/layouts/AuthLayout.vue";

import { Icon } from "@iconify/vue";

import { required } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";

import { ref, reactive, computed, getCurrentInstance, onMounted } from "vue";
import { useRoute } from "vue-router";

import HttpClient from "@/helpers/http-client";
import { useAuthStore } from "@/stores/auth";
import tokenService from "@/services/tokenService";

const postData = ref(false); //show and hide the spinner in save bottom modal

import router from "@/router";

const rememberMe = ref<boolean>(false);
//keys for local storage
const STORAGE_KEYS = {
  USERNAME: "rememberedUsername",
  REMEMBER_ME: "rememberMe",
} as const;

const modelValue = ref<boolean>(false);

const credentials = reactive({
  username: null as string | null,
  password: null as string | null,
});

const vuelidateRules = computed(() => ({
  username: { required },
  password: { required },
}));

const v = useVuelidate(vuelidateRules, credentials);

const useAuth = useAuthStore();
const route = useRoute();
const error = ref("");
const showPassword = ref(false);
const { proxy } = getCurrentInstance()!;

const handleSignIn = async () => {
  const result = await v.value.$validate();
  if (result) {
    try {
      postData.value = true;
      if (rememberMe.value) {
        localStorage.setItem(STORAGE_KEYS.USERNAME, credentials.username!);
        localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, "true");
      } else {
        localStorage.removeItem(STORAGE_KEYS.USERNAME);
        localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME);
      }
      const response = await proxy?.$axios.post("/Auth/login", credentials);

      if (response?.data.accessToken) {
        // Save session (refreshToken is now in httpOnly cookie, no need to store it)
        useAuth.saveSession({
          userID: response.data.userId,
          fullName: response.data.fullName,
          expiration: response.data.accessTokenExpiration,
        });
        // Saved access token in memory
        tokenService.setAccessToken(response.data.accessToken);
        tokenService.setPermissions(response.data.permissions);
        postData.value = false;
        redirectUser();
      }
    } catch (e: any) {
      postData.value = false;
      if (e.code == "ERR_NETWORK") {
        error.value = e.message;
        modelValue.value = true;

        setTimeout(() => {
          modelValue.value = false;
        }, 5000);
      } else if (e.response.status == 401) {
        error.value = e.response.data.message;
        modelValue.value = true;

        setTimeout(() => {
          modelValue.value = false;
        }, 5000);
      } else if (e.response.status == 500) {
        error.value = "Server error. Please try again later.";
        modelValue.value = true;

        setTimeout(() => {
          modelValue.value = false;
        }, 5000);
      } else {
        error.value = e.response.data.detail;
        modelValue.value = true;
        setTimeout(() => {
          modelValue.value = false;
        }, 5000);
      }
    }
  }
};

const redirectUser = () => {
  const redirectedFrom = route.query.redirectedFrom as string | undefined;
  if (redirectedFrom) {
    return router.push({ path: redirectedFrom });
  }

  return router.push({ path: "/" });
};

onMounted(() => {
  const savedUsername = localStorage.getItem(STORAGE_KEYS.USERNAME);
  const wasRemembered =
    localStorage.getItem(STORAGE_KEYS.REMEMBER_ME) === "true";

  if (savedUsername && wasRemembered) {
    credentials.username = savedUsername;
    rememberMe.value = true;
  }
});
</script>
