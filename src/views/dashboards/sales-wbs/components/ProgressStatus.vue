<template>
  <b-modal
    v-model="isOpen"
    title="Order progress status"
    title-tag="h4"
    size="lg"
    hide-footer
    scrollable
  >
    <b-row v-if="orderData?.order?.[0]">
      <b-col>
        <b-card class="shadow-none">
          <b-row class="d-flex align-items-center border-bottom pb-4 mb-4">
            <div></div>

            <b-col lg="2" class="mb-2">
              <div
                class="bg-light bg-gradient rounded-3 p-2 d-flex justify-content-center align-items-center"
              >
                <i
                  class="ti ti-package icon-responsive"
                  style="font-size: 4rem"
                ></i>
              </div>
            </b-col>

            <b-col lg="5" class="justify-content-center align-items-center">
              <h5 class="mb-1 fw-bold">
                PO Number: {{ orderData?.order[0]?.ordPONumber }}
              </h5>
              <p class="mb-1 text-muted small">
                Customer:
                <span class="text-dark fw-medium">{{
                  form?.venCompanyName
                }}</span>
              </p>
              <span
                :class="`badge bg-${getStatusClass(
                  orderData?.insightOrderStatus[0]?.sttValue
                )} bg-opacity-10 text-${getStatusClass(
                  orderData?.insightOrderStatus[0]?.sttValue
                )} border border-${getStatusClass(
                  orderData?.insightOrderStatus[0]?.sttValue
                )} border-opacity-10 fs-6`"
              >
                <i :class="iconClass"></i>
                {{
                  groupMap[orderData?.insightOrderStatus[0]?.sttValue] ||
                  "In Progress"
                }}
              </span>
            </b-col>
            <b-col lg="4">
              <b>Order number:</b>
              <div class="input-group">
                <span class="input-group-text text-muted">#</span>
                <input
                  type="text"
                  class="form-control"
                  :value="orderData?.order[0]?.ordOrderNo"
                  readonly
                  id="trackingInput"
                />
                <button class="btn btn-outline-primary" @click="copyTracking()">
                  <i class="ti ti-clipboard"></i>
                </button>
              </div>
            </b-col>
          </b-row>

          <div>
            <div class="step-wizard">
              <div
                class="progress-line"
                :style="{ width: progressWidth }"
              ></div>

              <div :class="stepProgress(1010)">
                <div class="step-circle"><i class="ti ti-check"></i></div>
                <div class="step-text">Imported</div>
              </div>

              <div :class="stepProgress(1200)">
                <div class="step-circle">
                  <i class="ti ti-progress-check"></i>
                </div>
                <div class="step-text">In Progress</div>
              </div>

              <div :class="stepProgress(1600)">
                <div class="step-circle">
                  <i class="ti ti-loader rotating-icon"></i>
                </div>
                <div class="step-text">In Production</div>
              </div>

              <div :class="stepProgress(1800)">
                <div class="step-circle"><i class="ti ti-truck"></i></div>
                <div class="step-text">Shipped</div>
              </div>
            </div>
            <div>
              <h5 class="fw-bold mb-4 mt-5">Recent Activity</h5>
              <div class="timeline-wrapper" v-if="orderStatus">
                <div
                  v-for="(orderStatusItem, index) in filteredOrderStatus"
                  :key="`${orderStatusItem.sttValue}-${index}`"
                  :class="[
                    'timeline-item',
                    index === 0 ? 'current' : 'completed',
                  ]"
                >
                  <div class="timeline-icon"></div>
                  <div class="d-flex justify-content-between mb-1">
                    <h6
                      :class="[
                        'fw-bold mb-0',
                        index === 0 ? 'text-primary' : '',
                      ]"
                    >
                      {{ groupMap[orderStatusItem.sttValue] || "Status" }}
                    </h6>
                    <span class="timeline-date mx-2">{{
                      formatDate(orderStatusItem.createdOn)
                    }}</span>
                  </div>
                  <p class="text-muted small mb-0">
                    Order status updated to
                    {{ groupMap[orderStatusItem.sttValue] || "Unknown" }}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </b-card>
      </b-col>
    </b-row>
  </b-modal>
  <div class="toast-container position-fixed bottom-0 end-0 p-3">
    <div
      id="liveToast"
      class="toast"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div class="toast-header">
        <i class="ti ti-clipboard-check text-success me-2"></i>
        <strong class="me-auto">Copied</strong>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="toast"
          aria-label="Close"
        ></button>
      </div>
      <div class="toast-body">Order number copied to clipboard.</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { Toast } from "bootstrap";

interface Props {
  isOpen: boolean;
  orderData: any;
  form: any;
  orderStatus: any;
  notes?: string;
}

const iconClass = ref("ti ti-loader rotating-icon");
const props = withDefaults(defineProps<Props>(), {
  notes: "",
});

const emit = defineEmits<{
  (e: "close"): void;
  (e: "update:isOpen", value: boolean): void;
}>();

const isOpen = computed({
  get: () => props.isOpen,
  set: (value: boolean) => emit("update:isOpen", value),
});

const getStatusClass = (status: number | undefined): string => {
  if (!status) return "secondary";

  const statusLower = status;
  if ([1010, 1100].includes(statusLower)) {
    iconClass.value = "ti ti-check";
    return "warning";
  }
  if ([1250, 1400, 1500, 1550].includes(statusLower)) {
    iconClass.value = "ti ti-progress-check ";
    return "info";
  }
  if (statusLower === 1600) {
    iconClass.value = "ti ti-loader rotating-icon";
    return "primary";
  }
  if ([1800, 1900].includes(statusLower)) {
    iconClass.value = "ti ti-truck";
    return "success";
  }
  return "info";
};
const stepProgress = (stepStatus: number) => {
  const status = props.orderData?.insightOrderStatus[0]?.sttValue;

  if (!status) return "step-item";

  if (status > stepStatus) {
    return "step-item completed";
  }

  if (status >= stepStatus) {
    if (stepStatus === 1010 && status === 1010) {
      return "step-item active";
    }

    if (stepStatus === 1100 && status === 1100) {
      return "step-item active";
    }
    if (stepStatus === 1200 && status >= 1200 && status < 1600) {
      return "step-item active";
    }
    if (stepStatus === 1600 && status >= 1600 && status < 1800) {
      return "step-item active";
    }
    if (stepStatus === 1800 && status >= 1800) {
      return "step-item active";
    }
  }

  return "step-item";
};

const progressWidth = computed(() => {
  const status = props.orderData?.insightOrderStatus[0]?.sttValue;

  if (!status) return "0%";

  if (status >= 1010 && status < 1200) return "10%";
  if (status >= 1200 && status < 1600) return "45%";
  if (status >= 1600 && status < 1800) return "66.66%";
  if (status >= 1800) return "100%";

  return "0%";
});

const formatDate = (date: string | Date) => {
  if (!date) return "";

  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
const filteredOrderStatus = computed(() => {
  if (!props.orderStatus) return [];

  const reversed = props.orderStatus.slice().reverse();
  const seen = new Set<string>();

  return reversed.filter((item: any) => {
    const groupName = groupMap[item.sttValue];
    if (seen.has(groupName)) {
      return false;
    }
    seen.add(groupName);
    return true;
  });
});

const copyTracking = () => {
  const trackingInput = document.getElementById(
    "trackingInput"
  ) as HTMLInputElement;
  if (trackingInput) {
    const toastEl = document.getElementById("liveToast");
    const toast = new Toast(toastEl!);
    trackingInput.select();
    trackingInput.setSelectionRange(0, 99999); // For mobile devices
    document.execCommand("copy");
    toast.show();
  }
};
const groupMap: Record<number, string> = {
  1010: "Imported",
  1100: "Imported",
  1200: "Acknowledged",
  1250: "In Processing",
  1300: "In Processing",
  1400: "In Processing",
  1500: "In Processing",
  1550: "In Processing",
  1600: "In Production",
  1800: "Shipped",
  1900: "Shipped",
};
</script>

<style scoped>
@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.rotating-icon {
  display: inline-block;
  animation: rotate 1.8s linear infinite;
}

.card-shadow {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.05);
  border: none;
  border-radius: 12px;
}

/* --- Top Progress Bar (Stepper) --- */
.step-wizard {
  display: flex;
  justify-content: space-between;
  position: relative;
  margin-bottom: 2rem;
  padding: 0 10px;
}

/* Gray background line */
.step-wizard::before {
  content: "";
  position: absolute;
  top: 15px;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: #e9ecef;
  z-index: 0;
}

/* Colored progress line (dynamic) */
.progress-line {
  position: absolute;
  top: 15px;
  left: 0;
  height: 3px;
  background-color: #0d6efd;
  z-index: 0;
  transition: width 0.5s ease;
}

.step-item {
  position: relative;
  z-index: 1;
  text-align: center;
  width: 25%; /* 4 steps */
}

.step-circle {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  background-color: #fff;
  border: 3px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 10px auto;
  color: #adb5bd;
  font-weight: bold;
  transition: all 0.3s ease;
}

/* Completed State */
.step-item.completed .step-circle {
  background-color: #465dff; /* Success Green */
  border-color: #465dff;
  color: #fff;
}

/* Active State (Current) */
.step-item.active .step-circle {
  background-color: #465dff; /* Primary Blue */
  border-color: #465dff;
  color: #fff;
  box-shadow: 0 0 0 4px rgba(13, 110, 253, 0.2);
}

.step-text {
  font-size: 0.85rem;
  color: #6c757d;
  font-weight: 500;
}
.step-item.active .step-text {
  color: #0d6efd;
  font-weight: 700;
}

/* --- Vertical Timeline (Details) --- */
.timeline-wrapper {
  position: relative;
  padding-left: 1rem;
}

.timeline-item {
  position: relative;
  padding-left: 2.5rem;
  padding-bottom: 2rem;
  border-left: 2px solid #e9ecef;
}

.timeline-item:last-child {
  border-left: 2px solid transparent;
  padding-bottom: 0;
}

/* The point (Icon) of the timeline */
.timeline-icon {
  position: absolute;
  left: -11px; /* Center over the line (2px border, 30px icon width approx) */
  top: 0;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #fff;
  border: 2px solid #e9ecef;
  z-index: 1;
}

.timeline-item.completed .timeline-icon {
  background-color: #198754;
  border-color: #198754;
}

.timeline-item.current .timeline-icon {
  background-color: #0d6efd;
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.2);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.2);
    transform: scale(1);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(13, 110, 253, 0.1);
    transform: scale(1.1);
  }
}

.timeline-date {
  font-size: 0.8rem;
  color: #6c757d;
  min-width: 60px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100px;
}

@media (min-width: 768px) {
  .timeline-date {
    max-width: none;
  }
}

.product-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

/* Mobile Adjustments */
@media (max-width: 576px) {
  .step-text {
    font-size: 0.7rem;
    display: none; /* Hide stepper text on very small screens */
  }
  .step-item.active .step-text,
  .step-item.completed .step-text {
    display: block; /* Show only active */
  }
}

.icon-responsive {
  font-size: 3rem;
}

@media (min-width: 768px) {
  .icon-responsive {
    font-size: 4.5rem;
  }
}

@media (min-width: 1200px) {
  .icon-responsive {
    font-size: 5.5rem;
  }
}
</style>
