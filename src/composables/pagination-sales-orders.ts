// src/composables/pagination-sales-orders.ts
import { ref, computed, watch } from "vue";

export interface PaginationOptions {
  fetchFn: (params: {
    startDate?: string | null;
    endDate?: string | null;
    sttValue?: number | null;
    pageNumber: number;
    pageSize: number;
    sortColumn?: string | null;
  }) => Promise<{
    data: any[];
    totalCount: number;
    unfilteredTotalCount?: number;
  }>;
}

export function usePagination({ fetchFn }: PaginationOptions) {
  const pageNumber = ref(1);
  const pageSize = ref(10);
  const options = [10, 25, 50, 100, 1000];
  const search = ref<string | null>(null);
  const startDate = ref<string | null>(null);
  const endDate = ref<string | null>(null);
  const sttValue = ref<number | null>(null);
  const totalCount = ref(0);
  const items = ref<any[]>([]);
  const unfilteredTotalCount = ref(0);
  const errorMessage = ref("");

  const loadData = async () => {
    try {
      const response = await fetchFn({
        pageNumber: pageNumber.value,
        pageSize: pageSize.value,
        sortColumn: search.value,
        startDate: startDate.value,
        endDate: endDate.value,
        sttValue: sttValue.value,
      });

      items.value = response.data;
      totalCount.value = response.totalCount;
      unfilteredTotalCount.value = response.unfilteredTotalCount || 0;
    } catch (err: any) {
      if (err.code === "ERR_NETWORK") {
        errorMessage.value = "There is no connection to the server.";
      } else {
        errorMessage.value =
          "An error occurred while loading the data. Please try again later.";
      }
    }
  };

  const showingFrom = computed(() => {
    return unfilteredTotalCount.value === 0
      ? 0
      : (pageNumber.value - 1) * pageSize.value + 1;
  });

  const showingTo = computed(() => {
    const end = pageNumber.value * pageSize.value;
    return end > unfilteredTotalCount.value ? unfilteredTotalCount.value : end;
  });

  const totalPages = computed(() => {
    return Math.ceil(unfilteredTotalCount.value / pageSize.value);
  });

  const changePage = (page: number) => {
    if (page >= 1 && page <= totalPages.value) {
      pageNumber.value = page;
      loadData();
    }
  };

  watch(pageNumber, () => {
    loadData();
  });

  // Auto reload when search or page size changes
  watch([pageSize, search], () => {
    pageNumber.value = 1;
    loadData();
  });

  // Also reload when filters change (startDate, endDate, sttValue)
  watch([startDate, endDate, sttValue], () => {
    pageNumber.value = 1;
    loadData();
  });

  const reset = () => {
    pageNumber.value = 1;
    search.value = null;
    startDate.value = null;
    endDate.value = null;
    sttValue.value = null;
    loadData();
  };

  return {
    items,
    pageNumber,
    pageSize,
    options,
    search,
    totalCount,
    unfilteredTotalCount,
    startDate,
    endDate,
    sttValue,
    showingFrom,
    showingTo,
    totalPages,
    changePage,
    loadData,
    reset,
    errorMessage,
  };
}
