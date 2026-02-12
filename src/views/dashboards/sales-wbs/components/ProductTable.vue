<script setup lang="ts">
import { computed } from "vue";

interface ProductOption {
  featureId: number;
  featureName: string;
  featureDescription: string;
  featureType: number;
  selectedOptionId: number | null;
  options: Array<{
    optionId: number;
    optionCode: string;
    optionDescription: string;
    optionDefault: boolean;
  }>;
}
interface LineItem {
  id: number;
  ordID: number;
  olnLineNo: number;
  olnDescription?: string;
  ltpID: string | number;
  sttID?: number;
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
  extendedPrice?: number;
  pricing?: {
    productPrice: number;
    netPrice: number;
    discount: number;
    percentage: string;
  };
}

interface ColumnDefinition {
  key: keyof LineItem | "description";
  label: string;
}

interface GroupedItem extends LineItem {
  children: LineItem[];
}

// --- Props y Emits ---
const props = defineProps<{
  items: LineItem[];
  columns: ColumnDefinition[];
  selectedTopRowId: number | null;
  selectedProductId: number | null;
}>();

const emit = defineEmits<{
  (e: "update:selectedTopRowId", id: number | null): void;
  (e: "update:selectedProductId", id: number | null): void;
  (e: "delete-item", id: number): void;
  (e: "move-item", id: number, direction: "up" | "down"): void;
  (e: "clear-table"): void;
  (e: "open-global-options"): void;
}>();

const groupedItems = computed<GroupedItem[]>(() => {
  const topRows = props.items.filter(
    (item) => item.ltpID === "4" || item.ltpID === 4
  );
  const products = props.items.filter(
    (item) => item.ltpID !== "4" && item.ltpID !== 4
  );

  return topRows.map((topRow) => ({
    ...topRow,
    children: products.filter((p) => p.parentId === topRow.id),
  }));
});

const standaloneProducts = computed(() => {
  return props.items.filter(
    (item) => item.ltpID !== "4" && item.ltpID !== 4 && !item.parentId
  );
});

const toggleTopRowSelection = (id: number) => {
  const newId = props.selectedTopRowId === id ? null : id;
  emit("update:selectedTopRowId", newId);
  emit("update:selectedProductId", null);
};

const toggleProductSelection = (id: number) => {
  const newId = props.selectedProductId === id ? null : id;
  emit("update:selectedProductId", newId);
  emit("update:selectedTopRowId", null);
};

const deleteItem = (id: number) => {
  emit("delete-item", id);
};

const moveItem = (id: number, direction: "up" | "down") => {
  emit("move-item", id, direction);
};

const getGroupRange = (
  topRowId: number
): { start: number; end: number } | null => {
  const topRowIndex = props.items.findIndex((item) => item.id === topRowId);
  if (topRowIndex === -1) return null;

  let endIndex = topRowIndex;

  for (let i = topRowIndex + 1; i < props.items.length; i++) {
    if (props.items[i].parentId === topRowId) {
      endIndex = i;
    } else {
      break;
    }
  }

  return { start: topRowIndex, end: endIndex };
};

const canMoveUp = (itemId: number): boolean => {
  const index = props.items.findIndex((item) => item.id === itemId);

  if (index <= 0) return false;

  const currentItem = props.items[index];
  const isTopRow = currentItem.ltpID === 4 || currentItem.ltpID === "4";

  if (isTopRow) {
    const myGroupRange = getGroupRange(currentItem.id);
    if (!myGroupRange) return false;

    if (myGroupRange.start === 0) return false;

    return true;
  } else {
    return true;
  }
};

const canMoveDown = (itemId: number): boolean => {
  const index = props.items.findIndex((item) => item.id === itemId);

  if (index < 0) return false;

  const currentItem = props.items[index];
  const isTopRow = currentItem.ltpID === 4 || currentItem.ltpID === "4";

  if (isTopRow) {
    const myGroupRange = getGroupRange(currentItem.id);
    if (!myGroupRange) return false;

    const hasItemsAfter = myGroupRange.end < props.items.length - 1;

    return hasItemsAfter;
  } else {
    return index < props.items.length - 1;
  }
};

const getMoveDestinationInfo = (
  itemId: number,
  direction: "up" | "down"
): string => {
  const currentIndex = props.items.findIndex((item) => item.id === itemId);
  if (currentIndex === -1) return "";

  const currentItem = props.items[currentIndex];
  const isTopRow = currentItem.ltpID === 4 || currentItem.ltpID === "4";

  if (isTopRow) {
    const myGroupRange = getGroupRange(currentItem.id);
    if (!myGroupRange) return "";

    if (direction === "up") {
      if (myGroupRange.start === 0) return "";

      const prevItem = props.items[myGroupRange.start - 1];
      const isPrevTopRow = prevItem.ltpID === 4 || prevItem.ltpID === "4";

      if (isPrevTopRow) {
        return `⬆ Exchange with "${
          prevItem.topDescription || "Previous Group"
        }"`;
      } else {
        if (prevItem.parentId) {
          const parentTopRow = props.items.find(
            (item) => item.id === prevItem.parentId
          );
          if (parentTopRow) {
            return `⬆ Exchange with "${
              parentTopRow.topDescription || "Previous Group"
            }"`;
          }
        }
        return "⬆ Move group up";
      }
    } else {
      if (myGroupRange.end >= props.items.length - 1) return "";

      const allTopRowsAfter: LineItem[] = [];

      for (let i = myGroupRange.end + 1; i < props.items.length; i++) {
        const item = props.items[i];
        const isItemTopRow = item.ltpID === 4 || item.ltpID === "4";

        if (isItemTopRow) {
          allTopRowsAfter.push(item);
        }
      }

      if (allTopRowsAfter.length > 0) {
        const nextTopRow = allTopRowsAfter[0];
        return `⬇ Exchange with "${nextTopRow.topDescription || "Next Group"}"`;
      }

      const nextItem = props.items[myGroupRange.end + 1];
      if (nextItem && !nextItem.parentId) {
        return `⬇ Move after "${nextItem.pdCode || "product"}"`;
      }

      // If there's nothing else, it's at the end
      return "";
    }
  }

  if (direction === "up") {
    if (currentIndex === 0) return "";

    const prevItem = props.items[currentIndex - 1];
    const isPrevTopRow = prevItem.ltpID === 4 || prevItem.ltpID === "4";

    if (isPrevTopRow) {
      return `⬆ Enter "${prevItem.topDescription || "TopRow"}"`;
    } else if (prevItem.parentId) {
      const parentTopRow = props.items.find(
        (item) => item.id === prevItem.parentId
      );
      if (parentTopRow) {
        return `⬆ Join "${parentTopRow.topDescription || "TopRow"}"`;
      }
    }
    return "⬆ Move up (standalone)";
  } else {
    if (currentIndex >= props.items.length - 1) return "";

    const nextItem = props.items[currentIndex + 1];
    const isNextTopRow = nextItem.ltpID === 4 || nextItem.ltpID === "4";

    if (isNextTopRow) {
      return `⬇ Enter to "${nextItem.topDescription || "TopRow"}"`;
    } else if (currentItem.parentId) {
      return "⬇ Leave group";
    }
    return "⬇ Move down";
  }
};
</script>

<template>
  <b-row class="mb-1 mt-1">
    <b-col
      class="text-end"
      v-if="groupedItems.length > 0 || standaloneProducts.length > 0"
    >
      <div class="btn-group">
        <button
          type="button"
          class="btn btn-outline-dark btn-sm"
          @click="$emit('clear-table')"
        >
          <i class="ti ti-trash me-1"></i>
          Clear Table
        </button>
        <button
          type="button"
          class="btn btn-outline-dark btn-sm"
          @click="$emit('open-global-options')"
        >
          <i class="ti ti-world-cog me-1"></i>
          Global Options
        </button>
      </div>
    </b-col>
  </b-row>
  <div class="table-responsive">
    <table class="table table-bordered">
      <thead class="">
        <tr>
          <th class="outline-no">Outline No</th>
          <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
          <th class="actions-col">Actions</th>
        </tr>
      </thead>
      <tbody>
        <template
          v-if="groupedItems.length === 0 && standaloneProducts.length === 0"
        >
          <tr>
            <td :colspan="columns.length + 3" class="text-center text-muted">
              There are no items in the table.
            </td>
          </tr>
        </template>

        <template v-for="(group, groupIndex) in groupedItems" :key="group.id">
          <!-- Top Row -->
          <tr
            class="top-row"
            :class="{ 'top-row-selected': group.id === selectedTopRowId }"
            @click="toggleTopRowSelection(group.id)"
          >
            <td class="outline-no">{{ groupIndex + 1 }}</td>
            <td v-for="col in columns" :key="col.key">
              <span v-if="col.key === 'description'">{{
                group.topDescription
              }}</span>
              
              <span
                v-else-if="
                  col.key === 'olnpdQuantity' 
                "
              ></span>
              <span v-else-if="col.key === 'olnpdNetPrice'">
                
              </span>
              <span v-else-if="col.key === 'extendedPrice'">
                
              </span>
              <span v-else>{{ group[col.key as keyof LineItem] }}</span>
            </td>
            <td class="actions-col">
              <div class="d-flex gap-1 justify-content-center">
                <button
                  type="button"
                  class="btn btn-info rounded-pill btn-sm"
                  @click.stop="moveItem(group.id, 'up')"
                  :disabled="!canMoveUp(group.id)"
                  :title="getMoveDestinationInfo(group.id, 'up')"
                >
                  <i class="ti ti-arrow-up"></i>
                </button>
                <button
                  type="button"
                  class="btn btn-info rounded-pill btn-sm"
                  @click.stop="moveItem(group.id, 'down')"
                  :disabled="!canMoveDown(group.id)"
                  :title="getMoveDestinationInfo(group.id, 'down')"
                >
                  <i class="ti ti-arrow-down"></i>
                </button>
                <button
                  type="button"
                  class="btn btn-dark rounded-pill btn-sm"
                  @click.stop="deleteItem(group.id)"
                  title="Delete"
                >
                  <i class="ti ti-trash"></i>
                </button>
              </div>
            </td>
          </tr>

          <tr
            v-for="(product, productIndex) in group.children"
            :key="product.id"
            class="product-row"
            :class="{
              'product-row-selected': product.id === selectedProductId,
            }"
            @click="toggleProductSelection(product.id)"
          >
            <td class="outline-no ps-4">
              {{ groupIndex + 1 }}.{{ productIndex + 1 }}
            </td>
            <td v-for="col in columns" :key="col.key">
              <span v-if="col.key === 'description'">{{
                product.productDescription
              }}</span>
              <span v-else-if="col.key === 'olnpdNetPrice'">
                ${{ product.olnpdNetPrice?.toFixed(2) }}
              </span>
              <span v-else-if="col.key === 'extendedPrice'">
                ${{ product.extendedPrice?.toFixed(2) }}
              </span>
              <span v-else>{{ product[col.key as keyof LineItem] }}</span>
            </td>
            <td class="actions-col">
              <div
                class="d-flex gap-1 justify-content-center align-items-center"
              >
                <button
                  type="button"
                  class="btn btn-sm rounded-pill btn-up"
                  @click.stop="moveItem(product.id, 'up')"
                  :disabled="!canMoveUp(product.id)"
                  :title="getMoveDestinationInfo(product.id, 'up')"
                >
                  <i class="ti ti-arrow-up"></i>
                </button>
                <button
                  type="button"
                  class="btn btn-sm rounded-pill btn-down"
                  @click.stop="moveItem(product.id, 'down')"
                  :disabled="!canMoveDown(product.id)"
                  :title="getMoveDestinationInfo(product.id, 'down')"
                >
                  <i class="ti ti-arrow-down"></i>
                </button>
                <button
                  type="button"
                  class="btn btn-dark rounded-pill btn-sm"
                  @click.stop="deleteItem(product.id)"
                  title="Delete"
                >
                  <i class="ti ti-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </template>

        <tr
          v-for="(product, productIndex) in standaloneProducts"
          :key="product.id"
          class="product-row"
          :class="{
            'product-row-selected': product.id === selectedProductId,
          }"
          @click="toggleProductSelection(product.id)"
        >
          <td class="outline-no">
            {{ groupedItems.length + productIndex + 1 }}
          </td>
          <td v-for="col in columns" :key="col.key">
            <span v-if="col.key === 'description'">{{
              product.productDescription
            }}</span>
            <span v-else-if="col.key === 'olnpdNetPrice'">
              ${{ product.olnpdNetPrice?.toFixed(2) }}
            </span>
            <span v-else-if="col.key === 'extendedPrice'">
              ${{ product.extendedPrice?.toFixed(2) }}
            </span>
            <span v-else>{{ product[col.key as keyof LineItem] }}</span>
          </td>
          <td class="actions-col">
            <div class="d-flex gap-1 justify-content-center align-items-center">
              <button
                type="button"
                class="btn btn-sm rounded-pill btn-up"
                @click.stop="moveItem(product.id, 'up')"
                :disabled="!canMoveUp(product.id)"
                :title="getMoveDestinationInfo(product.id, 'up')"
              >
                <i class="ti ti-arrow-up"></i>
              </button>
              <button
                type="button"
                class="btn btn-sm rounded-pill btn-down"
                @click.stop="moveItem(product.id, 'down')"
                :disabled="!canMoveDown(product.id)"
                :title="getMoveDestinationInfo(product.id, 'down')"
              >
                <i class="ti ti-arrow-down"></i>
              </button>
              <button
                type="button"
                class="btn btn-dark rounded-pill btn-sm"
                @click.stop="deleteItem(product.id)"
                title="Delete"
              >
                <i class="ti ti-trash"></i>
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.top-row-selected {
  background-color: #999999 !important;
  font-weight: bold;
}
[data-bs-theme="dark"] .top-row-selected,
.dark-mode .top-row-selected {
  background-color: #4a5568 !important;
}

.top-row {
  cursor: pointer;
  font-weight: bold;
}
.product-row {
  cursor: pointer;
}
.product-row-selected {
  background-color: #999999 !important;
  font-weight: bold;
}
[data-bs-theme="dark"] .product-row-selected,
.dark-mode .product-row-selected {
  background-color: #4a5568 !important;
}

.line-no-col {
  width: 80px;
  text-align: center;
  font-weight: bold;
}
.outline-no {
  font-weight: bold;
  width: 100px;
}
.actions-col {
  width: 180px;
  text-align: center;
}
.btn-up {
  background-color: #5ebb61;
  color: white;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.btn-up:hover {
  background-color: #4cae50;
}
.btn-down {
  background-color: #767777;
  color: white;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.btn-down:hover {
  background-color: #5c5d5e;
}
/* Styles for outline-dark buttons in dark theme */
[data-bs-theme="dark"] .btn-outline-dark,
.dark-mode .btn-outline-dark {
  border-color: #6c757d !important;
  color: #b9c1c7 !important;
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
