<template>
  <div class="search-bar-container">
    <div class="dropdown">
      <div class="input-group">
        <input
          type="text"
          class="form-control"
          placeholder="Search products..."
          v-model="searchTerm"
          @input="fetchData"
          @focus="isFocused = true"
          @blur="handleBlur"
          aria-label="search"
          aria-describedby="basic-addon1"
          :disabled="disabled"
        />
        <button
          v-if="searchTerm"
          class="btn btn-outline-dark"
          type="button"
          @click="clearSearch"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            class="bi bi-x-lg"
            viewBox="0 0 16 16"
          >
            <path
              d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"
            />
          </svg>
        </button>
      </div>
      <ul
        class="dropdown-menu w-100"
        :class="{ show: showDropdown }"
        style="z-index: 1050"
      >
        <li v-if="loading">
          <a class="dropdown-item" href="#">Loading ...</a>
        </li>
        <li v-else-if="results.length === 0 && searchTerm">
          <a class="dropdown-item" href="#">No results found</a>
        </li>
        <li v-for="result in limitedResults" :key="result.pdID">
          <a
            class="dropdown-item"
            href="#"
            @mousedown.prevent="selectItem(result)"
          >
            {{ result.name }}
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import axios from "@/plugins/axios";

export default {
  name: "SearchBar",
  props: {
    clID: {
      type: [String, Number],
      default: null,
    },
    ltpID: {
      type: [String, Number],
      default: null,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      searchTerm: "",
      results: [],
      selectedProductId: null,
      productDescription: null,
      loading: false,
      isFocused: false,
      debounce: null,
    };
  },
  computed: {
    showDropdown() {
      return this.isFocused && (this.searchTerm.length > 0 || this.loading);
    },
    limitedResults() {
      return this.results.slice(0, 20);
    },
  },
  methods: {
    fetchData() {
      this.loading = true;
      clearTimeout(this.debounce);
      this.debounce = setTimeout(async () => {
        if (this.searchTerm.length === 0) {
          this.results = [];
          this.loading = false;
          return;
        }
        try {
          const response = await axios?.get("/SalesOrders/products/search", {
            headers: {
              search: this.searchTerm,
              ltpID: this.ltpID,
              clID: this.clID,
            },
          });
          const data = await response.data;

          this.results = data.map((product) => ({
            pdID: product.pdID,
            pdCode: product.pdCode,
            name: `${product.pdCode} - ${product.pdvDescription}`,
            pdvVerNo: product.pdvVerNo,
            pdvDescription: product.pdvDescription,
            clID: product.clID,
            bomtID: product.bomtID,
            ltpID: product.ltpID,
            sysID: product.sysID,
            pmExtCode: product.pmExtCode,
            clvVerNo: product.clvVerNo,
          }));
        } catch (error) {
          this.results = [];
        } finally {
          this.loading = false;
        }
      }, 500);
    },
    clearSearch() {
      this.$emit("clearProductSelected");
      this.searchTerm = "";
      this.results = [];
      this.selectedProductId = null;
      this.loading = false;
      clearTimeout(this.debounce);
    },
    selectItem(item) {
      this.$emit("productSelected", item);
      this.searchTerm = item.name;
      this.selectedProductId = item.pdID;
      this.isFocused = false;
    },
    handleBlur() {
      setTimeout(() => {
        this.isFocused = false;
      }, 200);
    },
  },
};
</script>

<style scoped>
.search-bar-container {
  position: relative;
  max-width: 500px;
  margin: 0 auto;
}

.dropdown-menu.show {
  display: block;
}

.dropdown-item {
  white-space: normal;
  word-wrap: break-word;
}
</style>
