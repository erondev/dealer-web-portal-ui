<template>
  <VerticalLayout>
    <PageTitle title="System Logs" subtitle="Settings" />
    <b-row>
      <b-col xxl="12">
        <b-card no-body>
          <b-card-header
            class="d-flex justify-content-between align-items-center"
          >
            <h4 class="header-title">System Logs</h4>
          </b-card-header>

          <b-card-body class="p-0">
            <div class="m-2 d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <span>Show</span>
                <select
                  v-model="pageSize"
                  class="form-select form-select-sm w-auto mx-1"
                >
                  <option
                    v-for="option in options"
                    :key="option"
                    :value="option"
                  >
                    {{ option }}
                  </option>
                </select>
                <span>entries</span>
              </div>
              <div class="d-flex align-items-center">
                <label for="search" class="me-2">Search:</label>
                <input
                  id="search"
                  v-model="search"
                  type="text"
                  class="form-control form-control-sm w-auto"
                  placeholder=""
                />
              </div>
            </div>

            <b-table-simple
              small
              hover
              responsive
              class="table-custom table-centered table-sm mb-0 m-2"
            >
              <b-thead class="table-dark">
                <b-tr>
                  <b-th style="width: 190px">Date/Time</b-th>
                  <b-th style="width: 120px">IpAddress</b-th>
                  <b-th style="width: 120px">User</b-th>
                  <b-th style="width: 100px">Type</b-th>
                  <b-th style="width: auto">Description</b-th>
                </b-tr>
              </b-thead>
              <b-tbody>
                <b-tr v-if="loadingData">
                  <b-th :colspan="4" class="text-center">
                    <div>
                      <b-spinner small />
                      <strong> Loading data...</strong>
                    </div>
                  </b-th>
                </b-tr>
                <b-tr v-if="SystemLogs.length === 0 && !loadingData">
                  <b-th :colspan="5" class="text-center">
                    <div>
                      <strong> No data available in this table ...</strong>
                    </div>
                  </b-th>
                </b-tr>
                <b-tr
                  v-if="errorMessage === ''"
                  v-for="(log, idx) in SystemLogs"
                  :key="idx"
                >
                  <b-td>{{
                    new Date(log.createdAt).toLocaleString("en-US", {
                      month: "2-digit",
                      day: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                      hour12: true,
                    })
                  }}</b-td>
                  <b-td>{{ log.ipAddress }}</b-td>
                  <b-td>{{ log.userName }}</b-td>
                  <b-td>
                    <b-badge
                      :variant="null"
                      :class="getEventTypeColor(log.eventType)"
                      >{{ log.eventType }}</b-badge
                    >
                  </b-td>
                  <b-td
                    style="
                      max-width: 400px;
                      white-space: normal;
                      word-wrap: break-word;
                    "
                    >{{ log.message }}</b-td
                  >
                </b-tr>
                <b-tr v-if="errorMessage !== ''">
                  <b-th :colspan="4" class="text-center">
                    <label>{{ errorMessage }}</label>
                  </b-th>
                </b-tr>
              </b-tbody>
            </b-table-simple>
          </b-card-body>

          <b-card-footer>
            <Pagination
              v-model="pageNumber"
              :total-items="unfilteredTotalCount"
              :page-size="pageSize"
            />
          </b-card-footer>
        </b-card>
      </b-col>
    </b-row>
  </VerticalLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, getCurrentInstance, computed, reactive } from "vue";
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import "sweetalert2/dist/sweetalert2.css";

import { usePagination } from "@/composables/usePaginationComposable";
import Pagination from "@/composables/Pagination.vue";

const { proxy } = getCurrentInstance()!;

const loadingData = ref(true);

onMounted(() => {
  loadData();
});

// Table interface
interface Data {
  logId: number;
  userId: number;
  userName: string;
  eventType: string;
  message: string;
  createdAt: string;
}

// Fetch data
const data = async ({
  pageNumber,
  pageSize,
  search,
}: {
  pageNumber: number;
  pageSize: number;
  search: string;
}) => {
  loadingData.value = true;
  const response = await proxy?.$axios.get("/SystemLogs", {
    params: { pageNumber, pageSize, search },
  });
  loadingData.value = false;
  return {
    data: response?.data.data as Data[],
    totalCount: response?.data.totalCount as number,
  };
};

const {
  items: SystemLogs,
  pageNumber,
  pageSize,
  options,
  search,
  totalCount,
  unfilteredTotalCount,
  showingFrom,
  showingTo,
  totalPages,
  changePage,
  loadData,
  reset,
  errorMessage,
} = usePagination({ fetchFn: data });

//getEventType color
const getEventTypeColor = (eventType: string) => {
  switch (eventType.toLowerCase()) {
    case "info":
      return "badge-outline-info";
    case "warning":
      return "badge-outline-warning";
    case "error":
      return "badge-outline-danger";
    case "success":
      return "badge-outline-success";
    case "login":
      return "badge-outline-success";
    default:
      return "badge-outline-warning";
  }
};
</script>
