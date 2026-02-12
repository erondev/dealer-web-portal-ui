<template>
  <div class="bg-light bg-opacity-50 rounded-3 p-3">
    <div class="d-flex align-items-center gap-2">
      <img :src="doctor.image" alt="user-image" class="me-1 avatar-xl rounded-circle">
      <div>
        <h4>{{ doctor.name }}</h4>
        <p v-if="doctor.specialistIn" class="text-muted">{{ doctor.specialistIn }}</p>
        <p v-if="doctor.overallRating" class="m-0 fs-14"><i class="ti ti-star-filled text-warning"></i>
          {{ doctor.overallRating }} &bull;
          <a v-if="doctor.totalReviewCount" href="#" class="link-reset fw-medium">
            {{ doctor.totalReviewCount }}+
            Reviews <i class="ti ti-arrow-right"></i>
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type {PropType} from "vue";
import type {DoctorType} from "@/views/dashboards/clinic/components/types";

defineProps({
  doctor: {
    type: Object as PropType<DoctorType>,
    required: true
  }
})
</script>