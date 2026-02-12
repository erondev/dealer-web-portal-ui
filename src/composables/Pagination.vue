<template>
  <b-row
    class="align-items-center justify-content-between text-center text-sm-start"
  >
    <b-col class="col-sm">
      <div class="text-muted">
        Showing
        <span class="fw-semibold">{{ showingFrom }}</span> to
        <span class="fw-semibold">{{ showingTo }}</span> of
        <span class="fw-semibold">{{ totalItems }}</span>
        results
      </div>
    </b-col>
    <b-col class="col-12 col-sm-auto mt-3 mt-sm-0">
      <div class="pagination-container">
        <div class="pagination-wrapper">
          <ul class="pagination pagination-boxed pagination-sm mb-0">
            <!-- previous page -->
            <li class="page-item" :class="{ disabled: currentPage === 1 }">
              <button class="page-link" @click="goToPage(currentPage - 1)">
                <i class="ti ti-chevron-left"></i>
              </button>
            </li>

            <!-- Page 1 always -->
            <li class="page-item" :class="{ active: currentPage === 1 }">
              <button class="page-link" @click="goToPage(1)">1</button>
            </li>

            <!-- Starting points -->
            <li v-if="pagesToShow[0] > 2" class="page-item disabled">
              <span class="page-link">…</span>
            </li>

            <!-- Center pages -->
            <li
              v-for="page in pagesToShow"
              :key="page"
              class="page-item"
              :class="{ active: currentPage === page }"
            >
              <button class="page-link" @click="goToPage(page)">
                {{ page }}
              </button>
            </li>

            <!-- Final points -->
            <li
              v-if="pagesToShow[pagesToShow.length - 1] < totalPages - 1"
              class="page-item disabled"
            >
              <span class="page-link">…</span>
            </li>

            <!-- Last page always -->
            <li
              v-if="totalPages > 1"
              class="page-item"
              :class="{ active: currentPage === totalPages }"
            >
              <button class="page-link" @click="goToPage(totalPages)">
                {{ totalPages }}
              </button>
            </li>

            <!-- Next page -->
            <li
              class="page-item"
              :class="{ disabled: currentPage === totalPages }"
            >
              <button class="page-link" @click="goToPage(currentPage + 1)">
                <i class="ti ti-chevron-right"></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </b-col>
  </b-row>
</template>
<style scoped>
.pagination-container {
  display: flex;
  justify-content: center;
  width: 100%;
}

.pagination-wrapper {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  max-width: 100%;
}

.pagination-wrapper::-webkit-scrollbar {
  height: 5px;
}

.pagination-wrapper::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

.pagination {
  flex-wrap: nowrap;
  margin: 0;
  display: inline-flex;
}

.page-link {
  min-width: 2.5rem;
  padding: 0.375rem 0.75rem;
  text-align: center;
  white-space: nowrap;
  font-size: 0.85rem;
}

/* Style for mobile */
@media (max-width: 576px) {
  .page-link {
    min-width: 2rem;
    padding: 0.25rem 0.5rem;
    font-size: 0.75rem;
  }

  .page-link i {
    font-size: 0.75rem;
  }
}
</style>

<script lang="ts">
import { defineComponent, computed, ref, watch } from "vue";

export default defineComponent({
  name: "Pagination",
  props: {
    totalItems: { type: Number, required: true },
    pageSize: { type: Number, default: 10 },
    modelValue: { type: Number, default: 1 },
    maxButtons: { type: Number, default: 5 },
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const currentPage = ref(props.modelValue);

    watch(
      () => props.modelValue,
      (val) => {
        currentPage.value = val;
      }
    );

    const totalPages = computed(() =>
      Math.ceil(props.totalItems / props.pageSize)
    );

    const pagesToShow = computed(() => {
      const total = totalPages.value;
      const current = currentPage.value;
      const half = Math.floor(props.maxButtons / 2);

      let start = Math.max(2, current - half);
      let end = Math.min(total - 1, current + half);

      if (current <= half + 1) {
        start = 2;
        end = Math.min(1 + props.maxButtons, total - 1);
      }

      if (current + half >= total) {
        end = total - 1;
        start = Math.max(2, total - props.maxButtons);
      }

      const pages = [];
      for (let i = start; i <= end; i++) pages.push(i);
      return pages;
    });

    const showingFrom = computed(() =>
      props.totalItems === 0 ? 0 : (currentPage.value - 1) * props.pageSize + 1
    );
    const showingTo = computed(() =>
      Math.min(currentPage.value * props.pageSize, props.totalItems)
    );

    function goToPage(page: number) {
      if (page < 1 || page > totalPages.value) return;
      currentPage.value = page;
      emit("update:modelValue", page);
    }

    return {
      currentPage,
      totalPages,
      pagesToShow,
      goToPage,
      showingFrom,
      showingTo,
    };
  },
});
</script>
