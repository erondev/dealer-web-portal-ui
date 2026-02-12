<template>
  <VerticalLayout>
    <PageTitle title="Permissions" subtitle="Settings" />
    <b-row>
      <b-col xxl="12">
        <b-card no-body>
          <b-card-header
            class="d-flex justify-content-between align-items-center"
          >
            <h4 class="header-title">Permissions</h4>

            <b-button
              type="button"
              variant="primary"
              @click="openModel('create')"
            >
              Add Permission <i class="ti ti-plus ms-1"></i>
            </b-button>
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
              class="table-custom table-centered table-sm table-nowrap mb-0 m-2"
            >
              <b-thead class="table-dark">
                <b-tr>
                  <b-th>ID</b-th>
                  <b-th>Name</b-th>
                  <b-th>Description</b-th>
                  <b-th>Actions</b-th>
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
                <b-tr v-if="Permissions.length === 0 && !loadingData">
                  <b-th :colspan="4" class="text-center">
                    <div>
                      <strong> No data available in this table ...</strong>
                    </div>
                  </b-th>
                </b-tr>
                <b-tr
                  v-if="errorMessage === ''"
                  v-for="(permission, idx) in Permissions"
                  :key="idx"
                >
                  <b-td>{{ permission.permissionId }}</b-td>
                  <b-td>{{ permission.permissionName }}</b-td>
                  <b-td>{{ permission.description }}</b-td>
                  <b-td style="width: 30px">
                    <b-dropdown
                      :variant="null"
                      no-caret
                      toggle-class="text-muted card-drop p-0"
                    >
                      <template #button-content>
                        <i class="ti ti-dots-vertical"></i>
                      </template>
                      <b-dropdown-item @click="edit(permission.permissionId)">
                        Edit
                      </b-dropdown-item>
                      <b-dropdown-item
                        @click="confirmDelete(permission.permissionId)"
                      >
                        Delete
                      </b-dropdown-item>
                    </b-dropdown>
                  </b-td>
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

    <!-- Modal -->
    <b-modal
      v-model="largeModal"
      :title="mode === 'update' ? 'Edit Permission' : 'New Permission'"
      title-tag="h4"
      size="lg"
      hide-footer
    >
      <b-form @submit.prevent="submitted">
        <b-row>
          <b-col lg="6">
            <b-form-group
              label="Permission Name *"
              label-for="PermissionName"
              class="mb-3"
            >
              <b-form-input
                id="PermissionName"
                v-model="v.permissionName.$model"
                :class="{ 'is-invalid': v.permissionName.$error }"
                type="text"
                placeholder="Enter permission name"
              ></b-form-input>
              <div v-if="v.permissionName.$error" class="text-danger">
                <span v-for="(err, idx) in v.permissionName.$errors" :key="idx">
                  {{ err.$message }}
                </span>
              </div>
            </b-form-group>
          </b-col>

          <b-col lg="12">
            <b-form-group
              label="Description"
              label-for="Description"
              class="mb-3"
            >
              <b-form-textarea
                id="Description"
                v-model="v.description.$model"
                :class="{ 'is-invalid': v.description.$error }"
                rows="5"
                placeholder="Enter description here..."
              ></b-form-textarea>
              <div v-if="v.description.$error" class="text-danger">
                <span v-for="(err, idx) in v.description.$errors" :key="idx">
                  {{ err.$message }}
                </span>
              </div>
            </b-form-group>
          </b-col>
        </b-row>

        <hr />
        <div class="mb-3 d-flex justify-content-end">
          <b-button
            variant="light"
            type="button"
            class="me-2"
            @click="largeModal = false"
          >
            Cancel
          </b-button>
          <b-button variant="primary" type="submit">
            <b-spinner small class="me-1" v-if="postData" />Save
          </b-button>
        </div>
      </b-form>
    </b-modal>
  </VerticalLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, getCurrentInstance, computed, reactive } from "vue";
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/dist/sweetalert2.css";
import { required, maxLength, helpers } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";
import { usePagination } from "@/composables/usePaginationComposable";
import Pagination from "@/composables/Pagination.vue";

const { proxy } = getCurrentInstance()!;
const largeModal = ref(false);
const mode = ref("");
const dataID = ref(0);

const loadingData = ref(true);
const postData = ref(false);

// custom validator: only letters A-Z / a-z
const alphaOnly = helpers.withMessage(
  "Permission Name must only contain letters (A-Z, a-z).",
  helpers.regex(/^[A-Za-z.]+$/)
);

onMounted(() => {
  loadData();
});

// Form model
const form = reactive({
  permissionName: null,
  description: null,
});

// Reset form
const initialForm = {
  permissionName: null,
  description: null,
};

// Validation rules
const vuelidateRules = computed(() => ({
  permissionName: { required, maxLengthValue: maxLength(100), alphaOnly },
  description: { maxLengthValue: maxLength(255) },
}));

const v = useVuelidate(vuelidateRules, form);

// Table interface
interface Data {
  permissionId: number;
  permissionName: string;
  description: string;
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
  const response = await proxy?.$axios.get("/Permissions", {
    params: { pageNumber, pageSize, search },
  });
  loadingData.value = false;
  return {
    data: response?.data.data as Data[],
    totalCount: response?.data.totalCount as number,
  };
};

const {
  items: Permissions,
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

// Open modal
const openModel = (getMode: string) => {
  mode.value = getMode;
  if (getMode === "create") {
    Object.assign(form, initialForm);
    v.value.$reset();
  }
  largeModal.value = true;
};

// Handle submit
const submitted = () => {
  if (mode.value === "create") {
    store();
  } else if (mode.value === "update") {
    update();
  }
};

// Store
const store = async () => {
  const validate = await v.value.$validate();
  if (validate) {
    try {
      postData.value = true;
      await proxy?.$axios.post("/Permissions/store", form);
      Object.assign(form, initialForm);
      sweetAlert("Saved successfully!", "success");
      largeModal.value = false;
      postData.value = false;
      loadData();
    } catch (error: any) {
      postData.value = false;
      sweetAlert(
        error.response?.data?.message || "Error saving permission",
        "error"
      );
    }
  }
};

// Edit
const edit = async (PermissionID: number) => {
  try {
    dataID.value = PermissionID;
    const response = await proxy?.$axios.get(
      "/Permissions/edit/" + dataID.value
    );
    const permissionData = response?.data;

    form.permissionName = permissionData.permissionName ?? null;
    form.description = permissionData.description ?? null;

    v.value.$reset();
    openModel("update");
  } catch (error: any) {
    sweetAlert(
      error.response?.data?.message || "Error loading permission",
      "error"
    );
  }
};

// Update
const update = async () => {
  const validate = await v.value.$validate();
  if (validate) {
    try {
      postData.value = true;
      await proxy?.$axios.put("/Permissions/update/" + dataID.value, form);
      Object.assign(form, initialForm);
      sweetAlert("Updated successfully!", "success");
      largeModal.value = false;
      postData.value = false;
      loadData();
    } catch (error: any) {
      postData.value = false;
      sweetAlert(
        error.response?.data?.message || "Error updating permission",
        "error"
      );
    }
  }
};

// Delete
async function confirmDelete(PermissionID: number) {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    customClass: {
      confirmButton: "btn btn-primary me-2 mt-2",
      cancelButton: "btn btn-danger mt-2",
    },
    buttonsStyling: false,
    showCloseButton: true,
  });

  if (result.isConfirmed) {
    try {
      await proxy?.$axios.delete("/Permissions/delete/" + PermissionID);
      Swal.fire({
        title: "Deleted!",
        text: "The permission has been deleted.",
        icon: "success",
        customClass: {
          confirmButton: "btn btn-primary mt-2",
        },
        buttonsStyling: false,
      });
      await loadData();
    } catch (error: any) {
      Swal.fire({
        title: "Error!",
        text: error.response?.data?.message || "Something went wrong.",
        icon: "error",
        customClass: {
          confirmButton: "btn btn-primary mt-2",
        },
        buttonsStyling: false,
      });
    }
  }
}

// SweetAlert helper
function sweetAlert(message: any, icon: any) {
  Swal.fire({
    text: message,
    icon: icon,
    buttonsStyling: false,
    confirmButtonText: "Ok",
    customClass: {
      confirmButton: "btn btn-primary",
    },
  });
}
</script>
