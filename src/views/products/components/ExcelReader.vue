<template>
  <div class="">
    <div class="">
      <div class="card shadow-none">
        <div class="card-body">
          <div
            class="border border-2 border-primary border-dashed rounded p-5 text-center upload-area"
            @dragover.prevent="isDragging = true"
            @dragleave.prevent="isDragging = false"
            @drop.prevent="handleDrop"
            @click="triggerFileInput"
            :class="{ 'bg-light': isDragging }"
          >
            <svg
              class="mb-3"
              width="48"
              height="48"
              fill="currentColor"
              viewBox="0 0 16 16"
              style="color: #6c757d"
            >
              <path
                fill-rule="evenodd"
                d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2Z"
              />
            </svg>
            <div>
              <label
                class="form-label mb-2 fw-semibold"
                style="cursor: pointer; font-size: 1.1rem"
              >
                Drop files here or click to upload.
              </label>
              <input
                ref="fileInput"
                type="file"
                accept=".xlsx,.xlsb,.xlsm,.xls"
                @change="handleFileSelect"
                class="d-none"
              />
            </div>
            <p class="text-muted small mb-0">
              Import excel files, accepted formats: .xlsx, .xlsb, .xlsm, .xls
            </p>
          </div>
          <div v-if="fileName" class="alert alert-info" role="alert">
            <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <svg
                  class="me-2"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M5 4a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1H5zm-.5 2.5A.5.5 0 0 1 5 6h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zM5 8a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1H5zm0 2a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1H5z"
                  />
                  <path
                    d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2zm10-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1z"
                  />
                </svg>
                <div>
                  Uploaded file: <strong>{{ fileName }}</strong>
                </div>
              </div>

              <button
                type="button"
                @click="cleanData"
                class="btn btn-outline-danger rounded-pill btn-icon btn-sm"
              >
                <i class="ti ti-trash"></i>
              </button>
            </div>
          </div>

          <div v-if="loading" class="alert alert-info" role="alert">
            <div class="d-flex align-items-center">
              <b-spinner variant="primary" small class="me-2" />
              <span>Processing Excel file...</span>
            </div>
          </div>

          <div v-if="error" class="alert alert-danger" role="alert">
            <svg
              class="me-2"
              width="16"
              height="16"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path
                d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
              />
            </svg>
            {{ error }}
          </div>

          <div
            v-if="excelData && !error"
            class="alert alert-success"
            role="alert"
          >
            <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <svg
                  class="me-2"
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path
                    d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"
                  />
                </svg>
                <div>
                  <strong>{{ excelData.rows.length }}</strong> rows loaded with
                  <strong>{{ excelData.headers.length }}</strong> columns
                </div>
              </div>

              <button
                type="button"
                @click="showModal"
                class="btn btn-primary btn-sm"
              >
                <i class="ti ti-eye me-1"></i> View Data
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <b-modal
      v-model="modalVisible"
      title="Excel Data Preview"
      size="xl"
      scrollable
      hide-footer
    >
      <div v-if="excelData">
        <h4>Catalog: {{ catalogName }}</h4>
        <div class="mb-2 mt-2">
          <strong>Total Rows:</strong> {{ excelData.rows.length }} |
          <strong>Total Columns:</strong> {{ excelData.headers.length }}
        </div>

        <div class="table-responsive" style="max-height: 500px">
          <table class="table table-bordered table-sm table-hover">
            <thead class="table-dark sticky-top">
              <tr>
                <th style="width: 50px">#</th>
                <th
                  v-for="(header, idx) in excelData.headers"
                  :key="idx"
                  class="text-nowrap"
                >
                  {{ header }}
                </th>
                <th style="width: 50px">Imported</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, rowIdx) in excelData.rows" :key="rowIdx">
                <td class="text-muted">{{ rowIdx + 1 }}</td>
                <td
                  v-for="(cell, cellIdx) in row"
                  :key="cellIdx"
                  class="text-nowrap"
                >
                  {{ cell }}
                </td>
                <td class="text-nowrap text-center">
                  <template
                    v-if="!excelData.rowStatus || !excelData.rowStatus[rowIdx]"
                  >
                    <i
                      v-b-tooltip.hover
                      title="Not yet imported"
                      class="ti ti-alert-circle text-warning"
                    ></i>
                  </template>
                  <template v-else-if="excelData.rowStatus[rowIdx].imported">
                    <i
                      v-b-tooltip.hover
                      title="Successfully imported"
                      class="ti ti-circle-check text-success"
                    ></i>
                  </template>
                  <template v-else>
                    <i
                      v-b-tooltip.hover
                      :title="
                        excelData.rowStatus[rowIdx].error ||
                        'Import failed - Not found product'
                      "
                      class="ti ti-xbox-x text-danger"
                    ></i>
                  </template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div>
          <small class="text-muted"
            >* Before to import, make sure you selected the correct catalog:
            {{ catalogName }}.</small
          >
        </div>
        <!-- Error-->
        <div v-if="error" class="alert alert-danger mt-2" role="alert">
          <svg
            class="me-2"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path
              d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
            />
          </svg>
          {{ error }}
        </div>

        <div class="alert alert-info mt-2" role="alert" v-if="importing">
          <div class="d-flex align-items-center">
            <b-spinner variant="primary" small class="me-2" />
            <span>Importing data, please wait...</span>
          </div>
        </div>
        <div class="alert alert-success mt-2" role="alert" v-if="imported">
          <div class="d-flex align-items-center">
            <span>Import completed successfully.</span>
          </div>
        </div>

        <div class="mt-3 d-flex justify-content-end gap-2">
          <button
            type="button"
            @click="modalVisible = false"
            class="btn btn-dark"
          >
            Close
          </button>
          <button
            type="button"
            @click="confirmImport"
            class="btn btn-primary"
            :disabled="imported || importing || !!error"
          >
            <b-spinner v-if="importing" small class="me-2" />
            <i v-else class="ti ti-check me-1"></i> Confirm Import
          </button>
        </div>
      </div>
    </b-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, getCurrentInstance } from "vue";
import * as ExcelJS from "exceljs";
const { proxy } = getCurrentInstance()!;

interface ExcelData {
  headers: string[];
  rows: string[][];
  rowStatus?: Array<{ imported: boolean; error?: string }>;
}

const emit = defineEmits<{
  "data-loaded": [data: ExcelData];
  "data-cleared": [];
  "data-confirmed": [data: ExcelData];
  error: [error: string];
  "file-selected": [fileName: string];
}>();

const props = defineProps<{
  resetFlag?: boolean;
  expectedColumns?: number;
  clID: number;
  productsVersions: Array<{ pdID: number; pdCode: string }>;
  catalogVersions: Array<{ clID: number; clvVerNo: number }>;
}>();

watch(
  () => props.resetFlag,
  (newVal) => {
    if (newVal) {
      cleanData();
    }
  }
);

const excelData = ref<ExcelData | null>(null);
const fileName = ref<string>("");
const error = ref<string>("");
const loading = ref<boolean>(false);
const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref<boolean>(false);
const modalVisible = ref<boolean>(false);
const catalogName = ref<any>("");
const importing = ref<boolean>(false);
const imported = ref<boolean>(false);
let clID = ref<any>("");

const parseExcel = async (file: File): Promise<ExcelData> => {
  const workbook = new ExcelJS.Workbook();
  const arrayBuffer = await file.arrayBuffer();

  await workbook.xlsx.load(arrayBuffer);

  const worksheet = workbook.worksheets[0];

  if (!worksheet) {
    throw new Error("No worksheet found in the Excel file.");
  }

  const headers: string[] = [];
  const rows: string[][] = [];

  // Determine the number of columns based on the first row
  const columnCount = worksheet.columnCount || 0;

  if (columnCount === 0) {
    throw new Error("No columns found in the Excel file.");
  }

  // Get headers from first row - read all columns up to columnCount
  const headerRow = worksheet.getRow(2);
  const cellD1 = worksheet.getCell("D1");
  catalogName.value = worksheet.getCell("C1").value;

  // try to extract clID from cell D1
  if (cellD1.value !== null && cellD1.value !== undefined) {
    if (typeof cellD1.value === "object") {
      const cellObj = cellD1.value as any;

      // if has formula with result
      if (cellObj.result !== undefined && cellObj.result !== null) {
        clID.value = cellObj.result;
      }
      // if has sharedFormula with calculated value
      else if (cellObj.sharedFormula && cellD1.result !== undefined) {
        clID.value = cellD1.result;
      }
      // try to use formatted text
      else if (cellD1.text) {
        clID.value = cellD1.text;
      }
      // last resort: use raw value
      else if (cellD1.value) {
        clID.value = cellD1.value;
      }
    } else {
      // Simple value (not a formula)
      clID.value = cellD1.value;
    }
  }

  for (let colNumber = 1; colNumber <= columnCount; colNumber++) {
    const cell = headerRow.getCell(colNumber);
    let value = "";

    if (cell.value !== null && cell.value !== undefined) {
      if (cell.value instanceof Date) {
        // Date
        value = cell.value.toLocaleDateString();
      } else if (typeof cell.value === "object") {
        const cellObj = cell.value as any;
        // Check for formula result
        if (cellObj.result !== undefined) {
          const result = cellObj.result;
          value =
            result !== null && result !== undefined
              ? result.toString()
              : `Column ${colNumber}`;
        } else if (cellObj.richText) {
          value = cellObj.richText.map((rt: any) => rt.text).join("");
        } else if (cellObj.text !== undefined) {
          value = cellObj.text?.toString() || `Column ${colNumber}`;
        } else {
          value = String(cell.value);
        }
      } else {
        value = cell.value.toString();
      }
    }

    headers.push(value || `Column ${colNumber}`);
  }

  // Validate expected columns if specified (now just a warning, not an error)
  if (props.expectedColumns && headers.length !== props.expectedColumns) {
  }

  // Get data rows (skip header row)
  worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (rowNumber === 1 || rowNumber === 2) return; // Skip header row

    const rowData: string[] = [];

    // Read all columns up to columnCount
    for (let colNumber = 1; colNumber <= columnCount; colNumber++) {
      const cell = row.getCell(colNumber);
      let value = "";

      if (cell.value !== null && cell.value !== undefined) {
        // Handle different cell types
        if (cell.value instanceof Date) {
          // Date
          value = cell.value.toLocaleDateString();
        } else if (typeof cell.value === "object") {
          const cellObj = cell.value as any;
          // Check for formula first
          if (cellObj.result !== undefined) {
            // Formula - use the calculated result
            const result = cellObj.result;
            if (result !== null && result !== undefined) {
              value = result.toString();
            }
          } else if (cellObj.richText) {
            // Rich text
            value = cellObj.richText.map((rt: any) => rt.text).join("");
          } else if (cellObj.text !== undefined) {
            // Hyperlink or other text object
            value = cellObj.text?.toString() || "";
          } else {
            // Fallback para otros objetos
            value = String(cell.value);
          }
        } else {
          // Primitive types (string, number, boolean)
          value = cell.value.toString();
        }
      }

      rowData.push(value);
    }

    // Only add rows that have at least one non-empty cell
    if (rowData.some((cell) => cell.trim() !== "")) {
      rows.push(rowData);
    }
  });

  if (rows.length === 0) {
    throw new Error("No data rows found in the Excel file.");
  }

  return { headers, rows };
};

const handleFileSelect = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (!file) return;

  const validExtensions = [".xlsx", ".xlsb", ".xlsm", ".xls"];
  const isValidFile = validExtensions.some((ext) =>
    file.name.toLowerCase().endsWith(ext)
  );

  if (!isValidFile) {
    error.value =
      "Please select a valid Excel file (.xlsx, .xlsb, .xlsm, .xls)";
    return;
  }

  fileName.value = file.name;
  error.value = "";
  loading.value = true;

  emit("file-selected", file.name);

  try {
    const parsed = await parseExcel(file);
    excelData.value = parsed;
    loading.value = false;

    emit("data-loaded", parsed);

    // Automatically show modal after successful load
    setTimeout(() => {
      modalVisible.value = true;
    }, 300);
  } catch (err) {
    loading.value = false;
    const errorMessage =
      err instanceof Error ? err.message : "Error processing Excel file";
    error.value = errorMessage;
    excelData.value = null;

    emit("error", errorMessage);
  }
};

const handleDrop = (event: DragEvent) => {
  isDragging.value = false;
  const file = event.dataTransfer?.files[0];
  if (file && fileInput.value) {
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    fileInput.value.files = dataTransfer.files;

    const changeEvent = new Event("change", { bubbles: true });
    fileInput.value.dispatchEvent(changeEvent);
  }
};

const triggerFileInput = () => {
  fileInput.value?.click();
};

const showModal = () => {
  modalVisible.value = true;
};

const confirmImport = async () => {
  if (excelData.value) {
    const excelClID = Number(clID.value);
    const propsClID = Number(props.clID);

    if (propsClID !== excelClID) {
      error.value =
        "Please select a valid catalog before confirming import. This catalog ID does not match the one in the Excel file.";
      return;
    } else {
      importing.value = true;
      error.value = "";
      excelData.value.rowStatus = excelData.value.rows.map(() => ({
        imported: false,
        error: undefined,
      }));
      for (let i = 0; i < excelData.value.rows.length; i++) {
        const row = excelData.value.rows[i];
        const pdCode = row[1]; // Assuming pdCode is in the first column
        const priceStr = row[3]; // Assuming price is in the second column

        const newPriceValue = parseFloat(priceStr.replace(/[^0-9.-]+/g, "")); // Clean and convert to number

        if (pdCode && !isNaN(newPriceValue)) {
          try {
            const response = await updatePrice(pdCode, newPriceValue);

            if (response && response.status === 200) {
              //update successful
              excelData.value.rowStatus[i] = {
                imported: true,
                error: undefined,
              };
            } else {
              // Failed to update
              excelData.value.rowStatus[i] = {
                imported: false,
                error: "Failed to update",
              };
            }
          } catch (err) {
            // Error during update
            excelData.value.rowStatus[i] = {
              imported: false,
              error:
                err instanceof Error ? err.message : "Error updating price",
            };
          }
        } else {
          // Invalid data
          excelData.value.rowStatus[i] = {
            imported: false,
            error: "Invalid data",
          };
        }
      }
    }
    emit("data-confirmed", excelData.value);
    importing.value = false;
    imported.value = true;
  }
};

const updatePrice = async (pdCode: string, newPriceValue: number) => {
  try {
    const response = await proxy?.$axios.post("/CatalogPrices/UpdatePrice", {
      clID: props.clID,
      pdCode: pdCode,
      pdID: props.productsVersions.find((p) => p.pdCode === pdCode)?.pdID,
      clvVerNo: props.catalogVersions.find((item) => item.clID === props.clID)
        ?.clvVerNo,
      newPrice: Number(newPriceValue),
    });
    return response;
  } catch (error) {
    return;
  }
};

const getColumnNames = (): string[] => {
  return excelData.value?.headers || [];
};

const getColumnData = (columnName: string): string[] => {
  if (!excelData.value) return [];

  const columnIndex = excelData.value.headers.indexOf(columnName);
  if (columnIndex === -1) return [];

  return excelData.value.rows.map((row) => row[columnIndex] || "");
};

const getColumnsAsObject = (): Record<string, string[]> => {
  if (!excelData.value) return {};

  const result: Record<string, string[]> = {};

  excelData.value.headers.forEach((header, index) => {
    result[header] = excelData.value!.rows.map((row) => row[index] || "");
  });

  return result;
};

const findColumn = (searchTerm: string): string | null => {
  if (!excelData.value) return null;

  const found = excelData.value.headers.find((header) =>
    header.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return found || null;
};

defineExpose({
  getColumnNames,
  getColumnData,
  getColumnsAsObject,
  findColumn,
  excelData,
});

const cleanData = () => {
  excelData.value = null;
  fileName.value = "";
  error.value = "";
  loading.value = false;
  modalVisible.value = false;
  importing.value = false;
  imported.value = false;
  if (fileInput.value) {
    fileInput.value.value = "";
  }

  emit("data-cleared");
};

watch(excelData, (newValue, oldValue) => {
  if (!newValue && oldValue) {
    emit("data-cleared");
  }
});
</script>

<style scoped>
.upload-area {
  cursor: pointer;
  transition: all 0.3s ease;
}

.upload-area:hover {
  background-color: #f8f9fa;
  border-color: #0d6efd !important;
}

[data-bs-theme="dark"] .upload-area:hover {
  background-color: #1d1d1d !important;
  border-color: #0d6efd !important;
}

.table-responsive {
  max-height: 600px;
  overflow-y: auto;
}

.sticky-top {
  position: sticky;
  top: 0;
  z-index: 10;
}
</style>
