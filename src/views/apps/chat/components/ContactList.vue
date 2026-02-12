<template>
  <b-collapse class="chat" horizontal id="chat-user-list" visible>
    <div class="chat-user-list border-end">
      <b-card-body class="py-2 px-3 border-bottom">
        <div class="d-flex align-items-center gap-2 py-1">
          <div class="chat-users">
            <div class="avatar-lg chat-avatar-online">
              <img :src="avatar1" class="img-fluid rounded-circle" alt="Chris Keller">
            </div>
          </div>
          <div class="flex-grow-1">
            <h5 class="mb-0">
              <a href="#!" class="text-reset lh-base">Dhanoo K.</a>
            </h5>
            <p class="mb-0 text-muted">Admin</p>
          </div>

          <b-dropdown toggle-class="card-drop p-0 m-0" :variant="null" no-caret class="lh-1">

            <template v-slot:button-content>
              <Icon icon="solar:settings-outline" class="align-middle"/>
            </template>

            <b-dropdown-item>
              <i class="ti ti-user-plus me-1 fs-17 align-middle"></i>
              <span class="align-middle">New Contact</span>
            </b-dropdown-item>
            <b-dropdown-item>
              <i class="ti ti-users-plus me-1 fs-17 align-middle"></i>
              <span class="align-middle">New Group</span>
            </b-dropdown-item>
            <b-dropdown-item>
              <i class="ti ti-star me-1 fs-17 align-middle"></i>
              <span class="align-middle">Favorites</span>
            </b-dropdown-item>
            <b-dropdown-item>
              <i class="ti ti-archive me-1 fs-17 align-middle"></i>
              <span class="align-middle">Archive Contacts</span>
            </b-dropdown-item>
          </b-dropdown>

          <b-button size="sm" type="button" class="flex-grow-0 btn-icon btn-soft-danger d-xl-none"
                    v-b-toggle="'contact-list'">
            <i class="ti ti-x fs-20"></i>
          </b-button>
        </div>
      </b-card-body>

      <!-- Contact list -->
      <div class="d-flex flex-column">
        <simplebar class="users-list position-relative list-scroll">

          <div class="px-3 py-2">
            <div class="app-search py-1">
              <input type="text" class="form-control border-light bg-light bg-opacity-50 rounded-2"
                     placeholder="Search something here...">
              <i class="app-search-icon ti ti-search text-muted fs-16"></i>
            </div>
          </div>

          <div class="d-flex align-items-center px-3 py-2 bg-body-secondary position-sticky top-0 z-1">
            <Icon icon="solar:pin-bold-duotone" class="fs-18 text-muted"/>
            <h5 class="mb-0 ms-1 fw-semibold fs-14">Pinned</h5>
          </div>

          <template v-for="(item,idx) in contacts.filter(i => i.isPinned)" :key="idx">
            <router-link :to="item.route" class="text-body d-block">
              <div class="chat-users">

                <div class="avatar-md chat-avatar-offline">
                  <img v-if="item.image" :src="item.image" class="img-fluid rounded-circle" alt=""/>
                  <div v-else-if="item.icon"
                       class="h-100 w-100 rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center">
                    <i class="fs-20" :class="item.icon"></i>
                  </div>
                  <div v-else
                       class="h-100 w-100 rounded-circle bg-info text-white d-flex align-items-center justify-content-center">
                    <span class="fw-semibold">{{ getFirstCharacter(item.name) }}</span>
                  </div>
                </div>

                <div class="flex-grow-1 overflow-hidden">
                  <h5 class="mt-0 mb-0 fs-13">
                    <span class="float-end text-muted fs-12">{{ item.timestamp }}</span>
                    {{ item.name }}
                  </h5>
                  <p class="mt-1 mb-0 text-muted lh-1">
                    <span v-if="item.unreadMessages" class="w-25 float-end text-end">
                      <b-badge :variant="null" class="bg-danger-subtle text-danger">{{ item.unreadMessages }}</b-badge>
                    </span>

                    <span v-if="item.seen" class="w-25 text-end float-end text-success">
                      <i class="ti ti-checks"></i>
                    </span>

                    <span v-if="item.sent" class="w-25 text-end float-end text-muted"><i class="ti ti-check"></i></span>

                    <span v-if="item.lastMessage"
                          class="w-75 d-inline-block text-truncate overflow-hidden">{{ item.lastMessage }}</span>

                    <span v-if="item.isTyping"
                          class="w-75 d-inline-block text-primary fs-12 fw-semibold">typing...</span>
                  </p>
                </div>
              </div>
            </router-link>
          </template>

          <div class="d-flex align-items-center px-3 py-2 bg-body-secondary position-sticky top-0 z-1">
            <Icon icon="solar:chat-line-bold-duotone" class="fs-18 text-muted"/>
            <h5 class="mb-0 ms-1 fw-semibold fs-14">All Messages</h5>
          </div>

          <template v-for="(item,idx) in contacts.filter(i => !i.isPinned)" :key="idx">
            <router-link :to="item.route" class="text-body d-block">
              <div class="chat-users">

                <div class="avatar-md chat-avatar-offline">
                  <img v-if="item.image" :src="item.image" class="img-fluid rounded-circle" alt=""/>
                  <div v-else-if="item.icon"
                       class="h-100 w-100 rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center">
                    <i class="fs-20" :class="item.icon"></i>
                  </div>
                  <div v-else
                       class="h-100 w-100 rounded-circle bg-info text-white d-flex align-items-center justify-content-center">
                    <span class="fw-semibold">{{ getFirstCharacter(item.name) }}</span>
                  </div>
                </div>

                <div class="flex-grow-1 overflow-hidden">
                  <h5 class="mt-0 mb-0 fs-13">
                    <span class="float-end text-muted fs-12">{{ item.timestamp }}</span>
                    {{ item.name }}
                  </h5>
                  <p class="mt-1 mb-0 text-muted lh-1">
                    <span v-if="item.unreadMessages" class="w-25 float-end text-end">
                      <b-badge :variant="null" class="bg-danger-subtle text-danger">{{ item.unreadMessages }}</b-badge>
                    </span>

                    <span v-if="item.seen" class="w-25 text-end float-end text-success">
                      <i class="ti ti-checks"></i>
                    </span>

                    <span v-if="item.sent" class="w-25 text-end float-end text-muted"><i
                        class="ti ti-checks"></i></span>

                    <span v-if="item.lastMessage"
                          class="w-75 d-inline-block text-truncate overflow-hidden">{{ item.lastMessage }}</span>

                    <span v-if="item.isTyping"
                          class="w-75 d-inline-block text-primary fs-12 fw-semibold">typing...</span>
                  </p>
                </div>
              </div>
            </router-link>
          </template>

        </simplebar>
      </div>
    </div>
  </b-collapse>
</template>

<script setup lang="ts">
import simplebar from "simplebar-vue"
import avatar1 from "@/assets/images/users/avatar-1.jpg"
import {Icon} from "@iconify/vue";
import {contacts} from "@/views/apps/chat/components/data";
import {getFirstCharacter} from "@/helpers/change-casing";
</script>