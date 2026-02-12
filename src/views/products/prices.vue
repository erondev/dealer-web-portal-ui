<template>
  <VerticalLayout>
    <PageTitle title="Prices" subtitle="Products" />
    <b-row>
      <b-col xxl="12">
        <b-card no-body>
          <b-card-header
            class="d-flex justify-content-between align-items-center"
          >
            <h4 class="header-title"></h4>
          </b-card-header>
          <b-card-body>
            <b-row>
              <b-col lg="4">
                <b-form-group label="Catalog" label-for="Catalog" class="mb-3">
                  <b-form-select id="Catalog" v-model="clID">
                    <option value="0">Select Catalog</option>
                    <option
                      v-for="version in catalogVersions"
                      :key="version.clID"
                      :value="version.clID"
                    >
                      {{ version.clvDescription }}
                    </option>
                  </b-form-select>
                </b-form-group>
              </b-col>
              <b-col lg="2" v-if="loadingCatgInformation">
                <br />
                <br />
                <b-spinner variant="primary" small /> Loading...
              </b-col>
            </b-row>
            <b-row>
              <b-row v-if="clID">
                <b-col xl="6" lg="12">
                  <div>
                    <div class="mt-3 border border-dashed rounded p-2 py-4">
                      <b-card-title tag="h4"
                        >Catalog Information :</b-card-title
                      >
                      <b-table-simple responsive borderless class="m-0">
                        <b-tbody>
                          <b-tr>
                            <b-td>
                              <p class="mb-0">Catalog Name :</p>
                            </b-td>
                            <b-td class="px-2 text-dark fw-medium fs-14">{{
                              catalogVersions.filter(
                                (item) => item.clID === clID,
                              )[0]?.clvDescription
                            }}</b-td>
                          </b-tr>
                          <b-tr>
                            <b-td>
                              <p class="mb-0">Ver no:</p>
                            </b-td>
                            <b-td class="px-2 text-dark fw-medium fs-14">{{
                              catalogVersions.filter(
                                (item) => item.clID === clID,
                              )[0]?.clvVerNo
                            }}</b-td>
                          </b-tr>
                          <b-tr>
                            <b-td>
                              <p class="mb-0">Effective on :</p>
                            </b-td>
                            <b-td class="px-2 text-dark fw-medium fs-14">{{
                              formatDateTimeUS(
                                catalogVersions.filter(
                                  (item) => item.clID === clID,
                                )[0]?.clvEffective,
                              )
                            }}</b-td>
                          </b-tr>
                          <b-tr>
                            <b-td>
                              <p class="mb-0">Inactive on :</p>
                            </b-td>
                            <b-td class="px-2 text-dark fw-medium fs-14">{{
                              formatDateTimeUS(
                                catalogVersions.filter(
                                  (item) => item.clID === clID,
                                )[0]?.clvInactive,
                              )
                            }}</b-td>
                          </b-tr>
                        </b-tbody>
                      </b-table-simple>
                    </div>
                  </div>
                  <div class="mt-2 mb-2">
                    <h5>
                      Download the import excel template:
                      <b-button
                        type="button"
                        variant="outline-success"
                        pill
                        class="btn-icon"
                        size="sm"
                        @click="downloadTemplate"
                      >
                        <i class="ti ti-file-download fs-18"></i>
                      </b-button>
                    </h5>
                  </div>
                </b-col>
                <b-col xl="6" lg="12">
                  <div class="">
                    <ExcelReader
                      :reset-flag="resetExcel"
                      @data-loaded="processExcelData"
                      @data-confirmed="handleExcelConfirmed"
                      @data-cleared="handleDataCleared"
                      @error="handleExcelError"
                      :clID="clID"
                      :productsVersions="productsVersions"
                      :catalogVersions="catalogVersions"
                    />
                  </div>
                </b-col>
              </b-row>
            </b-row>
            <b-row v-if="clID" class="mt-1">
              <hr />
              <h4>Product versions</h4>
              <br />
            </b-row>
            <b-row v-if="clID">
              <b-col>
                <div class="row m-2">
                  <div
                    class="col d-flex align-items-center justify-content-between gap-2 flex-wrap"
                  >
                    <div class="d-flex align-items-center gap-3">
                      <span>Display</span>
                      <select
                        v-model="pageSize"
                        class="form-select form-select-sm w-auto"
                      >
                        <option
                          v-for="option in options"
                          :key="option"
                          :value="option"
                        >
                          {{ option }}
                        </option>
                      </select>
                      <b-button
                        type="button"
                        variant="outline-dark"
                        class="col-md-2 btn-icon"
                        size="sm"
                        title="Export All to Excel"
                        @click="exportToExcelAll()"
                      >
                        <b-spinner
                          v-if="loadingExport"
                          small
                          class="m-1"
                        ></b-spinner>

                        <i class="ti ti-file-type-xls fs-16"></i>
                      </b-button>
                      <b-button
                        type="button"
                        variant="outline-dark"
                        class="col-md-2 btn-icon"
                        size="sm"
                        title="Refresh Sales Orders"
                        @click="loadData()"
                        ><i class="ti ti-refresh fs-16"></i>
                      </b-button>
                    </div>

                    <div class="d-flex align-items-center position-relative">
                      <label for="search" class="me-2">Search:</label>
                      <input
                        id="search"
                        v-model="search"
                        type="text"
                        class="form-control form-control-sm w-auto pe-4"
                        placeholder="Search products..."
                        autocomplete="off"
                      />
                      <i
                        v-if="search"
                        class="ti ti-x position-absolute end-0 me-2"
                        style="cursor: pointer; font-size: 16px"
                        @click="search = ''"
                        title="Clear search"
                      ></i>
                    </div>
                  </div>
                </div>

                <!-- Wrapper with position relative for overlay -->
                <div class="table-wrapper position-relative">
                  <!-- Loading overlay with transition -->
                  <transition name="fade">
                    <div v-if="loadingData" class="table-overlay">
                      <div class="overlay-content">
                        <b-spinner variant="primary" />
                        <span class="ms-2">Loading...</span>
                      </div>
                    </div>
                  </transition>

                  <b-table-simple
                    small
                    hover
                    responsive
                    class="table-custom table-centered table-sm table-nowrap mb-0 m-2"
                  >
                    <b-thead class="table-dark">
                      <b-tr>
                        <b-th>Product</b-th>
                        <b-th>Ver No</b-th>
                        <b-th>Description</b-th>
                        <b-th>Version Tag</b-th>
                        <b-th>Product Class</b-th>
                        <b-th style="width: 160px">Price</b-th>
                      </b-tr>
                    </b-thead>
                    <b-tbody>
                      <b-tr
                        v-if="productsVersions && productsVersions.length > 0"
                        v-for="(product, idx) in productsVersions"
                        :key="idx"
                      >
                        <b-td>{{ product.pdCode }}</b-td>
                        <b-td>{{ product.pdvVerNo }}</b-td>
                        <b-td>{{ product.pdvDescription }}</b-td>
                        <b-td>{{ product.pdvVersionTag }}</b-td>
                        <b-td>{{ product.pdgDescription }}</b-td>
                        <b-td>
                          <div v-if="pdCodeEdit != product.pdCode">
                            <b-badge
                              :variant="null"
                              class="badge-outline-dark"
                              style="font-size: 12px; cursor: pointer"
                              @click="editPrice(product.pdCode)"
                              >$ {{ formatPrice(product.TotalCost) }}</b-badge
                            >
                          </div>
                          <div
                            v-if="pdCodeEdit == product.pdCode"
                            class="d-flex align-items-center"
                          >
                            <input
                              ref="priceInput"
                              class="form-control form-control-sm"
                              type="text"
                              style="
                                width: 70px;
                                height: 10px;
                                padding: 0.2rem 0.4rem;
                                font-size: 0.73rem;
                                font-weight: bold;
                              "
                              v-model="newPrice"
                            />

                            <b-button
                              type="button"
                              variant="outline-primary"
                              class="btn-icon ms-1 btn-tiny"
                              size="sm"
                              @click="updatePrice(product.pdCode)"
                              ><i class="ti ti-check fs-12"></i>
                            </b-button>
                            <b-button
                              type="button"
                              variant="outline-dark"
                              class="btn-icon ms-1 btn-tiny"
                              size="sm"
                              @click="cancelEditPrice()"
                              ><i class="ti ti-x fs-12"></i>
                            </b-button>
                          </div>
                        </b-td>
                      </b-tr>
                      <b-tr v-else>
                        <b-td colspan="6" class="text-center">
                          No data available ...
                        </b-td>
                      </b-tr>
                    </b-tbody>
                  </b-table-simple>
                </div>

                <div class="m-3">
                  <Pagination
                    v-model="pageNumber"
                    :total-items="unfilteredTotalCount"
                    :page-size="pageSize"
                  />
                </div>
              </b-col>
            </b-row>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>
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
  nextTick,
} from "vue";
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/dist/sweetalert2.css";
type TVueSwalInstance = typeof Swal & typeof Swal.fire;

import { usePagination } from "@/composables/usePaginationComposable";
import Pagination from "@/composables/Pagination.vue";
import { usePermissions } from "@/composables/usePermissions";
import ExcelReader from "./components/ExcelReader.vue";
import Inputmask from "inputmask";
import ExcelJS from "exceljs";
import saveAs from "file-saver";

const { can } = usePermissions();

const { proxy } = getCurrentInstance()!;

const catalogVersions = ref<any[]>([]);
const clID = ref<number | null>(7);
const loadingData = ref<boolean>(false);
const loadingCatgInformation = ref<boolean>(false);
const pdCodeEdit = ref<any>(null);
const newPrice = ref<number | null>(null);
const priceInput = ref<HTMLInputElement | null>(null);
const loadingExport = ref<boolean>(false);

// Table interface
interface Data {
  clID: number;
  clvVerNo: number;
  pdCode: string;
  pdDescription: string;
  pdvVerNo: string;
  pdvDescription: string;
  pdgDescription: string;
  pdvVersionTag: string;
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
  if (!clID.value || clID.value === 0) {
    productsVersions.value = [];
    return {
      data: [],
      totalCount: 0,
      unfilteredTotalCount: 0,
    };
  }
  let clvVerNo = computed(() => {
    const version = catalogVersions.value.find(
      (item) => item.clID === clID.value,
    );
    return version ? version.clvVerNo : null;
  });
  loadingData.value = true;
  const response = await proxy?.$axios.get("/CatalogPrices/ProductVersions", {
    params: {
      clID: clID.value,
      clvVerNo: clvVerNo.value,
      pageNumber,
      pageSize,
      search,
    },
  });
  loadingData.value = false;
  return {
    data: response?.data.data as Data[],
    totalCount: response?.data.totalCount as number,
    unfilteredTotalCount: response?.data.unfilteredTotalCount as number,
  };
};

// Table interface
interface Data {
  clID: number;
  userId: number;
  userName: string;
  eventType: string;
  message: string;
  createdAt: string;
}

const {
  items: productsVersions,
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

const formatDateTimeUS = (date: string | null) => {
  if (!date) return "";
  const dateObj = new Date(date);
  return dateObj.toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

onMounted(async () => {
  // Fetch catalog versions or any other data if needed
  await getCatalogVersions();
  await loadData();
});

const getCatalogVersions = async () => {
  try {
    loadingCatgInformation.value = true;
    const response = await proxy?.$axios.get("/CatalogPrices/CatalogVersions");

    catalogVersions.value = response?.data;
    loadingCatgInformation.value = false;
  } catch (error: any) {
    if (error.code === "ERR_NETWORK") {
      loadingCatgInformation.value = false;
      Swal.fire(
        "Network Error",
        "Unable to connect to the server. Please check your internet connection and try again.",
        "error",
      );
    } else {
      loadingCatgInformation.value = false;

      Swal.fire(
        "Error",
        "An error occurred while loading the data. Please try again later.",
        "error",
      );
    }
  }
};
watch(clID, async (newValue, oldValue) => {
  await loadData();
});

const editPrice = async (pdCode: string) => {
  pdCodeEdit.value = pdCode;
  const product = productsVersions.value.find((p) => p.pdCode === pdCode);
  newPrice.value = (product?.TotalCost || 0).toString();

  await nextTick();

  if (priceInput.value) {
    const im = new Inputmask({
      alias: "numeric",
      groupSeparator: ",",
      digits: 4,
      digitsOptional: true,
      prefix: "",
      placeholder: "0",
      autoUnmask: true,
      removeMaskOnSubmit: true,
      rightAlign: false,
      allowMinus: false,
      min: 0,
    });
    im.mask(priceInput.value);
    priceInput.value.focus();
  }
};
const cancelEditPrice = () => {
  pdCodeEdit.value = null;
  newPrice.value = null;
};
const formatPrice = (price: number | null | undefined) => {
  if (price === null || price === undefined || price === 0) {
    return "0.00";
  }
  return price.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};
const updatePrice = async (pdCode: string) => {
  try {
    const response = await proxy?.$axios.post("/CatalogPrices/UpdatePrice", {
      clID: clID.value,
      pdCode: pdCode,
      pdID: productsVersions.value.find((p) => p.pdCode === pdCode)?.pdID,
      clvVerNo: catalogVersions.value.find((item) => item.clID === clID.value)
        ?.clvVerNo,
      newPrice: Number(newPrice.value),
    });
    pdCodeEdit.value = null;
    newPrice.value = null;
    await loadData();
  } catch (error) {
    Swal.fire(
      "Error",
      "An error occurred while updating the price. Please try again later.",
      "error",
    );
    return;
  }
};
interface ExcelData {
  headers: string[];
  rows: string[][];
}
const resetExcel = ref<boolean>(false);

const processExcelData = (data: ExcelData) => {
  // The modal will open automatically in the ExcelReader component
};

const handleExcelConfirmed = async (data: ExcelData) => {
  await loadData();
};

const handleDataCleared = () => {
  //data cleared from ExcelReader component
  resetExcel.value = true;
};

const handleExcelError = (error: string) => {
  // Handle error from ExcelReader component
  Swal.fire("Error", error, "error");
};

const exportToExcelAll = async () => {
  try {
    loadingExport.value = true;
    let clvVerNo = computed(() => {
      const version = catalogVersions.value.find(
        (item) => item.clID === clID.value,
      );
      return version ? version.clvVerNo : null;
    });
    const response = await proxy?.$axios.get("/CatalogPrices/ProductVersions", {
      params: {
        clID: clID.value,
        clvVerNo: clvVerNo.value,
        pageNumber: 1,
        pageSize: 1000000,
        search,
      },
    });
    const data = response?.data.data as Data[];
    exportToExcel(data, 1);
    loadingExport.value = false;
  } catch (error) {
    loadingExport.value = false;
    Swal.fire("Error", "An error occurred while exporting the data.", "error");
  }
};

const exportToExcel = async (tableData: any[], type: number) => {
  const filtered = removeColumns(tableData, [
    "cvpvIsActive",
    "sttValue",
    "sttValue__Color__",
    "sttDescription",
    "sttDescription__Color__",
    "pdvAllowsSubProducts",
    "TotalCount",
    "UnfilteredTotalCount",
  ]);
  const transformed = transformData(filtered, type);

  // Create a new workbook and worksheet
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Data");

  // Get column headers from the first row of data
  if (transformed.length > 0) {
    const headers = Object.keys(transformed[0]);
    worksheet.columns = headers.map((header) => ({
      header: header,
      key: header,
      width: 15,
    }));

    // Add rows
    filtered.forEach((row) => {
      const newRow = { ...row };

      // Transform dates
      if (row.pdvEffective) {
        newRow.pdvEffective = new Date(row.pdvEffective).toLocaleDateString();
      }
      if (row.pdvInactive) {
        newRow.pdvInactive = new Date(row.pdvInactive).toLocaleDateString();
      }

      const excelRow = worksheet.addRow(newRow);

      // Apply currency format to TotalCost column
      const totalCostColumnIndex = headers.indexOf("TotalCost") + 1;
      if (totalCostColumnIndex > 0) {
        const cell = excelRow.getCell(totalCostColumnIndex);
        // Keep the original numeric value
        const numericValue = row.TotalCost ?? 0;
        cell.value = numericValue;
        // Format to show minimum 2 decimals and up to 10 decimals
        cell.numFmt = "$#,##0.00##########";
      }
    });

    // Style the header row
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFE0E0E0" },
    };
  }

  // Generate Excel file
  const buffer = await workbook.xlsx.writeBuffer();
  const file = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  let today = new Date();
  const date =
    today.getFullYear() +
    "/" +
    (today.getMonth() + 1) +
    "/" +
    today.getDate() +
    " " +
    today.getHours() +
    ":" +
    today.getMinutes();
  let catalogName = catalogVersions.value.find(
    (item) => item.clID === clID.value,
  )?.clvDescription;
  saveAs(file, `ProductPrices_${catalogName}_${date}.xlsx`);
};
const removeColumns = (data: any[], columnsToRemove: string[]) => {
  return data.map((row) => {
    const newRow = { ...row };
    columnsToRemove.forEach((col) => delete newRow[col]);
    return newRow;
  });
};
const transformData = (data: any[], type: number) => {
  if (type === 1) {
    return data.map((row) => ({
      ...row,

      pdvEffective: new Date(row.pdvEffective).toLocaleDateString(),
      pdvInactive: new Date(row.pdvInactive).toLocaleDateString(),
      TotalCost: row.TotalCost
        ? row.TotalCost.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })
        : "0.00",
    }));
  } else {
    return data.map((row) => ({
      ...row,
    }));
  }
};

const downloadTemplate = () => {
  const link = document.createElement("a");
  link.href = "/templates/ProductPricesImportTemplate.xlsx";
  link.download = "ProductPricesImportTemplate.xlsx";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
</script>
<style scoped>
/* Table wrapper for overlay */
.table-wrapper {
  position: relative;
  min-height: 200px;
}

/* Overlay styles */
.table-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  backdrop-filter: blur(2px);
}

[data-bs-theme="dark"] .table-overlay {
  background-color: rgba(0, 0, 0, 0.85);
}

.overlay-content {
  display: flex;
  align-items: center;
  background-color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  font-size: 1rem;
  color: #333;
}

[data-bs-theme="dark"] .overlay-content {
  background-color: #1a1d20;
  color: #e3e6e9;
  box-shadow: 0 2px 8px rgba(255, 255, 255, 0.1);
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}

/* Skeleton Loader table */
.skeleton {
  height: 1rem;
  width: 100%;
  border-radius: 4px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.btn-tiny {
  padding: 0.1rem 0.2rem;
  font-size: 0.65rem;
  line-height: 1;
  min-width: 20px;
  height: 28px;
}

.btn-tiny i {
  font-size: 0.65rem;
}

/* Styles for outline-dark buttons in dark theme */
[data-bs-theme="dark"] .btn-outline-dark,
.dark-mode .btn-outline-dark {
  border-color: #6c757d !important;
  color: #f8f9fa !important;
}

[data-bs-theme="dark"] .btn-outline-dark:hover,
.dark-mode .btn-outline-dark:hover {
  background-color: #495057 !important;
  border-color: #495057 !important;
  color: #ffffff !important;
}

[data-bs-theme="dark"] .btn-outline-dark i,
.dark-mode .btn-outline-dark i {
  color: #b9c1c7 !important;
}

[data-bs-theme="dark"] .btn-outline-dark .b-spinner,
.dark-mode .btn-outline-dark .b-spinner {
  color: #f8f9fa !important;
}
</style>
