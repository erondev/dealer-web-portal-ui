<template>
  <b-modal
    v-model="isOpen"
    title="Global Options"
    title-tag="h4"
    size="lg"
    hide-footer
    centered
  >
    <div
      v-if="uniqueMissingOptions.length === 0"
      class="text-center text-muted py-4"
    >
      All products have their options selected
    </div>

    <div v-else>
      <h5>Unselected Options</h5>
      <b-table-simple
        small
        hover
        responsive
        class="table table-bordered table-striped table-hover table-sm"
      >
        <b-tbody>
          <tr v-for="(item, index) in uniqueMissingOptions" :key="index">
            <td class="option-label">
              {{ item.feature.featureName }}
            </td>
            <td>
              <select
                class="form-select form-select-sm"
                :value="item.feature.selectedOptionId"
                @change="
                  handleGlobalOptionChange(
                    item.feature.featureId,
                    +($event.target as HTMLSelectElement).value
                  )
                "
              >
                <option value="">Select…</option>
                <option
                  v-for="option in item.feature.options"
                  :key="option.optionId"
                  :value="option.optionId"
                  :disabled="option.disabled"
                  :class="{ 'text-muted': option.disabled }"
                >
                  {{ option.optionDescription }}
                  <template v-if="option.disabled"> (Not Available)</template>
                </option>
              </select>
            </td>
            <td>
              <b-button
                size="sm"
                variant="link"
                @click="toggleProductSelection(item.feature.featureId)"
                class="p-0 text-decoration-none"
              >
                <small>
                  {{ getSelectedCount(item.feature.featureId) }}/{{
                    item.totalProductCount
                  }}
                  Selected
                </small>
              </b-button>
            </td>
          </tr>
        </b-tbody>
      </b-table-simple>

      <!-- Product selection panel -->
      <div v-if="selectedFeatureId !== null" class="mt-3">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h5 class="mb-0 text-primary">
            <i class="ti ti-sitemap me-2 fs-4"> </i>Select Products for:
            {{ getFeatureName(selectedFeatureId) }}
          </h5>
          <b-button
            size="sm"
            variant="outline-dark"
            @click="selectedFeatureId = null"
          >
            Close
          </b-button>
        </div>
        <div
          class="border rounded p-3"
          style="max-height: 300px; overflow-y: auto"
        >
          <div class="mb-2">
            <b-form-checkbox
              :model-value="isAllSelected(selectedFeatureId)"
              :indeterminate="isIndeterminate(selectedFeatureId)"
              @update:model-value="toggleAllProducts(selectedFeatureId, $event)"
            >
              <strong>Select All</strong>
            </b-form-checkbox>
          </div>

          <!-- Group products by parent (top row) -->
          <div
            v-for="group in getGroupedProducts(selectedFeatureId)"
            :key="group.parentId || 'no-parent'"
            class="mb-2 product-list-container"
          >
            <!-- Top row header (if exists) -->
            <div v-if="group.parent">
              <div class="product-list-header d-flex align-items-center">
                <i class="ti ti-box me-2 fs-4"></i>
                {{
                  group.parent.productDescription || group.parent.topDescription
                }}
              </div>
            </div>
            <!-- Child products -->
            <div :class="{ '': group.parent }">
              <div
                class="product-item"
                v-for="productId in group.productIds"
                :key="productId"
              >
                <b-form-checkbox
                  :model-value="isProductSelected(selectedFeatureId, productId)"
                  @update:model-value="
                    toggleProduct(selectedFeatureId, productId)
                  "
                >
                  <span class="fw-bold text-dark">{{
                    getProductLabel(productId)
                  }}</span>
                </b-form-checkbox>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </b-modal>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";

interface LineItem {
  id: number;
  ordID: number;
  olnLineNo: number;
  olnDescription?: string;
  ltpID: string | number;
  sttID: number;
  olnDisplaySequence: number;
  olnOutlineNo: string;
  sysID?: number;
  clID?: number;
  clvVerNo?: number;
  pdID?: number;
  pdvVerNo?: number;
  olnpdQuantity: number | null;
  olnpdNetPrice: number;
  olnpdNetPriceBase: number;
  olnpdEngModel?: string;
  bomtID?: number;
  topDescription?: string;
  productDescription?: string;
  pdCode?: string;
  parentId?: number;
  options?: ProductOption[];
}

interface ProductOption {
  featureId: number;
  featureName: string;
  featureDescription: string;
  featureType: number;
  featureSequence: number;
  ftrIsCalculated: number;
  ftrSetOption: string | null;
  selectedOptionId: number | null;
  pftrIsIdentityRelevant: boolean;
  ftrSetOptionOverride: number;
  options: Array<{
    optionId: number;
    optionCode: string;
    optionDescription: string;
    optionDefault: boolean;
    optionSequence: number;
    disabled?: boolean;
  }>;
}

const props = defineProps<{
  isOpen: boolean;
  lineItems: LineItem[];
}>();

const emit = defineEmits<{
  (
    e: "global-update-option",
    data: { productId: number; featureId: number; optionId: number }
  ): void;
  (e: "close"): void;
  (e: "update:isOpen", value: boolean): void;
}>();

const isOpen = computed({
  get: () => props.isOpen,
  set: (value: boolean) => emit("update:isOpen", value),
});

// State to control which feature is being edited
const selectedFeatureId = ref<number | null>(null);

// Map to store selected products for each feature
const selectedProductsByFeature = ref<Map<number, Set<number>>>(new Map());

// Group unique options by featureId
const uniqueMissingOptions = computed(() => {
  const optionsMap = new Map<
    number,
    {
      feature: ProductOption;
      productIds: number[];
      totalProductCount: number;
    }
  >();

  props.lineItems.forEach((item) => {
    if (!item.options) return;

    // Skip top rows - they shouldn't be counted as products with options
    if (isTopRow(item)) return;

    item.options.forEach((option) => {
      if (
        option.pftrIsIdentityRelevant &&
        option.ftrIsCalculated !== 1 &&
        !option.selectedOptionId
      ) {
        if (optionsMap.has(option.featureId)) {
          const existing = optionsMap.get(option.featureId)!;
          existing.productIds.push(item.id);
          existing.totalProductCount++;
        } else {
          optionsMap.set(option.featureId, {
            feature: option,
            productIds: [item.id],
            totalProductCount: 1,
          });
        }
      }
    });
  });

  return Array.from(optionsMap.values());
});

// Initialize all products as selected when options change
watch(
  uniqueMissingOptions,
  (newOptions) => {
    // Clean up: remove features that no longer exist
    const currentFeatureIds = new Set(
      newOptions.map((opt) => opt.feature.featureId)
    );

    Array.from(selectedProductsByFeature.value.keys()).forEach((featureId) => {
      if (!currentFeatureIds.has(featureId)) {
        selectedProductsByFeature.value.delete(featureId);
      }
    });

    // Update or initialize features
    newOptions.forEach((item) => {
      const featureId = item.feature.featureId;
      const currentProductIds = new Set(item.productIds);

      if (!selectedProductsByFeature.value.has(featureId)) {
        // Initialize with all products selected
        selectedProductsByFeature.value.set(
          featureId,
          new Set(item.productIds)
        );
      } else {
        // Update existing: keep only products that still exist and are selected
        const existing = selectedProductsByFeature.value.get(featureId)!;
        const updated = new Set<number>();

        existing.forEach((productId) => {
          if (currentProductIds.has(productId)) {
            updated.add(productId);
          }
        });

        // Add any new products that appeared
        item.productIds.forEach((productId) => {
          if (!existing.has(productId)) {
            updated.add(productId);
          }
        });

        selectedProductsByFeature.value.set(featureId, updated);
      }
    });
  },
  { immediate: true }
);

// Get count of selected products
const getSelectedCount = (featureId: number) => {
  return selectedProductsByFeature.value.get(featureId)?.size || 0;
};

// Get feature name
const getFeatureName = (featureId: number) => {
  const option = uniqueMissingOptions.value.find(
    (opt) => opt.feature.featureId === featureId
  );
  return option?.feature.featureName || "";
};

// Get product IDs for a feature
const getProductIdsForFeature = (featureId: number) => {
  const option = uniqueMissingOptions.value.find(
    (opt) => opt.feature.featureId === featureId
  );
  return option?.productIds || [];
};

// Get product label
const getProductLabel = (productId: number) => {
  const item = props.lineItems.find((i) => i.id === productId);
  if (!item) return `Product ${productId}`;

  //const code = item.pdCode ? `${item.pdCode} - ` : "";
  return `${item.productDescription || item.olnDescription || ""}`;
};

// Check if item is a top row
const isTopRow = (item: LineItem) => {
  return item.ltpID === "4" || item.ltpID === 4;
};

// Get parent item (top row) for a product
const getParentItem = (productId: number) => {
  const item = props.lineItems.find((i) => i.id === productId);
  if (!item || !item.parentId) return null;

  const parent = props.lineItems.find((i) => i.id === item.parentId);
  return parent && isTopRow(parent) ? parent : null;
};

// Group products by their parent (top row)
const getGroupedProducts = (featureId: number) => {
  const productIds = getProductIdsForFeature(featureId);
  const groups = new Map<
    number | null,
    {
      parentId: number | null;
      parent: LineItem | null;
      productIds: number[];
    }
  >();

  productIds.forEach((productId) => {
    const item = props.lineItems.find((i) => i.id === productId);
    if (!item) return;

    // Skip if this is a top row itself (shouldn't happen after filtering, but safety check)
    if (isTopRow(item)) return;

    const parent = getParentItem(productId);
    const parentId = parent?.id || null;

    if (groups.has(parentId)) {
      groups.get(parentId)!.productIds.push(productId);
    } else {
      groups.set(parentId, {
        parentId,
        parent,
        productIds: [productId],
      });
    }
  });

  // Sort groups: first without parent, then by parent
  return Array.from(groups.values()).sort((a, b) => {
    if (a.parentId === null) return -1;
    if (b.parentId === null) return 1;
    return (a.parentId || 0) - (b.parentId || 0);
  });
};

// Check if a product is selected
const isProductSelected = (featureId: number, productId: number) => {
  return (
    selectedProductsByFeature.value.get(featureId)?.has(productId) || false
  );
};

// Toggle individual product selection
const toggleProduct = (featureId: number, productId: number) => {
  const selected = selectedProductsByFeature.value.get(featureId) || new Set();
  if (selected.has(productId)) {
    selected.delete(productId);
  } else {
    selected.add(productId);
  }
  selectedProductsByFeature.value.set(featureId, selected);
};

// Toggle product selection panel
const toggleProductSelection = (featureId: number) => {
  selectedFeatureId.value =
    selectedFeatureId.value === featureId ? null : featureId;
};

// Check if all products are selected
const isAllSelected = (featureId: number) => {
  const allProductIds = getProductIdsForFeature(featureId);
  const selected = selectedProductsByFeature.value.get(featureId);
  if (!selected) return false;

  return selected.size === allProductIds.length;
};

// Check if in indeterminate state
const isIndeterminate = (featureId: number) => {
  const allProductIds = getProductIdsForFeature(featureId);
  const selected = selectedProductsByFeature.value.get(featureId);
  if (!selected) return false;

  return selected.size > 0 && selected.size < allProductIds.length;
};

// Toggle all products
const toggleAllProducts = (featureId: number, checked: boolean) => {
  const allProductIds = getProductIdsForFeature(featureId);

  if (checked) {
    selectedProductsByFeature.value.set(featureId, new Set(allProductIds));
  } else {
    selectedProductsByFeature.value.set(featureId, new Set());
  }
};

// Handle option change for selected products
const handleGlobalOptionChange = (featureId: number, optionId: number) => {
  const selectedProducts = selectedProductsByFeature.value.get(featureId);
  if (selectedProducts && selectedProducts.size > 0) {
    selectedProducts.forEach((productId) => {
      emit("global-update-option", { productId, featureId, optionId });
    });
  }
};
</script>

<style scoped>
.table-sm td,
.table-sm th {
  padding: 0.5rem;
}

.text-muted {
  opacity: 0.5;
}

.font-weight-bold {
  font-weight: 600;
}

.text-primary {
  cursor: pointer;
}

.text-primary:hover {
  text-decoration: underline !important;
}

.ms-3 {
  margin-left: 1rem;
}

.bg-light {
  background-color: #f8f9fa;
}

.option-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #6c757d;
  font-weight: 700;
  margin-bottom: 4px;
}

.product-list-container {
  border: 1px solid #dee2e6;
  border-radius: 6px;
  background: #fff;
}

.product-list-header {
  background-color: #e9ecef;
  padding: 10px 15px;
  font-weight: 600;
  color: #495057;
  position: sticky;
  top: 0;
  z-index: 10;
}

.product-item {
  padding: 8px 15px;
  border-bottom: 1px solid #f1f3f5;
  transition: background-color 0.2s;
}

.product-item:hover {
  background-color: #f8f9fa;
}

.product-item:last-child {
  border-bottom: none;
}
/* Dark Mode Styles */
[data-bs-theme="dark"] .option-label,
.dark-mode .option-label {
  color: #adb5bd;
}

[data-bs-theme="dark"] .product-list-container,
.dark-mode .product-list-container {
  border: 1px solid #495057;
  background: #212529;
}

[data-bs-theme="dark"] .product-list-header,
.dark-mode .product-list-header {
  background-color: #343a40;
  color: #e9ecef;
}

[data-bs-theme="dark"] .product-item,
.dark-mode .product-item {
  border-bottom: 1px solid #495057;
}

[data-bs-theme="dark"] .product-item:hover,
.dark-mode .product-item:hover {
  background-color: #343a40;
}

[data-bs-theme="dark"] .bg-light,
.dark-mode .bg-light {
  background-color: #343a40 !important;
}

[data-bs-theme="dark"] .border,
.dark-mode .border {
  border-color: #495057 !important;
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
