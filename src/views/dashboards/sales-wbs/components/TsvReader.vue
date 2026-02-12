<template>
  <div class="">
    <div class="">
      <div class="card shadow-none">
        <div class="card-body">
          <!-- Header -->
          <div class="d-flex align-items-center mb-4">
            <svg
              class="me-3"
              width="32"
              height="32"
              fill="currentColor"
              viewBox="0 0 16 16"
              style="color: #0d6efd"
            >
              <path
                d="M5 4a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1H5zm-.5 2.5A.5.5 0 0 1 5 6h6a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5zM5 8a.5.5 0 0 0 0 1h6a.5.5 0 0 0 0-1H5zm0 2a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1H5z"
              />
              <path
                d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2zm10-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1z"
              />
            </svg>
            <h1 class="h2 mb-0 fw-bold">TSV File Reader</h1>
          </div>

          <!-- Upload Area -->
          <div
            class="border border-2 border-primary border-dashed rounded p-5 text-center mb-4 upload-area"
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
                accept=".tsv,.txt"
                @change="handleFileSelect"
                class="d-none"
              />
            </div>
            <p class="text-muted small mb-0">Accepted formats: .tsv, .txt</p>
          </div>

          <!-- File Name -->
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

          <!-- Error Message -->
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
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

interface TsvData {
  headers: string[];
  rows: string[][];
}

const emit = defineEmits<{
  "data-loaded": [data: TsvData];
  "data-cleared": [];
  error: [error: string];
  "file-selected": [fileName: string];
}>();

const props = defineProps<{
  resetFlag: boolean;
}>();

watch(
  () => props.resetFlag,
  (newVal) => {
    if (newVal) {
      cleanData();
    }
  }
);

const tsvData = ref<TsvData | null>(null);
const fileName = ref<string>("");
const error = ref<string>("");
const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref<boolean>(false);

const parseTsv = (content: string): TsvData => {
  const lines = content.split("\n").filter((line) => line.trim() !== "");

  if (lines.length === 0) {
    throw new Error("The file is empty or contains no valid data.");
  }

  let headerIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (
      line.includes("Qty\t") ||
      line.includes("#\tQty\t") ||
      (line.includes("User code") && line.includes("Width"))
    ) {
      headerIndex = i;
      break;
    }
  }

  if (headerIndex === -1) {
    headerIndex = 0;
  }

  let headers = lines[headerIndex].split("\t").map((h) => h.trim());

  if (!headers.includes("Price") && headers.length < 9) {
    headers = [
      "#",
      "Qty",
      "User code",
      "Width",
      "Height",
      "Depth",
      "Left-Right",
      "Price",
      "Hng",
    ];
  }

  const dataLines = lines.slice(headerIndex + 1);

  const rows = dataLines
    .filter((line) => {
      const cells = line.split("\t");

      const firstCell = cells[0]?.trim() || "";

      if (firstCell === "" && cells.length < 3) return false;
      if (line.includes("Print date:") || line.includes("Page ")) return false;
      if (line.includes("Number of items")) return false;

      return true;
    })
    .map((line) => {
      const cells = line.split("\t").map((cell) => cell.trim());

      if (cells.length < headers.length && cells.length >= 6) {
        const lastCell = cells[cells.length - 1];
        const parts = lastCell.split("/\s+/").map((p) => p.trim());
        if (parts.length >= 3) {
          cells.splice(cells.length - 1, 1, parts[0], parts[1], parts[2]);
        }
      }

      return cells.slice(0, headers.length);
    });

  return { headers, rows };
};

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (!file) return;

  if (!file.name.endsWith(".tsv") && !file.name.endsWith(".txt")) {
    error.value = "Please select a .tsv or .txt file";
    return;
  }

  fileName.value = file.name;
  error.value = "";

  emit("file-selected", file.name);

  const reader = new FileReader();

  reader.onload = (e) => {
    try {
      const content = e.target?.result as string;
      const parsed = parseTsv(content);
      tsvData.value = parsed;

      emit("data-loaded", parsed);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Error processing file";
      error.value = errorMessage;
      tsvData.value = null;

      emit("error", errorMessage);
    }
  };

  reader.onerror = () => {
    const errorMessage = "Error reading file";
    error.value = errorMessage;
    tsvData.value = null;

    emit("error", errorMessage);
  };

  reader.readAsText(file);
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

const getColumnNames = (): string[] => {
  return tsvData.value?.headers || [];
};

const getColumnData = (columnName: string): string[] => {
  if (!tsvData.value) return [];

  const columnIndex = tsvData.value.headers.indexOf(columnName);
  if (columnIndex === -1) return [];

  return tsvData.value.rows.map((row) => row[columnIndex] || "");
};

const getColumnsAsObject = (): Record<string, string[]> => {
  if (!tsvData.value) return {};

  const result: Record<string, string[]> = {};

  tsvData.value.headers.forEach((header, index) => {
    result[header] = tsvData.value!.rows.map((row) => row[index] || "");
  });

  return result;
};

const findColumn = (searchTerm: string): string | null => {
  if (!tsvData.value) return null;

  const found = tsvData.value.headers.find((header) =>
    header.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return found || null;
};

defineExpose({
  getColumnNames,
  getColumnData,
  getColumnsAsObject,
  findColumn,
  tsvData,
});
const cleanData = () => {
  tsvData.value = null;
  fileName.value = "";
  error.value = "";
  if (fileInput.value) {
    fileInput.value.value = "";
  }

  emit("data-cleared");
};

watch(tsvData, (newValue, oldValue) => {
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
</style>
