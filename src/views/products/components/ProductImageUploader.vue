<template>
  <div class="product-image-uploader">
    <div
      ref="dropzoneElement"
      class="dropzone-container"
      @click="triggerFileInput"
      @dragover.prevent="onDragOver"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
      :class="{ 'drag-over': isDragging }"
    >
      <div class="dropzone-content">
        <i class="ti ti-cloud-upload fs-1 mb-3 text-primary"></i>
        <h5 class="mb-2">Drop images here or click to browse</h5>
        <p class="text-muted mb-0">
          <small
            >Supported formats: JPG, PNG, GIF (Max {{ maxSizeMB }}MB per
            file)</small
          >
        </p>
        <input
          ref="fileInput"
          type="file"
          :multiple="multiple"
          accept="image/*"
          @change="onFileSelect"
          class="file-input"
          hidden
        />
      </div>
    </div>

    <!-- Preview of selected files -->
    <div v-if="selectedFiles.length > 0" class="selected-files mt-3">
      <h6 class="mb-3">Selected Files ({{ selectedFiles.length }})</h6>
      <div class="row g-3">
        <div
          v-for="(file, index) in selectedFiles"
          :key="index"
          class="col-md-3 col-sm-6"
        >
          <div class="file-preview-card card">
            <div class="card-body p-2">
              <div class="position-relative">
                <img
                  :src="file.preview"
                  :alt="file.file.name"
                  class="img-fluid rounded"
                  style="width: 100%; height: 150px; object-fit: cover"
                />
                <b-button
                  variant="dark"
                  size="sm"
                  class="btn-icon position-absolute top-0 end-0 m-1"
                  @click="removeFile(index)"
                  title="Remove file"
                >
                  <i class="ti ti-x fs-14"></i>
                </b-button>
              </div>
              <div class="mt-2">
                <p class="mb-0 small text-truncate" :title="file.file.name">
                  {{ file.file.name }}
                </p>
                <small class="text-muted">
                  {{ formatFileSize(file.file.size) }}
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="d-flex gap-2 mt-3">
        <b-button
          variant="primary"
          @click="handleUpload"
          :disabled="uploading || selectedFiles.length === 0"
        >
          <b-spinner v-if="uploading" small class="me-1"></b-spinner>
          <i v-else class="ti ti-upload me-1"></i>
          {{ uploading ? "Uploading..." : "Upload Images" }}
        </b-button>
        <b-button
          variant="outline-dark"
          @click="clearAll"
          :disabled="uploading"
        >
          <i class="ti ti-trash me-1"></i>
          Clear All
        </b-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

interface FilePreview {
  file: File;
  preview: string;
}

interface Props {
  multiple?: boolean;
  maxSizeMB?: number;
  maxFiles?: number;
}

const props = withDefaults(defineProps<Props>(), {
  multiple: true,
  maxSizeMB: 5,
  maxFiles: 10,
});

const emit = defineEmits<{
  (e: "upload", files: File[]): void;
  (e: "update:modelValue", files: File[]): void;
  (e: "error", message: string): void;
}>();

const dropzoneElement = ref<HTMLElement | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);
const selectedFiles = ref<FilePreview[]>([]);
const uploading = ref(false);

const triggerFileInput = () => {
  fileInput.value?.click();
};

const onDragOver = (e: DragEvent) => {
  isDragging.value = true;
};

const onDragLeave = (e: DragEvent) => {
  isDragging.value = false;
};

const onDrop = (e: DragEvent) => {
  isDragging.value = false;
  const files = e.dataTransfer?.files;
  if (files) {
    processFiles(Array.from(files));
  }
};

const onFileSelect = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const files = target.files;
  if (files) {
    processFiles(Array.from(files));
  }
  // Reset input to allow selecting the same file again
  target.value = "";
};

const processFiles = (files: File[]) => {
  // Validate number of files
  if (!props.multiple && files.length > 1) {
    emit("error", "Only one file is allowed");
    return;
  }

  if (selectedFiles.value.length + files.length > props.maxFiles) {
    emit("error", `Maximum ${props.maxFiles} files allowed`);
    return;
  }

  // Validate type and size
  const validFiles: File[] = [];
  const maxSizeBytes = props.maxSizeMB * 1024 * 1024;

  for (const file of files) {
    // Validate type
    if (!file.type.startsWith("image/")) {
      emit("error", `${file.name} is not a valid image file`);
      continue;
    }

    // Validate size
    if (file.size > maxSizeBytes) {
      emit(
        "error",
        `${file.name} exceeds maximum size of ${props.maxSizeMB}MB`,
      );
      continue;
    }

    validFiles.push(file);
  }

  // Create previews
  validFiles.forEach((file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      selectedFiles.value.push({
        file,
        preview: e.target?.result as string,
      });
      updateModelValue();
    };
    reader.readAsDataURL(file);
  });
};

const removeFile = (index: number) => {
  selectedFiles.value.splice(index, 1);
  updateModelValue();
};

const clearAll = () => {
  selectedFiles.value = [];
  updateModelValue();
};

const updateModelValue = () => {
  const files = selectedFiles.value.map((f) => f.file);
  emit("update:modelValue", files);
};

const handleUpload = () => {
  const files = selectedFiles.value.map((f) => f.file);
  emit("upload", files);
};

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
};

// Public method to clear from parent component
defineExpose({
  clearAll,
  getFiles: () => selectedFiles.value.map((f) => f.file),
});
</script>

<style scoped>
.product-image-uploader {
  width: 100%;
}

.dropzone-container {
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  padding: 3rem 2rem;
  text-align: center;
  background-color: #f9fafb;
  transition: all 0.3s ease;
  cursor: pointer;
}

.dropzone-container:hover {
  border-color: #3b82f6;
  background-color: #eff6ff;
}

.dropzone-container.drag-over {
  border-color: #3b82f6;
  background-color: #dbeafe;
  transform: scale(1.02);
}

[data-bs-theme="dark"] .dropzone-container {
  background-color: #1a1d20;
  border-color: #374151;
}

[data-bs-theme="dark"] .dropzone-container:hover {
  background-color: #1e293b;
  border-color: #3b82f6;
}

[data-bs-theme="dark"] .dropzone-container.drag-over {
  background-color: #1e3a5f;
}

.dropzone-content {
  pointer-events: none;
}

.file-input {
  display: none;
}

.file-preview-card {
  transition: transform 0.2s ease;
}

.file-preview-card:hover {
  transform: translateY(-4px);
  /* box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); */
}

.selected-files h6 {
  font-weight: 600;
  color: #374151;
}

[data-bs-theme="dark"] .selected-files h6 {
  color: #e5e7eb;
}

.btn-icon {
  width: 28px;
  height: 28px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
