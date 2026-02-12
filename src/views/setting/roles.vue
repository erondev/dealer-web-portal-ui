<template>
  <VerticalLayout>
    <PageTitle title="Roles" subtitle="Settings" />
    <b-row>
      <b-col xxl="12">
        <b-card no-body>
          <b-card-header
            class="d-flex justify-content-between align-items-center"
          >
            <h4 class="header-title"></h4>
            <b-button
              type="button"
              variant="primary"
              @click="openModel('create')"
              >Add Role</b-button
            >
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
                  <b-td colspan="4" class="text-center">
                    <b-spinner small />

                    <strong> Loading data...</strong>
                  </b-td>
                </b-tr>
                <b-tr v-if="Roles.length === 0 && !loadingData">
                  <b-th :colspan="4" class="text-center">
                    <div>
                      <strong> No data available in this table ...</strong>
                    </div>
                  </b-th>
                </b-tr>

                <b-tr
                  v-if="errorMessage === ''"
                  v-for="role in Roles"
                  :key="role.roleId"
                >
                  <b-td>{{ role.roleId }}</b-td>
                  <b-td>{{ role.roleName }}</b-td>
                  <b-td>{{ role.description }}</b-td>
                  <b-td style="width: 30px">
                    <b-dropdown
                      :variant="null"
                      no-caret
                      toggle-class="text-muted card-drop p-0"
                    >
                      <template #button-content>
                        <i class="ti ti-dots-vertical"></i>
                      </template>
                      <b-dropdown-item @click="edit(role.roleId)"
                        >Edit</b-dropdown-item
                      >
                      <b-dropdown-item @click="confirmDelete(role.roleId)"
                        >Delete</b-dropdown-item
                      >
                    </b-dropdown>
                  </b-td>
                </b-tr>

                <b-tr v-if="errorMessage !== ''">
                  <b-td colspan="4" class="text-center">{{
                    errorMessage
                  }}</b-td>
                </b-tr>
              </b-tbody>
            </b-table-simple>
          </b-card-body>

          <b-card-footer>
            <div
              class="align-items-center justify-content-between row text-center text-sm-start"
            >
              <div class="col-sm">
                <div class="text-muted">
                  Showing <span class="fw-semibold">{{ showingFrom }}</span> to
                  <span class="fw-semibold">{{ showingTo }}</span> of
                  <span class="fw-semibold">{{ totalCount }}</span> Results
                </div>
              </div>
              <div class="col-sm-auto mt-3 mt-sm-0">
                <ul
                  class="pagination pagination-boxed pagination-sm mb-0 justify-content-center"
                >
                  <li class="page-item" :class="{ disabled: pageNumber === 1 }">
                    <button
                      class="page-link"
                      @click="changePage(pageNumber - 1)"
                    >
                      <i class="ti ti-chevron-left"></i>
                    </button>
                  </li>
                  <li
                    v-for="page in totalPages"
                    :key="page"
                    class="page-item"
                    :class="{ active: pageNumber === page }"
                  >
                    <button class="page-link" @click="changePage(page)">
                      {{ page }}
                    </button>
                  </li>
                  <li
                    class="page-item"
                    :class="{ disabled: pageNumber === totalPages }"
                  >
                    <button
                      class="page-link"
                      @click="changePage(pageNumber + 1)"
                    >
                      <i class="ti ti-chevron-right"></i>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </b-card-footer>
        </b-card>
      </b-col>
    </b-row>

    <!-- Modal -->
    <b-modal
      v-model="largeModal"
      :title="mode === 'update' ? 'Edit Role' : 'New Role'"
      title-tag="h4"
      size="lg"
      hide-footer
    >
      <b-form @submit.prevent="submitted">
        <b-form-group label="Role Name" label-for="RoleName" class="mb-3">
          <b-form-input
            id="RoleName"
            v-model="v.roleName.$model"
            :class="{ 'is-invalid': v.roleName.$error }"
            type="text"
          />
          <div v-if="v.roleName.$error" class="text-danger">
            <span v-for="(err, idx) in v.roleName.$errors" :key="idx">{{
              err.$message
            }}</span>
          </div>
        </b-form-group>

        <b-form-group label="Description" label-for="Description" class="mb-3">
          <b-form-textarea
            id="Description"
            v-model="v.description.$model"
            :class="{ 'is-invalid': v.description.$error }"
            rows="3"
          />
          <div v-if="v.description.$error" class="text-danger">
            <span v-for="(err, idx) in v.description.$errors" :key="idx">{{
              err.$message
            }}</span>
          </div>
        </b-form-group>

        <!-- Only show permissions when in edit mode -->
        <b-form-group v-if="mode === 'update'" label="Permissions" class="mb-3">
          <b-table-simple bordered small class="mb-0">
            <b-thead>
              <b-tr>
                <b-th>ID</b-th>
                <b-th>Name</b-th>
                <b-th>Description</b-th>
                <b-th class="text-center" style="width: 120px"> Active </b-th>
              </b-tr>
            </b-thead>

            <b-tbody>
              <b-tr>
                <b-td></b-td>
                <b-td></b-td>
                <b-td></b-td>
                <b-td class="text-center">
                  <b-form-checkbox
                    v-model="selectAllInternal"
                    @change="handleSelectAll"
                    >Select All</b-form-checkbox
                  >
                </b-td>
              </b-tr>

              <b-tr
                v-for="permission in permissions"
                :key="permission.permissionId"
              >
                <b-td>{{ permission.permissionId }}</b-td>
                <b-td>{{ permission.permissionName }}</b-td>
                <b-td>{{ permission.description }}</b-td>
                <b-td class="text-center">
                  <b-form-checkbox
                    v-model="selectedPermissions"
                    :value="permission.permissionId"
                  ></b-form-checkbox>
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>
        </b-form-group>

        <div class="d-flex justify-content-end">
          <b-button
            variant="light"
            type="button"
            class="me-2"
            @click="largeModal = false"
            >Cancel</b-button
          >
          <b-button variant="primary" type="submit">
            <b-spinner small class="me-1" v-if="postData" />Save
          </b-button>
        </div>
      </b-form>
    </b-modal>
  </VerticalLayout>
</template>

<script setup lang="ts">
import {
  ref,
  onMounted,
  getCurrentInstance,
  computed,
  reactive,
  watch,
} from "vue";
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/dist/sweetalert2.css";
import { required, maxLength } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";
import { usePagination } from "@/composables/usePaginationComposable";

const permissions = ref<Permission[]>([]);
const selectedPermissions = ref<number[]>([]);

interface Permission {
  permissionId: number;
  permissionName: string;
  description: string;
}

const { proxy } = getCurrentInstance()!;
const largeModal = ref(false);
const mode = ref("");
const dataID = ref(0);

const loadingData = ref(true);
const postData = ref(false);

onMounted(() => {
  loadData();
});

const togglePermission = (permissionId: number) => {
  const index = selectedPermissions.value.indexOf(permissionId);
  if (index > -1) {
    selectedPermissions.value.splice(index, 1); // Remove
  } else {
    selectedPermissions.value.push(permissionId); // Add
  }
};

const selectAll = computed({
  get() {
    return (
      selectedPermissions.value.length === permissions.value.length &&
      permissions.value.length > 0
    );
  },
  set(checked: boolean) {
    if (checked) {
      selectedPermissions.value = permissions.value.map((p) => p.permissionId);
    } else {
      selectedPermissions.value = [];
    }
  },
});

const selectAllInternal = ref(false);

const handleSelectAll = () => {
  if (selectAllInternal.value) {
    selectedPermissions.value = permissions.value.map((p) => p.permissionId);
  } else {
    selectedPermissions.value = [];
  }
};

watch([selectedPermissions, permissions], () => {
  selectAllInternal.value =
    permissions.value.length > 0 &&
    selectedPermissions.value.length === permissions.value.length;
});

// reactive form data
const form = reactive({
  roleName: "",
  description: "",
});

const initialForm = {
  roleName: null,
  description: null,
};

const vuelidateRules = computed(() => ({
  roleName: { required, maxLengthValue: maxLength(100) },
  description: { maxLength: maxLength(255) },
}));

const v = useVuelidate(vuelidateRules, form);

// Table interface
interface Data {
  roleId: number;
  roleName: string;
  description: string;
}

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
  const response = await proxy?.$axios.get("/Roles", {
    params: { pageNumber, pageSize, search },
  });
  loadingData.value = false;
  return {
    data: response?.data.data as Data[],
    totalCount: response?.data.totalCount as number,
  };
};

const {
  items: Roles,
  pageNumber,
  pageSize,
  options,
  search,
  totalCount,
  showingFrom,
  showingTo,
  totalPages,
  changePage,
  loadData,
  reset,
  errorMessage,
} = usePagination({ fetchFn: data });

const fetchPermissions = async () => {
  try {
    const response = await proxy?.$axios.get("/Permissions");
    permissions.value = response?.data?.data ?? [];
  } catch (error: any) {
    sweetAlert("Failed to load permissions", "error");
  }
};

const openModel = async (getMode: string) => {
  mode.value = getMode;

  if (getMode === "create") {
    Object.assign(form, initialForm);
    selectedPermissions.value = [];
    v.value.$reset();
    largeModal.value = true;
  }

  if (getMode === "update") {
    await fetchPermissions();
    largeModal.value = true;
  }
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
      await proxy?.$axios.post("/Roles/store", {
        ...form,
        permissions: selectedPermissions.value.map((permissionId) => ({
          permissionId,
        })),
      });
      Object.assign(form, initialForm);
      sweetAlert("Saved successfully!", "success");
      largeModal.value = false;
      postData.value = false;
      loadData();
    } catch (error: any) {
      postData.value = false;
      sweetAlert(error.response?.data?.message || "Error saving role", "error");
    }
  }
};

// Edit
const edit = async (roleId: number) => {
  try {
    dataID.value = roleId;
    const response = await proxy?.$axios.get("/Roles/edit/" + dataID.value);
    const roleData = response?.data;

    form.roleName = roleData.roleName ?? null;
    form.description = roleData.description ?? null;

    selectedPermissions.value =
      roleData.permissionRole?.map((p: any) => p.permissionId) ?? [];

    v.value.$reset();
    await openModel("update");
  } catch (error: any) {
    sweetAlert(error.response?.data?.message || "Error loading role", "error");
  }
};

const update = async () => {
  const validate = await v.value.$validate();
  if (validate) {
    try {
      postData.value = true;
      await proxy?.$axios.put(`/Roles/update/${dataID.value}`, {
        ...form,
        permissionRole: selectedPermissions.value.map((permissionId) => ({
          permissionId,
          roleId: dataID.value,
        })),
      });
      Object.assign(form, initialForm);
      sweetAlert("Updated successfully!", "success");
      largeModal.value = false;
      postData.value = false;
      loadData();
    } catch (error: any) {
      postData.value = false;
      sweetAlert(
        error.response?.data?.message || "Error updating role",
        "error"
      );
    }
  }
};

// Delete
async function confirmDelete(roleId: number) {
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
      await proxy?.$axios.delete("/Roles/delete/" + roleId);
      Swal.fire({
        title: "Deleted!",
        text: "The role has been deleted.",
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
