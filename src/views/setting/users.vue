<template>
  <VerticalLayout>
    <PageTitle title="Users" subtitle="Settings" />
    <b-row>
      <b-col xxl="12">
        <b-card no-body>
          <b-card-header
            class="d-flex justify-content-between align-items-center"
          >
            <h4 class="header-title"></h4>

            <b-button
              v-if="can('users.store')"
              type="button"
              variant="primary"
              @click="openModel('create')"
              >Add User <i class="ti ti-plus ms-1"></i
            ></b-button>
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
                  <b-th>Username</b-th>
                  <b-th>Name</b-th>
                  <b-th>Dealer ID</b-th>
                  <b-th>Status</b-th>
                  <b-th>Actions</b-th>
                </b-tr>
              </b-thead>
              <b-tbody>
                <b-tr v-if="loadingData">
                  <b-th :colspan="6" class="text-center">
                    <div>
                      <b-spinner small />
                      <strong> Loading data...</strong>
                    </div>
                  </b-th>
                </b-tr>
                <b-tr v-if="Users.length === 0 && !loadingData">
                  <b-th :colspan="4" class="text-center">
                    <div>
                      <strong> No data available in this table ...</strong>
                    </div>
                  </b-th>
                </b-tr>
                <b-tr
                  v-if="errorMessage == ''"
                  v-for="(user, idx) in Users"
                  :key="idx"
                >
                  <b-td>
                    <div class="d-flex align-items-center">
                      <div>
                        <h5 class="fs-14 mt-1 fw-normal">{{ user.userId }}</h5>
                      </div>
                    </div>
                  </b-td>
                  <b-td>
                    <h5 class="fs-14 mt-1 fw-normal">{{ user.username }}</h5>
                  </b-td>
                  <b-td>
                    <h5 class="fs-14 mt-1 fw-normal">{{ user.fullName }}</h5>
                  </b-td>
                  <b-td>
                    <h5 class="fs-14 mt-1 fw-normal">{{ user.dealerId }}</h5>
                  </b-td>

                  <b-td>
                    <h5 class="fs-14 mt-1 fw-normal">
                      <i
                        class="ti ti-circle-filled fs-12"
                        :class="
                          user.status === true ? 'text-success' : 'text-danger'
                        "
                      ></i>
                      <span v-if="user.status == true"> Active</span>
                      <span v-if="user.status == false"> Inactive</span>
                    </h5>
                  </b-td>
                  <b-td style="width: 30px">
                    <b-dropdown
                      :variant="null"
                      no-caret
                      toggle-class="text-muted card-drop p-0"
                    >
                      <template #button-content>
                        <i class="ti ti-dots-vertical"></i>
                      </template>

                      <b-dropdown-item @click="edit(user.userId)"
                        >Edit</b-dropdown-item
                      >
                      <b-dropdown-item
                        v-if="can('users.delete')"
                        @click="confirmDelete(user.userId)"
                        >Delete</b-dropdown-item
                      >
                    </b-dropdown>
                  </b-td>
                </b-tr>
                <b-tr v-if="errorMessage != ''">
                  <b-th :colspan="6" class="text-center">
                    <label for="">{{ errorMessage }}</label>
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
    <b-modal
      v-model="largeModal"
      :title="mode === 'update' ? 'Edit User' : 'New User'"
      title-tag="h4"
      size="lg"
      hide-footer
    >
      <!-- <h5>Text in a modal</h5> -->
      <b-form @submit.prevent="submitted">
        <b-row>
          <b-col lg="7" class="mb-3">
            <ChoicesSelect
              id="choices-single-default"
              label="Dealer"
              v-model="v.DealerId.$model"
              :class="{ 'is-invalid': v.DealerId.$error }"
              :options="dealers"
              :key="dealers.length"
              class="form-control"
            />

            <div v-if="v.DealerId.$error" class="text-danger">
              <span v-for="(err, idx) in v.DealerId.$errors" :key="idx">
                {{ err.$message }}
              </span>
            </div>
          </b-col>
          <b-col lg="5">
            <b-form-group label="Role" label-for="roles" class="mb-3">
              <b-form-select
                v-model="v.RoleId.$model"
                :class="{ 'is-invalid': v.RoleId.$error }"
              >
                <option value="0">Select a role...</option>
                <option
                  v-for="rol in roles"
                  :key="rol.roleId"
                  :value="rol.roleId"
                >
                  {{ rol.roleName }}
                </option>
              </b-form-select>
              <div v-if="v.RoleId.$error" class="text-danger">
                <span v-for="(err, idx) in v.RoleId.$errors" :key="idx">
                  {{ err.$message }}
                </span>
              </div>
            </b-form-group>
          </b-col>
          <b-col lg="7">
            <b-form-group label="Full Name *" label-for="FullName" class="mb-3">
              <b-form-input
                id="FullName"
                v-model="v.FullName.$model"
                :class="{ 'is-invalid': v.FullName.$error }"
                type="text"
              />
              <div v-if="v.FullName.$error" class="text-danger">
                <span v-for="(err, idx) in v.FullName.$errors" :key="idx">
                  {{ err.$message }}
                </span>
              </div>
            </b-form-group>
          </b-col>

          <b-col lg="5">
            <b-form-group label="Email *" label-for="Email" class="mb-3">
              <b-form-input
                id="Email"
                v-model="v.Email.$model"
                :class="{ 'is-invalid': v.Email.$error }"
                type="email"
              />
              <div v-if="v.Email.$error" class="text-danger">
                <span v-for="(err, idx) in v.Email.$errors" :key="idx">
                  {{ err.$message }}
                </span>
              </div>
            </b-form-group>
          </b-col>

          <b-col lg="4">
            <b-form-group label="Username *" label-for="Username" class="mb-3">
              <b-form-input
                id="Username"
                v-model="v.Username.$model"
                :class="{ 'is-invalid': v.Username.$error }"
                type="text"
              />
              <div v-if="v.Username.$error" class="text-danger">
                <span v-for="(err, idx) in v.Username.$errors" :key="idx">
                  {{ err.$message }}
                </span>
              </div>
            </b-form-group>
          </b-col>

          <b-col lg="4">
            <b-form-group label="Password" label-for="Password" class="mb-3">
              <b-form-input
                id="Password"
                v-model="v.Password.$model"
                :class="{ 'is-invalid': v.Password.$error }"
                type="password"
              />
              <div v-if="v.Password.$error" class="text-danger">
                <span v-for="(err, idx) in v.Password.$errors" :key="idx">
                  {{ err.$message }}
                </span>
              </div>
            </b-form-group>
          </b-col>

          <b-col lg="4">
            <b-form-group label="Status" label-for="plant" class="mb-3">
              <b-form-select
                v-model="v.Status.$model"
                :class="{ 'is-invalid': v.Status.$error }"
              >
                <option value="">Select...</option>
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </b-form-select>
              <div v-if="v.Status.$error" class="text-danger">
                <span v-for="(err, idx) in v.Status.$errors" :key="idx">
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
            >Cancel</b-button
          >
          <b-button variant="primary" type="submit"
            ><b-spinner small class="me-1" v-if="postData" />Save</b-button
          >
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
type TVueSwalInstance = typeof Swal & typeof Swal.fire;

import {
  required,
  email,
  maxLength,
  minLength,
  numeric,
} from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";
import { usePagination } from "@/composables/usePaginationComposable";
import Pagination from "@/composables/Pagination.vue";
import { usePermissions } from "@/composables/usePermissions";
const { can } = usePermissions();

const { proxy } = getCurrentInstance()!;
const largeModal = ref(false); // to show and hide the modal

const mode = ref(""); //to show create or edit user modal
const dataID = ref(0); // variable to control the edit and update post
const dealers = ref<any[]>([]); // variable to set the dealers from the api
const roles = ref<any[]>([]); // variable to set the roles from the api

const loadingData = ref(true); // show and hide the Loading data... in the table
const postData = ref(false); //show and hide the spinner in save bottom modal

//onMonted - is a lifecycle hook that lets you run code after a component has been "mounted" to the DOM.
onMounted(() => {
  loadData();
});

//form variables -- model
const form = reactive({
  Username: null,
  RoleId: 0,
  DealerId: "0",
  FullName: null,
  Email: null,
  Password: null,
  Status: 1,
});

//to reset the form
const initialForm = {
  Username: null,
  RoleId: 0,
  DealerId: "0",
  FullName: null,
  Email: null,
  Password: null,
  Status: 1,
};

const greaterThanZero = (value: any) => {
  return value !== null && value !== undefined && Number(value) > 0;
};
//variables rules from '@vuelidate/validators'
const vuelidateRules = computed(() => ({
  Username: { required, maxLengthValue: maxLength(70) },
  RoleId: {
    required,
    greaterThanZero: {
      $validator: greaterThanZero,
      $message: "Please select a valid role",
    },
  },
  DealerId: { numeric },
  Password:
    mode.value === "update"
      ? { minLengthValue: minLength(8) }
      : { required, minLengthValue: minLength(8) },
  FullName: { required, maxLengthValue: maxLength(255) },
  Status: { required },
  Email: { required, email },
}));

//variable to validade the rules
const v = useVuelidate(vuelidateRules, form);

//data interface
interface Data {
  userId: number;
  username: string;
  fullName: string;
  dealerId: number;
  status: boolean;
}

//getCustomers Dealer interface
interface Dealer {
  venID: string;
  venCode: string;
  venCompanyName: string;
}

//Roles interface
interface Roles {
  roleId: number;
  roleName: string;
  description: string;
}

//data table - pagination - using paginate from '@/composables/pagination'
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
  const response = await proxy?.$axios.get("/Users", {
    params: { pageNumber, pageSize, search },
  });
  loadingData.value = false;
  return {
    data: response?.data.data as Data[],
    totalCount: response?.data.totalCount as number,
  };
};
const {
  items: Users,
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

//function to open modal for data and show create or update mode
const openModel = (getModemode: string) => {
  //mode could be 'create' or 'update'
  mode.value = getModemode;
  if (getModemode == "create") {
    //cleaning the form models
    Object.assign(form, initialForm);
    dealers.value = [];

    //get Dealer again
    getDealers();
    getRoles();
    v.value.$reset();
  } else {
    //cleaning the dalers
    dealers.value = [];
    //get Dealer again
    getDealers();
    getRoles();
  }
  //show modal
  largeModal.value = true;
};

//Function to control create or update mode
const submitted = () => {
  if (mode.value == "create") {
    store();
  }
  if (mode.value == "update") {
    update();
  }
};

//get dealers for user create form and update
const getDealers = async () => {
  try {
    const response = await proxy?.$axios.get("/Customers");

    dealers.value = [
      ...(mode.value === "create"
        ? [{ value: 0, text: "Select..." }] // solo en create
        : [{ value: 0, text: "Select..." }]),
      ...response?.data.map((item: Dealer) => ({
        value: Number(item.venID),
        text: "(" + item.venCode + ") " + item.venCompanyName,
      })),
    ];
  } catch (error: any) {
    if (error.code === "ERR_NETWORK") {
      errorMessage.value = "There is no connection to the server.";
    } else {
      errorMessage.value =
        "An error occurred while loading the data. Please try again later.";
    }
  }
};

//get roles for user create form and update
const getRoles = async () => {
  try {
    const response = await proxy?.$axios.get("/Roles");

    roles.value = response?.data.data;
  } catch (error: any) {
    if (error.code === "ERR_NETWORK") {
      errorMessage.value = "There is no connection to the server.";
    } else {
      errorMessage.value =
        "An error occurred while loading the data. Please try again later.";
    }
  }
};
//store user
const store = async () => {
  //run the validations
  const validate = await v.value.$validate();
  //validate = true go
  if (validate) {
    try {
      //show spinner
      postData.value = true;
      //send request to api endpont
      const response = await proxy?.$axios.post("/Users/store", form);
      //if everything ok clear the form model, show the alert, hide modal, hide the spinner and re-load data
      Object.assign(form, initialForm);
      sweetAlert("Saved successfully!", "success");
      largeModal.value = false;
      postData.value = false;
      loadData();
    } catch (error: any) {
      //any error
      postData.value = false;
      if (error.code === "ERR_NETWORK") {
        //ERR_NETWORK error show
        sweetAlert("There is no connection to the server.", "error");
      } else if (error.code === "ERR_BAD_REQUEST") {
        //ERR_BAD_REQUEST error show
        sweetAlert(
          error.response?.data?.message ||
            error.response?.data?.title ||
            "Unknown error",
          "error"
        );
      } else {
        //any else error shoe datails from api
        sweetAlert(error.response.data.detail, "error");
      }
    }
  }
};

//edit
const edit = async (UserID: number) => {
  try {
    //where data=dataID
    dataID.value = UserID;
    const response = await proxy?.$axios.get("/Users/edit/" + dataID.value);
    //put the data from api in the form model
    const userData = response?.data;

    form.Username = userData.username ?? null;
    form.DealerId = String(userData.dealerId) ?? "0";
    form.FullName = userData.fullName ?? null;
    form.Email = userData.email ?? null;
    form.Password = null;
    form.Status = userData.status ?? 1;
    form.RoleId = userData.roleId ?? null;
    //reset validations
    v.value.$reset();
    //open modal. update mode
    openModel("update");
  } catch (error: any) {
    //any errors
    if (error.code === "ERR_NETWORK") {
      sweetAlert("There is no connection to the server.", "error");
    } else if (error.code === "ERR_BAD_REQUEST") {
      sweetAlert(
        error.response?.data?.message ||
          error.response?.data?.title ||
          "Unknown error",
        "error"
      );
    } else {
      sweetAlert(error.response.data.detail, "error");
    }
  }
};

const update = async () => {
  const validate = await v.value.$validate();
  if (validate) {
    try {
      postData.value = true;
      //send the dataID and the form information
      const response = await proxy?.$axios.put(
        "/Users/update/" + dataID.value,
        form
      );

      Object.assign(form, initialForm);
      sweetAlert("Saved successfully!", "success");
      largeModal.value = false;
      postData.value = false;
      loadData();
    } catch (error: any) {
      postData.value = false;
      if (error.code === "ERR_NETWORK") {
        sweetAlert("There is no connection to the server.", "error");
      } else if (error.code === "ERR_BAD_REQUEST") {
        sweetAlert(
          error.response?.data?.message ||
            error.response?.data?.title ||
            "Unknown error",
          "error"
        );
      } else {
        sweetAlert(error.response.data.detail, "error");
      }
    }
  }
};

//alert delete
//For delete necessary use confirmation alert for any click error
async function confirmDelete(UserID: number) {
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
      const response = await proxy?.$axios.delete("/Users/delete/" + UserID);

      Swal.fire({
        title: "Deleted!",
        text: "The user has been deleted.",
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
  } else if (result.dismiss === Swal.DismissReason.cancel) {
    Swal.fire({
      title: "Cancelled",
      text: "User has not been deleted",
      icon: "error",
      customClass: {
        confirmButton: "btn btn-primary mt-2",
      },
      buttonsStyling: false,
    });
  }
}

//alert sweetAlert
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
