<template>
  <b-card no-body>
    <b-card-body>
      <h5 class="text-muted fs-13 text-uppercase">{{ item.label }}</h5>
      <div class="d-flex align-items-center justify-content-center gap-2 my-2 py-1">
        <div class="user-img fs-42 flex-shrink-0">
          <span class="avatar-title text-bg-primary rounded-circle fs-22">
            <Icon :icon="item.icon"></Icon>
          </span>
        </div>
        <h3 class="mb-0 fw-bold">{{ item.prefix }}{{ item.value }}{{ item.suffix }}</h3>
      </div>
      <p class="mb-0 text-muted">
        <span v-if="item.growth < 0" class="text-danger me-2">
          <i class="ti ti-caret-down-filled"></i>
          {{ Math.abs(item.growth) }}%
        </span>

        <span v-else class="text-success me-2"><i class="ti ti-caret-up-filled"></i> {{ item.growth }}%</span>

        <span v-if="item.duration" class="text-nowrap">Since last {{ item.duration }}</span>
      </p>
    </b-card-body>
  </b-card>
</template>

<script setup lang="ts">
import type {StatisticType} from "@/views/dashboards/sales/components/types";
import type {PropType} from "vue";
import {Icon} from "@iconify/vue";

defineProps({
  item: {
    type: Object as PropType<StatisticType>,
    required: true
  }
})
</script>

