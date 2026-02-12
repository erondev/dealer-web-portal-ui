<template>
  <b-modal
    v-model="isOpen"
    title="Order details"
    title-tag="h4"
    size="xl"
    hide-footer
    scrollable
  >
    <div class="text-end mb-3">
      <b-button
        type="button"
        variant="dark"
        @click="printPDF"
        class="btn-icon me-1"
        pill
        title="Get PDF"
        ><i class="ti ti-printer fs-18"></i>
      </b-button>
      <b-button
        type="button"
        variant="primary"
        @click="downloadPDF"
        class="btn-icon"
        pill
        title="Get PDF"
        ><i class="ti ti-file-type-pdf fs-18"></i>
      </b-button>
      <div class="mt-2">
        <span v-if="loadPDF"
          ><b-spinner small class="me-1" /> Loading PDF...</span
        >
      </div>
    </div>
    <div v-if="orderData?.order?.[0]" id="pdf-content">
      <div class="card shadow-none">
        <div class="card-body">
          <div class="row">
            <div class="col-md-6">
              <h2>Sales Order</h2>
              <h4 class="text-muted">
                Order number: {{ orderData?.order[0]?.ordOrderNo }}
              </h4>
            </div>
            <div class="col-md-6 text-end">
              <h3>
                {{ formatDateToWords(orderData?.order[0]?.ordOrderDate) }}
              </h3>
              <h4 class="text-muted">
                PO Number: {{ orderData?.order[0]?.ordPONumber }}
              </h4>
            </div>
          </div>
          <hr />
          <div class="row">
            <div class="col-md-6">
              <h5 for="customer" class="fw-bold">CUSTOMER</h5>
              <p>{{ form?.venCompanyName }}</p>
            </div>
            <div class="col-md-6">
              <h5 class="fw-bold">SHIPPING ADDRESS</h5>
              <p>
                <b>{{ form?.addLocationName1 }}</b>
                <br />
                {{ form?.billToAddress }}
              </p>
            </div>
            <div class="col-md-6">
              <h5 class="fw-bold">STATUS</h5>
              <b-badge
                v-if="orderData?.order[0]?.sttValue === 1100"
                :variant="getStatusClass(orderData?.order[0]?.sttValue)"
              >
                Saved
              </b-badge>
              <b-badge
                v-if="orderData?.order[0]?.sttValue === 1888"
                :variant="getStatusClass(orderData?.order[0]?.sttValue)"
              >
                Import in progress
              </b-badge>
              <b-badge
                v-if="orderData?.order[0]?.sttValue === 1999"
                :variant="getStatusClass(orderData?.order[0]?.sttValue)"
              >
                Import Failed
              </b-badge>
              <b-badge
                v-if="orderData?.order[0]?.sttValue === 2000"
                :variant="getStatusClass(orderData?.order[0]?.sttValue)"
              >
                Imported
              </b-badge>
            </div>
            <div class="col-md-6" v-if="orderData?.order[0]?.sttValue > 1100">
              <h5 class="fw-bold">PRODUCTION STATUS</h5>
              <b-badge
                v-if="orderData?.insightOrderStatus[0]?.sttValue === null"
                variant="danger"
              >
                {{ orderData?.insightOrderStatus[0]?.ordersImportStatuses }}
              </b-badge>
              <b-badge v-else variant="primary">
                {{ groupMap[orderData?.insightOrderStatus[0]?.sttValue] }}
              </b-badge>

              <p class="text-muted">Date as {{ today }}</p>
            </div>
          </div>
          <div v-if="orderData?.order[0]?.ordDescription !== null">
            <h5 class="fw-bold">DESCRIPTION</h5>
            <p>{{ orderData?.order[0]?.ordDescription }}</p>
          </div>
          <h4 class="mt-2">PRODUCTS LINE</h4>
          <b-table-simple bordered class="mb-0">
            <b-thead>
              <b-tr>
                <b-th class="text-center">Outline No</b-th>
                <b-th>Line No</b-th>
                <b-th class="text-center">Line Description</b-th>
                <b-th class="text-right">Product</b-th>
                <b-th class="text-right">Price</b-th>
                <b-th class="text-center">Qty</b-th>
                <b-th class="text-right">Total</b-th>
                <b-th class="text-right">Options</b-th>
              </b-tr>
            </b-thead>

            <b-tbody>
              <b-tr v-for="item in sortedOrderLines" :key="item.id">
                <b-td
                  class="text-center"
                  :class="{
                    'fw-bold': item.pdCode === null || item.pdCode === '',
                  }"
                  :style="{
                    paddingLeft: item.olnParentId !== null ? '3rem' : '0.5rem',
                  }"
                  >{{ item.olnOutlineNo }}</b-td
                >
                <b-td
                  class="text-center"
                  :class="{
                    'fw-bold': item.pdCode === null || item.pdCode === '',
                  }"
                  >{{ item.olnLineNo }}</b-td
                >
                <b-td
                  class="text-center"
                  :class="{
                    'fw-bold': item.pdCode === null || item.pdCode === '',
                  }"
                  >{{ item.olnShortDesc }}</b-td
                >
                <b-td class="text-right">{{ item.pdCode }}</b-td>
                <b-td class="text-right">
                  <span
                    v-if="
                      item?.extendedPrice !== undefined &&
                      item?.olnpdNetPriceBase !== undefined
                    "
                  >
                    <div class="price-breakdown">
                      <div class="price-original">
                        ${{ item.olnpdNetPriceBase.toFixed(2) }}
                      </div>
                      <div class="price-discount text-danger">
                        {{
                          createFormData?.customerMultiplier[0]?.prlaValue ?? 0
                        }}% (${{
                          Math.abs(
                            ((createFormData?.customerMultiplier[0]
                              ?.prlaValue ?? 0) /
                              100) *
                              item.olnpdNetPriceBase
                          ).toFixed(2)
                        }})
                      </div>
                      <div class="fw-bold">
                        ${{ item.olnpdNetPrice.toFixed(2) }}
                      </div>
                    </div>
                  </span>
                  <span
                    v-else-if="item.pdCode === null || item.pdCode === ''"
                  ></span>
                  <span v-else>$0.00</span>
                </b-td>

                <b-td
                  class="text-center"
                  :class="{
                    'fw-bold': item.pdCode === null || item.pdCode === '',
                  }"
                >
                  <span
                    v-if="
                      item.olnpdQuantity !== undefined &&
                      item.pdCode !== null &&
                      item.pdCode !== ''
                    "
                    >{{ item.olnpdQuantity }}</span
                  >
                  <span v-else></span>
                </b-td>
                <b-td class="text-end">
                  <span
                    v-if="
                      item?.extendedPrice !== undefined &&
                      item.olnpdNetPrice !== undefined &&
                      item.olnpdNetPrice !== undefined
                    "
                  >
                    ${{ item.extendedPrice.toFixed(2) }}
                  </span>
                  <span
                    v-else-if="item.pdCode === null || item.pdCode === ''"
                  ></span>
                  <span v-else>$0.00</span>
                </b-td>

                <b-td class="text-right">
                  <div
                    style="
                      display: grid;
                      grid-template-columns: repeat(2, 1fr);
                      gap: 0.5rem;
                    "
                  >
                    <span
                      v-for="(option, index) in getOptionsForLine(item.olnId)"
                      :key="index"
                    >
                      ☑ {{ option.ftrCode }}:
                      <b-badge variant="primary">{{
                        option.olnoValue
                      }}</b-badge>
                    </span>
                  </div>
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>
          <b-row>
            <b-col lg="7"></b-col>
            <b-col lg="5" v-if="subTotal">
              <b-card
                no-body
                class="border-dark border border-dashed shadow-none mt-3"
              >
                <b-card-body class="text-end">
                  <p class="price-original">
                    Sub-Total: $ {{ subTotal.toFixed(2) }}
                  </p>
                  <p class="text-success">
                    Discount (
                    {{
                      Math.abs(
                        createFormData?.customerMultiplier[0]?.prlaValue ?? 0
                      )
                    }}%): ${{ totalDiscount.toFixed(2) }}
                  </p>

                  <h4>
                    <b-badge variant="dark" text-variant="light" pill
                      >ORDER TOTAL: ${{ total.toFixed(2) }}
                    </b-badge>
                  </h4>
                </b-card-body>
              </b-card>
            </b-col>
          </b-row>

          <div class="text-end mt-2">
            <p>{{ todayHour }}</p>
          </div>
        </div>
      </div>
    </div>
  </b-modal>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { formatDateToWords } from "../utils/dateFormatter";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const today = new Intl.DateTimeFormat("en-US").format(new Date());
const todayHour = new Date().toLocaleString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

const loadPDF = ref(false);

// Types
interface OrderItem {
  id: number | string;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface OrderData {
  orderNumber: string;
  date: string;
  customer: string;
  status: string;
  total: number;
}

// Props
interface Props {
  isOpen: boolean;
  orderData: any;
  form: any;
  notes?: string;
  createFormData?: any;
}
const props = withDefaults(defineProps<Props>(), {
  notes: "",
});

//emit events
const emit = defineEmits<{
  (e: "close"): void;
  (e: "update:isOpen", value: boolean): void;
}>();

const isOpen = computed({
  get: () => props.isOpen,
  set: (value: boolean) => emit("update:isOpen", value),
});

// Methods
const closeModal = () => {
  emit("close");
  emit("update:isOpen", false);
};

const subTotal = computed(() => {
  if (!props.orderData?.orderLines) return 0;

  return props.orderData.orderLines.reduce((sum: number, item: any) => {
    if (item?.extendedPrice !== undefined && item.pdCode !== null) {
      return sum + item.olnpdNetPriceBase * item.olnpdQuantity;
    }
    return sum;
  }, 0);
});

const totalDiscount = computed(() => {
  const discountPercentage = Math.abs(
    props.createFormData?.customerMultiplier[0]?.prlaValue ?? 0
  );
  return (subTotal.value * discountPercentage) / 100;
});

const total = computed(() => {
  return subTotal.value - totalDiscount.value;
});

const downloadPDF = async () => {
  loadPDF.value = true;
  const element = document.getElementById("pdf-content") as HTMLElement;
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
  });
  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const imgProps = pdf.getImageProperties(imgData);
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
  const margin = 10; // 10 mm margin

  pdf.addImage(
    imgData,
    "PNG",
    margin,
    margin,
    pdfWidth - margin * 2,
    pdfHeight - margin * 2
  );

  const pdfBlob = pdf.output("blob");

  const pdfURL = URL.createObjectURL(pdfBlob);
  window.open(pdfURL, "_blank");
  loadPDF.value = false;
};
//print pdf
const printPDF = async () => {
  loadPDF.value = true;
  const element = document.getElementById("pdf-content") as HTMLElement;
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
  });
  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const imgProps = pdf.getImageProperties(imgData);
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
  const margin = 10; // 10 mm margin

  pdf.addImage(
    imgData,
    "PNG",
    margin,
    margin,
    pdfWidth - margin * 2,
    pdfHeight - margin * 2
  );

  pdf.autoPrint();
  const win = window.open(pdf.output("bloburl"), "_blank");
  win?.focus();
  win?.print();
  loadPDF.value = false;
};

const getStatusClass = (status: number | undefined): string => {
  if (!status) return "secondary";

  const statusLower = status;
  if (statusLower === 1100) {
    return "primary";
  }
  if (statusLower === 1888) {
    return "info";
  }
  if (statusLower === 1999) {
    return "warning";
  }
  if (statusLower === 2000) {
    return "success";
  }
  return "info";
};

const groupMap: Record<number, string> = {
  1100: "SUBMITTED",
  1010: "IN PRODUCTION",
  1250: "IN PROCESSING",
  1300: "IN PROCESSING",
  1400: "IN PROCESSING",
  1401: "IN PROCESSING",
  1500: "IN PROCESSING",
  1550: "IN PROCESSING",
  1600: "IN PRODUCTION",
  1800: "SHIPPED",
  1900: "SHIPPED",
};

const sortedOrderLines = computed(() => {
  if (!props.orderData?.orderLines) return [];

  return [...props.orderData.orderLines].sort((a, b) => {
    // Split outline numbers into parts and convert to numbers
    const aParts = a.olnOutlineNo.split(".").map(Number);
    const bParts = b.olnOutlineNo.split(".").map(Number);

    // Compare each level of the hierarchy
    const maxLength = Math.max(aParts.length, bParts.length);

    for (let i = 0; i < maxLength; i++) {
      const aVal = aParts[i] || 0;
      const bVal = bParts[i] || 0;

      if (aVal !== bVal) {
        return aVal - bVal;
      }
    }

    return 0;
  });
});

const getOptionsForLine = (olnId: number) => {
  return (
    props.orderData?.orderLinesOptions?.filter(
      (option: any) => option.olnId === olnId
    ) || []
  );
};
</script>
<style scoped>
.price-breakdown {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  font-size: 0.875rem;
}

.price-original {
  color: #9ca3af;
  text-decoration: line-through;
  font-size: 0.813rem;
}

.price-discount {
  /* color: #dc2626; */
  font-size: 0.75rem;
  font-weight: 600;
}
</style>
