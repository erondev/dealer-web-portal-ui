<template>
  <header class="app-topbar">
    <div class="page-container topbar-menu">
      <div class="d-flex align-items-center gap-2">
        <LogoBox />

        <!-- Sidebar Menu Toggle Button -->
        <button class="sidenav-toggle-button px-2" @click="toggleLeftSideBar">
          <i class="ti ti-menu-deep fs-24"></i>
        </button>

        <!-- Horizontal Menu Toggle Button -->
        <button class="topnav-toggle-button px-2" v-b-toggle.navbar>
          <i class="ti ti-menu-deep fs-22"></i>
        </button>

        <!-- Button Trigger Search Modal -->
        <!-- <div class="topbar-search text-muted d-none d-xl-flex gap-2 align-items-center" type="button"
             @click="toggleShowSearchModal">
          <i class="ti ti-search fs-18"></i>
          <span class="me-2">Search something..</span>
          <span class="ms-auto fw-medium">⌘K</span>
        </div> -->

        <!-- Mega Menu -->
        <!-- <MegaMenu/> -->
      </div>

      <div class="d-flex align-items-center gap-2">
        <!-- Search for small devices -->
        <!-- <div class="topbar-item d-flex d-xl-none">
          <button
            class="topbar-link"
            @click="toggleShowSearchModal"
            type="button"
          >
            <i class="ti ti-search fs-22"></i>
          </button>
        </div> -->

        <!-- Language Dropdown -->
        <!-- <div class="topbar-item">
          <DropDown>
            <button class="topbar-link" data-bs-toggle="dropdown" data-bs-offset="0,25" type="button"
                    aria-haspopup="false" aria-expanded="false">
              <img :src="usFlag" alt="user-image" class="w-100 rounded" height="18"
                   id="selected-language-image">
            </button>

            <div class="dropdown-menu dropdown-menu-end">

              <router-link v-for="item in languages" :key="item.label" to=""
                           class="dropdown-item"
                           role="button">
                <img :src="item.image" alt="user-image" class="me-1 rounded" height="18"> <span
                  class="align-middle">{{ item.label }}</span>
              </router-link>

            </div>
          </DropDown>
        </div> -->

        <!-- Notification Dropdown -->
        <!-- <div class="topbar-item">
          <DropDown>
            <button class="topbar-link dropdown-toggle drop-arrow-none" data-bs-toggle="dropdown" data-bs-offset="0,25"
                    type="button" data-bs-auto-close="outside" aria-haspopup="false" aria-expanded="false">
              <i class="ti ti-bell animate-ring fs-22"></i>
              <span class="noti-icon-badge"></span>
            </button>

            <div class="dropdown-menu p-0 dropdown-menu-end dropdown-menu-lg" style="min-height: 300px;">
              <div class="p-3 border-bottom border-dashed">
                <b-row class="align-items-center">
                  <b-col>
                    <h6 class="m-0 fs-16 fw-semibold"> Notifications</h6>
                  </b-col>
                  <div class="col-auto">
                    <div class="dropdown">
                      <a href="#" class="dropdown-toggle drop-arrow-none link-dark" data-bs-toggle="dropdown"
                         data-bs-offset="0,15" aria-expanded="false">
                        <i class="ti ti-settings fs-22 align-middle"></i>
                      </a>
                      <div class="dropdown-menu dropdown-menu-end">

                        <a href="javascript:void(0);" class="dropdown-item">Mark as Read</a>

                        <a href="javascript:void(0);" class="dropdown-item">Delete All</a>

                        <a href="javascript:void(0);" class="dropdown-item">Do not Disturb</a>

                        <a href="javascript:void(0);" class="dropdown-item">Other Settings</a>
                      </div>
                    </div>
                  </div>
                </b-row>
              </div>

              <simplebar class="position-relative z-2 card shadow-none rounded-0" style="max-height: 300px;">

                <div v-for="(item,idx) in notifications" :key="idx"
                     class="dropdown-item notification-item py-2 text-wrap" :class="{'active':idx===0}">
                  <span class="d-flex align-items-center">

                    <span v-if="item.sender" class="me-3 position-relative flex-shrink-0">
                      <img :src="item.sender.image" class="avatar-md rounded-circle"
                           alt=""/>
                      <span class="position-absolute rounded-pill bg-danger notification-badge">
                        <i :class="item.type === 'commented' ? 'ti ti-message-circle' : item.type === 'donated' ? 'ti ti-currency-dollar' : item.type === 'followed' ? 'ti ti-plus' : item.type === 'liked' ? 'ti ti-heart-filled' : '' "></i>
                        <span class="visually-hidden">unread messages</span>
                      </span>
                    </span>

                     <div v-else class="avatar-md flex-shrink-0 me-3">
                       <span class="avatar-title bg-success-subtle text-success rounded-circle fs-22">
                         <Icon icon="solar:wallet-money-bold-duotone"/>
                       </span>
                     </div>

                    <span class="flex-grow-1 text-muted">
                      <span class="fw-medium text-body">{{ item.message }}</span>
                      <br/>
                      <span class="fs-12">{{ item.timestamp }}</span>
                    </span>
                    <span class="notification-item-close">
                      <button type="button"
                              class="btn btn-ghost-danger rounded-circle btn-sm btn-icon"
                              data-dismissible="#notification-1">
                        <i class="ti ti-x fs-16"></i>
                      </button>
                    </span>
                  </span>
                </div>

              </simplebar>

              <div style="height: 300px;"
                   class="d-flex align-items-center justify-content-center text-center position-absolute top-0 bottom-0 start-0 end-0 z-1">
                <div>
                  <Icon icon="line-md:bell-twotone-alert-loop" class="fs-80 text-secondary mt-2"/>
                  <h4 class="fw-semibold mb-0 fst-italic lh-base mt-3">Hey! 👋 <br/>You have no any notifications</h4>
                </div>
              </div>

              <!-- All-->
        <!-- <a href="javascript:void(0);"
                 class="dropdown-item notification-item position-fixed z-2 bottom-0 text-center text-reset text-decoration-underline link-offset-2 fw-bold notify-item border-top border-light py-2">
                View All
              </a>
            </div>
          </DropDown>
        </div> -->

        <!-- Apps Dropdown -->
        <!-- <div class="topbar-item d-none d-sm-flex">
          <b-dropdown :variant="null" :offset="{mainAxis: 27}" no-caret toggle-class="topbar-link p-0"
                      menu-class="p-0 dropdown-menu-lg" end>

            <template v-slot:button-content>
              <i class="ti ti-apps fs-22"></i>
            </template>

            <div class="p-2">
              <b-row v-for="(app,idx) in chunkArray(apps,3)" :key="idx" class="g-0">
                <b-col v-for="item in app">
                  <a class="dropdown-icon-item" href="#">
                    <img :src="item.image" alt="">
                    <span>{{ item.name }}</span>
                  </a>
                </b-col>
              </b-row>
            </div>

          </b-dropdown>
        </div> -->

        <!-- Button Trigger Customizer -->
        <div class="topbar-item d-none d-sm-flex">
          <button class="topbar-link" type="button" v-b-toggle.customizer>
            <i class="ti ti-settings fs-22"></i>
          </button>
        </div>

        <!-- Light/Dark Mode Button -->
        <div class="topbar-item d-none d-sm-flex">
          <button
            class="topbar-link"
            id="light-dark-mode"
            type="button"
            @click="toggleTheme"
          >
            <i class="ti ti-moon fs-22"></i>
          </button>
        </div>

        <!-- User Dropdown -->
        <div class="topbar-item nav-user">
          <DropDown>
            <a
              class="topbar-link dropdown-toggle drop-arrow-none px-2"
              data-bs-toggle="dropdown"
              data-bs-offset="0,19"
              type="button"
              aria-haspopup="false"
              aria-expanded="false"
            >
              <img
                :src="avatar"
                width="32"
                class="rounded-circle me-lg-2 d-flex"
                alt="user-image"
              />
              <span class="d-lg-flex flex-column gap-1 d-none">
                <h5 class="my-0">{{ user }}</h5>
                <!-- <h6 class="my-0 fw-normal">Premium</h6> -->
              </span>
              <i
                class="ti ti-chevron-down d-none d-lg-block align-middle ms-2"
              ></i>
            </a>
            <div class="dropdown-menu dropdown-menu-end">
              <div class="dropdown-header noti-title">
                <h6 class="text-overflow m-0">Welcome !</h6>
              </div>

              <router-link to="" class="dropdown-item">
                <div @click="logout">
                  <i class="ti ti-logout me-1 fs-17 align-middle"></i>
                  <span class="align-middle">Sign Out</span>
                </div>
              </router-link>
            </div>
          </DropDown>
        </div>
      </div>
    </div>
  </header>

  <!-- Search Modal -->
  <b-modal
    v-model="showSearchModal"
    size="lg"
    hide-header
    hide-footer
    body-class="p-0"
  >
    <b-card no-body class="mb-0">
      <div class="px-3 py-2 d-flex flex-row align-items-center" id="top-search">
        <i class="ti ti-search fs-22"></i>
        <b-form-input
          type="search"
          class="border-0"
          id="search-modal-input"
          placeholder="Search for actions, people,"
        />
        <b-button
          :variant="null"
          type="button"
          class="p-0"
          @click="toggleShowSearchModal"
          >[esc]</b-button
        >
      </div>
    </b-card>
  </b-modal>
</template>

<script setup lang="ts">
import { ref, onMounted, getCurrentInstance } from "vue";
import LogoBox from "@/components/LogoBox.vue";
import MegaMenu from "@/layouts/partials/components/MegaMenu.vue";
import DropDown from "@/components/DropDown.vue";
import simplebar from "simplebar-vue";
import { toggleDocumentAttribute } from "@/helpers/other";
import {
  apps,
  languages,
  notifications,
  profileMenuItems,
} from "@/layouts/partials/data";
import { useLayoutStore } from "@/stores/layout";
import { chunkArray } from "@/helpers/array";

import avatar1 from "@/assets/images/users/avatar-1.jpg";
import usFlag from "@/assets/images/flags/us.svg";
import { Icon } from "@iconify/vue";
import router from "@/router";

import { useAuthStore } from "@/stores/auth";

import type { AxiosInstance } from "axios";
import tokenService from "@/services/tokenService";

const showSearchModal = ref(false);
const { proxy } = getCurrentInstance()!;
const user = ref<any>(null);
const avatar = ref<any>(null);

const toggleShowSearchModal = () => {
  showSearchModal.value = !showSearchModal.value;
};

const { layout, setTheme, setLeftSideBarSize, init } = useLayoutStore();

const toggleTheme = () => {
  if (layout.theme === "light") {
    return setTheme("dark");
  }
  setTheme("light");
};

const toggleLeftSideBar = () => {
  if (layout.leftSideBarSize === "condensed") {
    return setLeftSideBarSize("default");
  }
  if (layout.leftSideBarSize === "fullscreen") {
    return setLeftSideBarSize("default");
  }
  if (layout.leftSideBarSize === "default") {
    return setLeftSideBarSize("condensed");
  }

  toggleDocumentAttribute("class", "sidebar-enable");
  showBackdrop();
};

onMounted(() => {
  init();
  user.value = getCurrentUser();
  avatar.value = "https://ui-avatars.com/api/?name=" + user.value;
  /*getCurrentUser().then((data) => {
    user.value = data;
    avatar.value = 'https://ui-avatars.com/api/?name='+data?.fullName;
  });*/
});

const showBackdrop = () => {
  let backdrop = document.createElement("div") as HTMLDivElement;
  backdrop.id = "backdrop";
  if (backdrop) {
    backdrop.classList.add("offcanvas-backdrop", "fade", "show");
    document.body.appendChild(backdrop);
    document.body.style.overflow = "hidden";
    if (window.innerWidth > 1040) {
      document.body.style.paddingRight = "15px";
    }

    backdrop.addEventListener("click", function () {
      toggleDocumentAttribute("class", "");
      document.body.removeChild(backdrop);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    });
  }
};

/*const getCurrentUser = async () => {
  try {
    const authStore = useAuthStore();
    const userId = JSON.parse(authStore.user ?? "{}").userID;

    if (!userId) {
      throw new Error("The userID was not found in the store.");
    }

   
    const response = await proxy?.$axios.get(`/Users/edit/${userId}`);

    return response?.data; 
  } catch (error) {
    
    throw error;
  }
};*/
const logout = async () => {
  try {
    const authStore = useAuthStore();
    const response = await proxy?.$axios.post("/Auth/logout");
    if (response?.status == 200) {
      authStore.removeSession();
      tokenService.removeAccessToken();
      sessionStorage.removeItem("__osen_auth_session__");

      router.push("/auth/login");
    } else {
    }
  } catch (error) {}
};

const getCurrentUser = () => {
  try {
    const authStore = useAuthStore();
    const fullName = JSON.parse(authStore.user ?? "{}").fullName;
    return fullName;
  } catch (error) {
    throw error;
  }
};
</script>
