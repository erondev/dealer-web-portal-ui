<script setup lang="ts">
import { computed } from "vue";

interface ProductOption {
  featureId: number;
  featureName: string;
  featureDescription: string;
  featureType: number;
  featureSequence: number;
  ftrIsCalculated: number;
  ftrSetOption: string | null;
  selectedOptionId: number | null;
  pftrIsIdentityRelevant: boolean;
  ftrSetOptionOverride: number;
  options: Array<{
    optionId: number;
    optionCode: string;
    optionDescription: string;
    optionDefault: boolean;
    optionSequence: number;
    disabled?: boolean;
  }>;
}

const props = defineProps<{
  options: ProductOption[];
  productId: number;
}>();

const emit = defineEmits<{
  (
    e: "update-option",
    data: { productId: number; featureId: number; optionId: number }
  ): void;
}>();

const visibleOptions = computed(() =>
  props.options.filter(
    (f) => f.pftrIsIdentityRelevant && f.ftrIsCalculated != 1
  )
);

const handleOptionChange = (featureId: number, optionId: number) => {
  emit("update-option", { productId: props.productId, featureId, optionId });
};
</script>

<template>
  <b-table-simple
    small
    hover
    responsive
    class="table table-bordered table-striped table-hover table-sm"
  >
    <b-thead>
      <b-tr>
        <b-th>Feature</b-th>
        <b-th>Option</b-th>
        <b-th width="100px">Code</b-th>
      </b-tr>
    </b-thead>
    <b-tbody>
      <template v-if="visibleOptions.length === 0">
        <tr>
          <td colspan="3" class="text-center text-muted">
            No options available
          </td>
        </tr>
      </template>

      <tr v-for="feature in visibleOptions" :key="feature.featureId">
        <td
          :class="{
            'text-danger': !feature.selectedOptionId,
            'font-weight-bold': feature.ftrIsCalculated === 1,
          }"
        >
          {{ feature.featureName }}
          <span
            v-if="feature.ftrIsCalculated === 1"
            class="badge badge-sm bg-info ms-1"
            >Auto</span
          >
        </td>
        <td>
          <select
            class="form-select form-select-sm"
            :value="feature.selectedOptionId"
            :disabled="feature.ftrIsCalculated === 1"
            @change="
              handleOptionChange(
                feature.featureId,
                +($event.target as HTMLSelectElement).value
              )
            "
          >
            <option value="">Select…</option>
            <option
              v-for="option in feature.options"
              :key="option.optionId"
              :value="option.optionId"
              :disabled="option.disabled"
              :class="{ 'text-muted': option.disabled }"
            >
              {{ option.optionDescription }}
              <template v-if="option.disabled"> (Not Available)</template>
            </option>
          </select>
        </td>
        <td>
          <span v-if="feature.selectedOptionId" class="badge bg-primary">
            {{
              feature.options.find(
                (o: any) => o.optionId === feature.selectedOptionId
              )?.optionCode
            }}
          </span>
        </td>
      </tr>
    </b-tbody>
  </b-table-simple>
</template>

<style scoped>
.table-sm td,
.table-sm th {
  padding: 0.5rem;
}

.text-muted {
  opacity: 0.5;
}

.font-weight-bold {
  font-weight: 600;
}
</style>
