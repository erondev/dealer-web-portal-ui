<template>
  <VerticalLayout>
    <PageTitle title="Images" subtitle="Products" />
    <b-row>
      <b-col xxl="12">
        <b-card no-body>
          <b-card-header
            class="d-flex justify-content-between align-items-center"
          >
            <h4 class="header-title">Images</h4>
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
                </b-col>
                <b-col xl="6" lg="12"> </b-col>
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
                    <div class="d-flex align-items-center gap-2">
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
                        <b-th></b-th>
                        <b-th>Product</b-th>
                        <b-th>Ver No</b-th>
                        <b-th>Description</b-th>
                        <b-th>Product Class</b-th>
                        <b-th></b-th>
                      </b-tr>
                    </b-thead>
                    <b-tbody>
                      <b-tr
                        v-if="productsVersions && productsVersions.length > 0"
                        v-for="(product, idx) in productsVersions"
                        :key="idx"
                      >
                        <b-td>
                          <div class="avatar-md" v-if="product.URL">
                            <img
                              :src="apiBaseUrl + product.URL"
                              alt="Product-1"
                              class="img-fluid rounded-2"
                            />
                          </div>
                          <Icon
                            v-else
                            icon="material-symbols:imagesmode-outline"
                            class="fs-1"
                          />
                        </b-td>
                        <b-td>{{ product.pdCode }}</b-td>
                        <b-td>{{ product.pdvVerNo }}</b-td>
                        <b-td>{{ product.pdvDescription }}</b-td>
                        <b-td>{{ product.pdgDescription }}</b-td>
                        <b-td>
                          <b-button
                            type="button"
                            variant="light"
                            class="btn-icon"
                            pill
                            size="sm"
                            @click="openImageManager(product)"
                            title="Manage Images"
                          >
                            <i class="ti ti-photo-edit fs-16"></i>
                          </b-button>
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
  <!-- Modal for managing images -->
  <b-modal
    id="imagesManager"
    size="xl"
    :title="`Image Manager - ${selectedProduct?.pdCode || ''} ${selectedProduct?.pdvDescription || ''}`"
    v-model="largeModal"
    hide-footer
    :key="`modal-${selectedProduct?.pdID || 0}`"
  >
    <b-row>
      <b-col lg="6">
        <b-card no-body class="shadow-none">
          <b-card-body
            v-if="images.length > 0"
            class="swiper-container-wrapper"
          >
            <!-- Thumbnails Swiper - Rendered first in DOM but shown second visually -->
            <Swiper
              v-if="largeModal && images.length > 0"
              class="thumbs-swiper"
              :modules="[FreeMode, Navigation, Thumbs]"
              @swiper="setThumbsSwiper"
              :freeMode="true"
              slidesPerView="auto"
              :spaceBetween="10"
              :watchSlidesProgress="true"
            >
              <SwiperSlide
                v-for="image in images"
                :key="image"
                class="h-auto rounded bg-light-subtle border d-flex justify-content-center"
                style="cursor: pointer; padding: 5px"
              >
                <img :src="image" alt="" class="d-block avatar-xl" />
              </SwiperSlide>
            </Swiper>

            <!-- Main Swiper - Rendered second in DOM and shown first visually -->
            <Swiper
              v-if="largeModal && images.length > 0"
              class="main-swiper"
              :modules="[FreeMode, Navigation, Thumbs, Autoplay]"
              :thumbs="{ swiper: thumbsSwiper }"
              :autoplay="{ delay: 5000 }"
            >
              <SwiperSlide
                v-for="image in images"
                :key="image"
                class="text-center"
              >
                <img
                  :src="image"
                  alt=""
                  class="img-fluid shadow-none rounded"
                  style="max-height: 400px; object-fit: contain"
                />
              </SwiperSlide>
            </Swiper>
          </b-card-body>
          <div v-else class="text-center p-4 mt-3">
            <Icon
              icon="material-symbols:imagesmode-outline"
              class="mb-3 text-muted"
              style="font-size: 10rem"
            />
            <h3>No images found for this product.</h3>
            <p class="mb-1">
              Use the uploader below to add images for this product.
              <small class="text-muted d-block mt-1"
                >(You can upload multiple images and set one as primary)</small
              >
            </p>
          </div>
        </b-card>
      </b-col>
      <b-col lg="6">
        <!-- <b-table-simple
          small
          responsive
          class="mt-3"
          v-if="productImages.length > 0"
        >
          <b-thead>
            <tr>
              <th style="width: 160px" class="text-center">#</th>
              <th>Image</th>
              <th class="text-center">Principal</th>
              <th>Actions</th>
            </tr>
          </b-thead>
          <b-tbody>
            <tr v-for="(image, index) in productImages" :key="index">
              <td class="text-center">
                <b-badge
                  :variant="null"
                  class="badge-outline-dark"
                  style="
                    cursor: pointer;
                    font-size: 0.75rem;
                    padding: 0.3rem 0.5rem;
                  "
                  v-if="productImageIDEdit !== image.productImageID"
                  @click="editSortOrder(image.productImageID)"
                >
                  {{ image.sortOrder }}
                </b-badge>
                <div v-else class="d-flex align-items-center">
                  <input
                    type="number"
                    v-model="image.sortOrder"
                    class="form-control form-control-sm"
                    style="
                      width: 50px;
                      height: 10px;
                      padding: 0.2rem 0.4rem;
                      font-size: 0.73rem;
                      font-weight: bold;
                    "
                  />
                  <b-button
                    type="button"
                    variant="outline-primary"
                    class="btn-icon ms-1 btn-tiny"
                    size="sm"
                    @click="
                      updateSortOrder(image.productImageID, image.sortOrder)
                    "
                    ><i class="ti ti-check fs-12"></i>
                  </b-button>
                  <b-button
                    type="button"
                    variant="outline-dark"
                    class="btn-icon ms-1 btn-tiny"
                    size="sm"
                    @click="productImageIDEdit = null"
                    ><i class="ti ti-x fs-12"></i>
                  </b-button>
                </div>
              </td>
              <td>
                <img
                  :src="`${apiBaseUrl}${image.url}`"
                  alt="Product Image"
                  class="img-fluid rounded"
                  style="width: 50px; height: auto"
                />
              </td>
              <td class="text-dark text-center">
                <Icon
                  v-if="image.isPrimary"
                  icon="stash:star-solid"
                  class="fs-2"
                  style="cursor: pointer"
                  @click="setPrimary(image.productImageID)"
                />
                <Icon
                  v-else
                  icon="stash:star-light"
                  class="fs-2"
                  style="cursor: pointer"
                  @click="setPrimary(image.productImageID)"
                />
              </td>
              <td>
                <b-button
                  type="button"
                  variant="dark"
                  class="btn-icon btn-tiny ms-2"
                  size="sm"
                  title="Delete Image"
                  @click="deleteImage(image.productImageID)"
                >
                  <i class="ti ti-trash fs-16"></i>
                </b-button>
              </td>
            </tr>
          </b-tbody>
        </b-table-simple> -->
        <div
          class="overflow-auto p-2"
          style="height: 345px"
          v-if="productImages.length > 0"
        >
          <b-row
            v-for="(image, index) in productImages"
            :key="index"
            class="align-items-center mb-2 p-2 border rounded draggable-row"
            :class="{
              dragging: draggedIndex === index,
              'drag-over': dragOverIndex === index && draggedIndex !== index,
            }"
            draggable="true"
            @dragstart="onDragStart($event, index)"
            @dragover="onDragOver($event, index)"
            @dragleave="onDragLeave"
            @drop="onDrop($event, index)"
            @dragend="onDragEnd"
            @touchstart="onTouchStart($event, index)"
            @touchmove="onTouchMove($event, index)"
            @touchend="onTouchEnd($event, index)"
          >
            <b-col cols="2" sm="1" class="text-center drag-handle">
              <Icon
                icon="material-symbols:drag-indicator"
                class="fs-3 text-muted"
                style="cursor: grab"
              />
            </b-col>
            <b-col cols="3" sm="2" lg="2">
              <b-badge
                :variant="null"
                class="badge-outline-dark"
                style="font-size: 0.7rem; padding: 0.3rem 0.5rem"
                v-if="productImageIDEdit !== image.productImageID"
              >
                {{ image.sortOrder }}
              </b-badge>
              <div v-else class="d-flex align-items-center">
                <input
                  type="number"
                  v-model="image.sortOrder"
                  class="form-control form-control-sm"
                  style="
                    width: 50px;
                    height: 10px;
                    padding: 0.2rem 0.4rem;
                    font-size: 0.73rem;
                    font-weight: bold;
                  "
                />
                <b-button
                  type="button"
                  variant="outline-primary"
                  class="btn-icon ms-1 btn-tiny"
                  size="sm"
                  @click="
                    updateSortOrder(image.productImageID, image.sortOrder)
                  "
                  ><i class="ti ti-check fs-12"></i>
                </b-button>
                <b-button
                  type="button"
                  variant="outline-dark"
                  class="btn-icon ms-1 btn-tiny"
                  size="sm"
                  @click="productImageIDEdit = null"
                  ><i class="ti ti-x fs-12"></i>
                </b-button>
              </div>
            </b-col>
            <b-col cols="3" sm="3" lg="3">
              <img
                :src="`${apiBaseUrl}${image.url}`"
                alt="Product Image"
                class="img-fluid rounded"
                style="width: 50px; height: 50px; object-fit: cover"
              />
            </b-col>
            <b-col cols="0" sm="2" lg="2" class="d-none d-sm-block">
              <b-badge
                variant="warning"
                style="font-size: 0.75rem; padding: 0.3rem 0.5rem"
                v-if="image.isPrimary"
              >
                Primary
              </b-badge>
            </b-col>
            <b-col cols="2" sm="2" lg="1" class="text-warning text-center">
              <Icon
                v-if="image.isPrimary"
                icon="stash:star-solid"
                class="fs-2"
                style="cursor: pointer"
                @click="setPrimary(image.productImageID)"
              />
              <Icon
                v-else
                icon="stash:star-light"
                class="fs-2"
                style="cursor: pointer"
                @click="setPrimary(image.productImageID)"
              />
            </b-col>
            <b-col cols="2" sm="2" lg="1" class="text-center">
              <b-button
                type="button"
                variant="dark"
                class="btn-icon btn-tiny"
                size="sm"
                title="Delete Image"
                @click="deleteImage(image.productImageID)"
              >
                <i class="ti ti-trash fs-16"></i>
              </b-button>
            </b-col>
          </b-row>
        </div>
        <div v-else class="text-center p-4">
          <Icon
            icon="material-symbols:imagesmode-outline"
            class="mb-3 text-muted"
            style="font-size: 3rem"
          />
          <p class="mb-0 text-muted">No images to display</p>
          <small class="text-muted">Upload images below to get started</small>
        </div>

        <hr />
        <ProductImageUploader
          ref="imageUploader"
          :multiple="true"
          :maxSizeMB="10"
          :maxFiles="20"
          @upload="handleUploadImages"
          @error="handleUploadError"
        />
      </b-col>
    </b-row>
  </b-modal>
</template>
<script setup lang="ts">
import {
  ref,
  onMounted,
  getCurrentInstance,
  computed,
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
import { Icon } from "@iconify/vue";

import { Swiper, SwiperSlide } from "swiper/vue";
import type { Swiper as SwiperType } from "swiper/types";
import { Autoplay, FreeMode, Navigation, Thumbs } from "swiper/modules";
import ProductImageUploader from "./components/ProductImageUploader.vue";

const { can } = usePermissions();

const { proxy } = getCurrentInstance()!;

const apiBaseUrl = import.meta.env.VITE_BASE_URL || "";

const catalogVersions = ref<any[]>([]);
const clID = ref<number | null>(7);
const loadingData = ref<boolean>(false);
const loadingCatgInformation = ref<boolean>(false);
const pdCodeEdit = ref<any>(null);
const newPrice = ref<number | null>(null);
const priceInput = ref<HTMLInputElement | null>(null);
const loadingExport = ref<boolean>(false);
const largeModal = ref(false);
const selectedProduct = ref<any>(null);
const imageUploader = ref<InstanceType<typeof ProductImageUploader> | null>(
  null,
);
const productImageIDEdit = ref<number | null>(null);

const productImages = ref<any[]>([]);
const images = ref<any[]>([]);

// Drag and drop state
const draggedIndex = ref<number | null>(null);
const dragOverIndex = ref<number | null>(null);

import { co } from "node_modules/@fullcalendar/core/internal-common";
import { warn } from "console";

const thumbsSwiper = ref<SwiperType | null>(null);

const setThumbsSwiper = (swiper: SwiperType) => {
  thumbsSwiper.value = swiper;
};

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
  const response = await proxy?.$axios.get("/ProductImages/ProductVersions", {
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

// Reset thumbsSwiper when modal closes
watch(largeModal, (newValue) => {
  if (!newValue) {
    thumbsSwiper.value = null;
  }
});

const openImageManager = async (product: any) => {
  // Reset thumbsSwiper to prevent initialization errors
  thumbsSwiper.value = null;

  // Close modal first if it's open to force re-render
  if (largeModal.value) {
    largeModal.value = false;
    await nextTick();
  }

  selectedProduct.value = product;
  //get the images for the selected product from the API
  const response = await proxy?.$axios.get(
    "/ProductImages/GetImagesByProductId",
    {
      params: {
        productId: product.pdID,
      },
    },
  );
  productImages.value = response?.data || [];
  //images array for the swiper
  images.value = productImages.value.map(
    (image) => `${apiBaseUrl}${image.url}`,
  );
  console.log("Product Images:", productImages.value);

  // Wait a tick before opening modal to ensure clean state
  await nextTick();
  largeModal.value = true;
};

const handleUploadError = (message: string) => {
  Swal.fire("Error", message, "error");
};

const handleUploadImages = async (files: File[]) => {
  if (!files || files.length === 0) {
    Swal.fire(
      "Warning",
      "Please select at least one image to upload.",
      "warning",
    );
    return;
  }

  if (!selectedProduct.value) {
    Swal.fire(
      "Error",
      "No product selected. Please select a product first.",
      "error",
    );
    return;
  }

  try {
    const formData = new FormData();

    // Add each file to FormData
    files.forEach((file) => {
      formData.append(`files`, file);
    });

    // Add required data for the API
    formData.append("productId", String(selectedProduct.value.pdID));
    formData.append("isPrimary", "false");

    const response = await proxy?.$axios.post(
      "/ProductImages/Upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );

    const uploadedCount = response?.data?.images?.length || 0;
    Swal.fire(
      "Success",
      `${uploadedCount} image(s) uploaded successfully!`,
      "success",
    );

    // Clear the uploader
    imageUploader.value?.clearAll();

    // Reload product images without closing the modal
    const imagesResponse = await proxy?.$axios.get(
      "/ProductImages/GetImagesByProductId",
      {
        params: {
          productId: selectedProduct.value.pdID,
        },
      },
    );
    productImages.value = imagesResponse?.data || [];
    images.value = productImages.value.map(
      (image) => `${apiBaseUrl}${image.url}`,
    );
  } catch (error: any) {
    console.error("Error uploading images:", error);
    if (error.response?.data?.message) {
      Swal.fire("Error", error.response.data.message, "error");
    } else if (error.response?.data?.errors) {
      const errorList = error.response.data.errors.join("\n");
      Swal.fire("Error", `Upload failed:\n${errorList}`, "error");
    } else {
      Swal.fire("Error", "An error occurred while uploading images.", "error");
    }
  }
};

const setPrimary = async (imageId: number) => {
  if (!imageId) return;

  try {
    await proxy?.$axios.get("/ProductImages/SetPrimary", {
      params: {
        productImageId: imageId,
      },
    });

    // Reload product images
    if (selectedProduct.value) {
      const imagesResponse = await proxy?.$axios.get(
        "/ProductImages/GetImagesByProductId",
        {
          params: {
            productId: selectedProduct.value.pdID,
          },
        },
      );
      productImages.value = imagesResponse?.data || [];
      images.value = productImages.value.map(
        (image) => `${apiBaseUrl}${image.url}`,
      );
      loadData(); // Refresh the main table to reflect primary image change if needed
    }
  } catch (error) {
    Swal.fire(
      "Error",
      "An error occurred while setting the primary image.",
      "error",
    );
  }
};

const deleteImage = async (imageId: number) => {
  if (!imageId) return;

  const result = await Swal.fire({
    title: "Are you sure?",
    text: "Do you want to delete this image?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (result.isConfirmed) {
    try {
      await proxy?.$axios.delete(`/ProductImages/DeleteImage`, {
        params: {
          productImageId: imageId,
        },
      });

      //Swal.fire("Deleted!", "The image has been deleted.", "success");

      // Reload product images
      if (selectedProduct.value) {
        const imagesResponse = await proxy?.$axios.get(
          "/ProductImages/GetImagesByProductId",
          {
            params: {
              productId: selectedProduct.value.pdID,
            },
          },
        );
        productImages.value = imagesResponse?.data || [];
        images.value = productImages.value.map(
          (image) => `${apiBaseUrl}${image.url}`,
        );
      }
    } catch (error) {
      Swal.fire(
        "Error",
        "An error occurred while deleting the image.",
        "error",
      );
    }
  }
};

const editSortOrder = (imageId: number) => {
  // Implement sort order editing logic here
  productImageIDEdit.value = imageId;
};
const updateSortOrder = async (imageId: number, newSortOrder: number) => {
  try {
    await proxy?.$axios.get("/ProductImages/UpdateSortOrder", {
      params: {
        productImageId: imageId,
        sortOrder: newSortOrder,
      },
    });

    //Swal.fire("Success", "Sort order updated successfully!", "success");

    // Reload product images
    if (selectedProduct.value) {
      const imagesResponse = await proxy?.$axios.get(
        "/ProductImages/GetImagesByProductId",
        {
          params: {
            productId: selectedProduct.value.pdID,
          },
        },
      );
      productImages.value = imagesResponse?.data || [];
      images.value = productImages.value.map(
        (image) => `${apiBaseUrl}${image.url}`,
      );
    }
  } catch (error) {
    Swal.fire(
      "Error",
      "An error occurred while updating the sort order.",
      "error",
    );
  } finally {
    productImageIDEdit.value = null;
  }
};

// Drag and drop handlers
const onDragStart = (event: DragEvent, index: number) => {
  draggedIndex.value = index;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/html", String(index));
  }
};

const onDragOver = (event: DragEvent, index: number) => {
  event.preventDefault();
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = "move";
  }
  dragOverIndex.value = index;
};

const onDragLeave = () => {
  dragOverIndex.value = null;
};

const onDrop = async (event: DragEvent, dropIndex: number) => {
  event.preventDefault();

  if (draggedIndex.value === null || draggedIndex.value === dropIndex) {
    draggedIndex.value = null;
    dragOverIndex.value = null;
    return;
  }

  const dragIndex = draggedIndex.value;

  // Reorder the array
  const reorderedImages = [...productImages.value];
  const [draggedItem] = reorderedImages.splice(dragIndex, 1);
  reorderedImages.splice(dropIndex, 0, draggedItem);

  // Update sort orders
  reorderedImages.forEach((img, idx) => {
    img.sortOrder = idx + 1;
  });

  // Update local state immediately for better UX
  productImages.value = reorderedImages;
  images.value = reorderedImages.map((image) => `${apiBaseUrl}${image.url}`);

  // Update in backend - send all updated sort orders
  try {
    // Update all images with their new sort order
    const updatePromises = reorderedImages.map((img) =>
      proxy?.$axios.get("/ProductImages/UpdateSortOrder", {
        params: {
          productImageId: img.productImageID,
          sortOrder: img.sortOrder,
        },
      }),
    );

    await Promise.all(updatePromises);

    // Reload to ensure consistency
    if (selectedProduct.value) {
      const imagesResponse = await proxy?.$axios.get(
        "/ProductImages/GetImagesByProductId",
        {
          params: {
            productId: selectedProduct.value.pdID,
          },
        },
      );
      productImages.value = imagesResponse?.data || [];
      images.value = productImages.value.map(
        (image) => `${apiBaseUrl}${image.url}`,
      );
    }
  } catch (error) {
    Swal.fire(
      "Error",
      "An error occurred while updating the sort order.",
      "error",
    );
    // Reload on error to restore correct state
    if (selectedProduct.value) {
      const imagesResponse = await proxy?.$axios.get(
        "/ProductImages/GetImagesByProductId",
        {
          params: {
            productId: selectedProduct.value.pdID,
          },
        },
      );
      productImages.value = imagesResponse?.data || [];
      images.value = productImages.value.map(
        (image) => `${apiBaseUrl}${image.url}`,
      );
    }
  } finally {
    draggedIndex.value = null;
    dragOverIndex.value = null;
  }
};

const onDragEnd = () => {
  draggedIndex.value = null;
  dragOverIndex.value = null;
};

// Touch events for mobile devices
let touchStartY = 0;
let touchCurrentY = 0;
let scrollContainer: HTMLElement | null = null;

const onTouchStart = (event: TouchEvent, index: number) => {
  draggedIndex.value = index;
  touchStartY = event.touches[0].clientY;
  touchCurrentY = touchStartY;

  // Find the scroll container
  const target = event.currentTarget as HTMLElement;
  scrollContainer = target.closest(".overflow-auto");

  // Prevent scrolling while dragging
  if (scrollContainer) {
    scrollContainer.style.overflowY = "hidden";
  }
};

const onTouchMove = (event: TouchEvent, index: number) => {
  if (draggedIndex.value === null) return;

  touchCurrentY = event.touches[0].clientY;
  const deltaY = touchCurrentY - touchStartY;

  // Calculate which item we're hovering over based on touch position
  const touch = event.touches[0];
  const elementAtPoint = document.elementFromPoint(
    touch.clientX,
    touch.clientY,
  );
  const rowElement = elementAtPoint?.closest(".draggable-row");

  if (rowElement) {
    const allRows = Array.from(document.querySelectorAll(".draggable-row"));
    const hoveredIndex = allRows.indexOf(rowElement as Element);
    if (hoveredIndex !== -1 && hoveredIndex !== draggedIndex.value) {
      dragOverIndex.value = hoveredIndex;
    }
  }
};

const onTouchEnd = async (event: TouchEvent, index: number) => {
  // Restore scrolling
  if (scrollContainer) {
    scrollContainer.style.overflowY = "auto";
  }

  if (draggedIndex.value === null || dragOverIndex.value === null) {
    draggedIndex.value = null;
    dragOverIndex.value = null;
    return;
  }

  const dropIndex = dragOverIndex.value;
  const dragIndex = draggedIndex.value;

  if (dragIndex === dropIndex) {
    draggedIndex.value = null;
    dragOverIndex.value = null;
    return;
  }

  // Reorder the array
  const reorderedImages = [...productImages.value];
  const [draggedItem] = reorderedImages.splice(dragIndex, 1);
  reorderedImages.splice(dropIndex, 0, draggedItem);

  // Update sort orders
  reorderedImages.forEach((img, idx) => {
    img.sortOrder = idx + 1;
  });

  // Update local state immediately for better UX
  productImages.value = reorderedImages;
  images.value = reorderedImages.map((image) => `${apiBaseUrl}${image.url}`);

  // Update in backend - send all updated sort orders
  try {
    // Update all images with their new sort order
    const updatePromises = reorderedImages.map((img) =>
      proxy?.$axios.get("/ProductImages/UpdateSortOrder", {
        params: {
          productImageId: img.productImageID,
          sortOrder: img.sortOrder,
        },
      }),
    );

    await Promise.all(updatePromises);

    // Reload to ensure consistency
    if (selectedProduct.value) {
      const imagesResponse = await proxy?.$axios.get(
        "/ProductImages/GetImagesByProductId",
        {
          params: {
            productId: selectedProduct.value.pdID,
          },
        },
      );
      productImages.value = imagesResponse?.data || [];
      images.value = productImages.value.map(
        (image) => `${apiBaseUrl}${image.url}`,
      );
    }
  } catch (error) {
    Swal.fire(
      "Error",
      "An error occurred while updating the sort order.",
      "error",
    );
    // Reload on error to restore correct state
    if (selectedProduct.value) {
      const imagesResponse = await proxy?.$axios.get(
        "/ProductImages/GetImagesByProductId",
        {
          params: {
            productId: selectedProduct.value.pdID,
          },
        },
      );
      productImages.value = imagesResponse?.data || [];
      images.value = productImages.value.map(
        (image) => `${apiBaseUrl}${image.url}`,
      );
    }
  } finally {
    draggedIndex.value = null;
    dragOverIndex.value = null;
  }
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

/* Flex container to control visual order */
.swiper-container-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 500px;
  background: #f8f8f8;
  border-radius: 2%;
}
[data-bs-theme="dark"] .swiper-container-wrapper {
  background: #1e1f27;
}

/* Thumbnails swiper - rendered first in DOM, shown second visually */
.thumbs-swiper {
  height: 80px !important;
  order: 2;
  margin-top: 15px !important;
}

.thumbs-swiper .swiper-slide {
  height: 100%;
  width: 80px !important;
  opacity: 0.6;
  transition: opacity 0.3s ease;
}

.thumbs-swiper .swiper-slide-thumb-active {
  opacity: 1;
  border-color: var(--vz-primary) !important;
  border-width: 2px !important;
}

.thumbs-swiper img {
  height: 60px;
  width: auto;
  object-fit: cover;
}

/* Main swiper - rendered second in DOM, shown first visually */
.main-swiper {
  order: 1;
  width: 100%;
  height: 400px;
  margin-bottom: 15px;
}

.main-swiper .swiper {
  width: 100%;
  height: 100%;
}

.main-swiper .swiper-wrapper {
  height: 100%;
}

.main-swiper .swiper-slide {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

/* Drag and Drop Styles */
.draggable-row {
  transition: all 0.3s ease;
  cursor: grab;
}

.draggable-row:active {
  cursor: grabbing;
}

.draggable-row.dragging {
  opacity: 0.5;
  transform: scale(0.98);
  background-color: rgba(108, 117, 125, 0.1);
}

.draggable-row.drag-over {
  border-color: var(--vz-primary) !important;
  border-width: 2px !important;
  background-color: rgba(13, 110, 253, 0.05);
  transform: scale(1.02);
}

[data-bs-theme="dark"] .draggable-row.drag-over {
  background-color: rgba(13, 110, 253, 0.15);
}

.drag-handle {
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
}

.drag-handle:active {
  cursor: grabbing;
}

/* Mobile Responsive Styles */
@media (max-width: 576px) {
  .draggable-row {
    padding: 0.5rem !important;
    margin-bottom: 0.75rem !important;
  }

  .draggable-row .drag-handle {
    padding: 0.25rem !important;
  }

  .draggable-row img {
    width: 45px !important;
    height: 45px !important;
  }

  .draggable-row .btn-tiny {
    padding: 0.25rem !important;
    min-width: 28px !important;
    height: 32px !important;
  }

  .draggable-row .btn-tiny i {
    font-size: 0.85rem !important;
  }

  .draggable-row .badge {
    font-size: 0.65rem !important;
    padding: 0.25rem 0.4rem !important;
  }

  /* Increase touch targets for mobile */
  .draggable-row .fs-2 {
    font-size: 1.75rem !important;
  }

  .draggable-row .form-control-sm {
    width: 45px !important;
    font-size: 0.7rem !important;
  }
}

/* Tablet Styles */
@media (min-width: 577px) and (max-width: 991px) {
  .draggable-row img {
    width: 50px !important;
    height: 50px !important;
  }
}

/* Improve touch interaction */
.draggable-row {
  -webkit-tap-highlight-color: transparent;
}

@media (hover: none) and (pointer: coarse) {
  /* Touch devices */
  .draggable-row {
    cursor: default;
  }

  .drag-handle {
    cursor: default;
  }

  .draggable-row.dragging {
    opacity: 0.7;
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}
</style>
