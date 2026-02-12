<template>
  <VerticalLayout>
    <PageTitle title="File Manager" subtitle="Apps"/>

    <b-card no-body>
      <div class="d-flex">
        <b-offcanvas size="xl" placement="start" class="file-manager" id="file-manager-sidebar" body-class="p-0"
                     no-header>
          <Sidebar/>
        </b-offcanvas>

        <div class="d-md-block d-none">
          <Sidebar/>
        </div>

        <div class="w-100 border-start">
          <div class="p-3">
            <div class="d-flex align-items-center gap-1 mb-3">
              <div class="flex-shrink-0 d-xl-none d-inline-flex">
                <button class="btn btn-sm btn-icon btn-soft-primary align-items-center p-0" type="button"
                        v-b-toggle="'file-manager-sidebar'">
                  <i class="ti ti-menu-2 fs-20"></i>
                </button>
              </div>
              <h4 class="header-title">Quick Access</h4>
            </div>

            <b-row>
              <b-col md="6" xxl="3" v-for="(app,idx) in apps" :key="idx">
                <AppCard :app="app"/>
              </b-col>
            </b-row>
          </div>

          <div class="px-3 d-flex align-items-center justify-content-between mb-3">
            <h4 class="header-title">Recent</h4>
            <a href="#" class="link-reset fw-semibold text-decoration-underline link-offset-2">View All <i
                class="ti ti-arrow-right"></i></a>
          </div>

          <b-table-simple responsive class="table-centered table-nowrap border-top mb-4">
            <b-thead class="bg-light bg-opacity-25">
              <b-tr>
                <b-th v-for="(header,idx) in recentFileActivityTable.header" :class="{'ms-3':idx===0}">
                  {{ header }}
                </b-th>
              </b-tr>
            </b-thead>
            <b-tbody>
              <b-tr v-for="(item,idx) in recentFileActivityTable.body" :key="idx">
                <b-td class="ps-3">
                  <div class="d-flex align-items-center gap-2">
                    <div
                        class="flex-shrink-0 avatar-md d-inline-flex align-items-center justify-content-center rounded-2"
                        :class="`bg-${item.file.variant}-subtle`">
                      <i class="fs-22" :class="`${item.file.icon} text-${item.file.variant}`"></i>
                    </div>
                    <div>
                      <span class="fw-semibold">
                        <a href="javascript: void(0);" class="text-reset">
                          {{ item.file.name }}
                        </a>
                      </span>
                      <p v-if="item.file.totalFiles && item.file.type" class="mb-0 fs-12">{{ item.file.totalFiles }}
                        {{ toSentenceCase(item.file.type) }}</p>
                      <p v-else class="mb-0 fs-12">{{ item.file.name }}</p>
                    </div>
                  </div>
                </b-td>
                <b-td>
                  <div class="d-flex align-items-center gap-2">
                    <div>
                      <a href="javascript: void(0);">
                        <img :src="item.uploadedBy.image" class="rounded-circle avatar-md" alt="friend">
                      </a>
                    </div>
                    <div>
                      <p class="mb-0 text-dark fw-medium">{{ item.uploadedBy.name }}</p>
                      <span class="fs-12">{{ item.uploadedBy.email }}</span>
                    </div>
                  </div>
                </b-td>
                <b-td>128 MB</b-td>
                <b-td>
                  {{ item.lastUpdated }}
                </b-td>
                <b-td id="tooltips-container">
                  <div class="avatar-group flex-nowrap">
                    <div v-for="member in item.members" class="avatar avatar-sm">
                      <span class="avatar-title rounded-circle fw-bold" :class="`bg-${member.variant}`">
                        {{ getFirstCharacter(member.name) }}
                      </span>
                    </div>
                  </div>
                </b-td>
                <b-td>
                  <b-dropdown :variant="null" no-caret class="flex-shrink-0 text-muted"
                              toggle-class="fs-20 link-reset p-0">

                    <template v-slot:button-content>
                      <i class="ti ti-dots-vertical"></i>
                    </template>

                    <b-dropdown-item><i class="ti ti-share me-1"></i>Share</b-dropdown-item>
                    <b-dropdown-item><i class="ti ti-link me-1"></i> Get Sharable Link</b-dropdown-item>
                    <b-dropdown-item><i class="ti ti-download me-1"></i> Download</b-dropdown-item>
                    <b-dropdown-item><i class="ti ti-pin me-1"></i> Pin</b-dropdown-item>
                    <b-dropdown-item><i class="ti ti-edit me-1"></i> Edit</b-dropdown-item>
                    <b-dropdown-item><i class="ti ti-trash me-1"></i> Delete</b-dropdown-item>
                  </b-dropdown>
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>
        </div>
      </div>
    </b-card>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import Sidebar from "@/views/apps/file-manager/components/Sidebar.vue";
import {apps, recentFileActivityTable} from "@/views/apps/file-manager/components/data";
import AppCard from "@/views/apps/file-manager/components/AppCard.vue";
import {getFirstCharacter, toSentenceCase} from "@/helpers/change-casing";
</script>