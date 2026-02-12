// src/composables/pagination.ts
import { ref, computed, watch } from "vue";

export interface PaginationOptions {
  fetchFn: (params: {
    pageNumber: number;
    pageSize: number;
    search: string;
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
  const search = ref("");

  const totalCount = ref(0);
  const items = ref<any[]>([]);
  const unfilteredTotalCount = ref(0);

  const errorMessage = ref("");

  const loadData = async () => {
    try {
      const response = await fetchFn({
        pageNumber: pageNumber.value,
        pageSize: pageSize.value,
        search: search.value,
      });

      items.value = response.data;
      totalCount.value = response.totalCount;
      unfilteredTotalCount.value =
        response.unfilteredTotalCount || response.totalCount;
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
    return totalCount.value === 0
      ? 0
      : (pageNumber.value - 1) * pageSize.value + 1;
  });

  const showingTo = computed(() => {
    const end = pageNumber.value * pageSize.value;
    return end > totalCount.value ? totalCount.value : end;
  });

  const totalPages = computed(() => {
    return Math.ceil(totalCount.value / pageSize.value);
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

  watch([pageSize, search], () => {
    pageNumber.value = 1;
    loadData();
  });

  const reset = () => {
    pageNumber.value = 1;
    search.value = "";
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

    showingFrom,
    showingTo,
    totalPages,

    changePage,
    loadData,
    reset,

    //error
    errorMessage,
  };
}
