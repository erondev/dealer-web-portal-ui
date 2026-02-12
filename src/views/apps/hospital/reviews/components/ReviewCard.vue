<template>
  <b-card no-body class="overflow-hidden">
    <b-card-header class="d-flex align-items-center gap-2 border-bottom border-dashed bg-light-subtle">
      <img :src="item.image" alt=""
           class="avatar-xl rounded-circle border border-light border-2">
      <div>
        <p class="text-dark fw-medium fs-15 mb-1">{{ item.name }}</p>
        <p class="mb-0 text-muted">{{ item.specialistIn }}</p>
      </div>
      <div class="ms-auto text-lg-end text-md-end text-sm-end">
        <div class="flex-grow-1 d-inline-flex align-items-center fs-5 mb-2">
          <span v-for="i in new Array(Math.floor(item.overallRating))" class="ti ti-star-filled text-warning"></span>
          <span v-if="!Number.isInteger(item.overallRating)" class="ti ti-star-half-filled text-warning"></span>
          <template v-if="item.overallRating < 5">
            <span v-for="i in new Array(5 - Math.ceil(item.overallRating))" class="ti ti-star text-warning"></span>
          </template>
        </div>
        <p class="mb-0 fw-medium">Rating {{ item.overallRating }}</p>
      </div>
    </b-card-header>
    <b-card-body>
      <h4>{{ abbreviatedNumber(item.totalReviews) }} Reviews and ratings</h4>

      <template v-for="(review,idx) in item.reviews">
        <div :class="idx != item.reviews.length - 1 ? 'my-3' : 'mb-3'">
          <div class="d-flex justify-content-between">
            <div>
              <p class="mb-0 fs-15 fw-medium">{{ review.name }}</p>
              <div class="flex-grow-1 d-inline-flex align-items-center fs-14 mt-0">
              <span v-for="i in new Array(Math.floor(review.rating))"
                    class="ti ti-star-filled text-warning"></span>
                <span v-if="!Number.isInteger(review.rating)" class="ti ti-star-half-filled text-warning"></span>
                <template v-if="review.rating < 5">
                  <span v-for="i in new Array(5 - Math.ceil(review.rating))" class="ti ti-star text-warning"></span>
                </template>
              </div>
            </div>
            <div>
              <p class="mb-0 fs-13 fw-medium text-muted">{{ review.timestamp }}</p>
            </div>
          </div>
          <p class="my-2">{{ review.comment }}</p>
          <div>
            <a href="#!" class="fs-13 me-2 link-reset"><i class="ti ti-thumb-up fs-16"></i> {{ review.likes }}</a>
            <a href="#!" class="fs-13 me-3 link-reset"><i class="ti ti-thumb-down fs-16"></i> {{ review.dislikes }}</a>
          </div>
        </div>
        <hr v-if="idx != item.reviews.length - 1">
      </template>
      <a href="#!" class="link-primary fw-medium">View More Review</a>
    </b-card-body>
  </b-card>
</template>

<script setup lang="ts">
import type {PropType} from "vue";
import type {DoctorReviewType} from "@/views/apps/hospital/reviews/components/data";
import {abbreviatedNumber} from "@/helpers/numbers";

defineProps({
  item: {
    type: Object as PropType<DoctorReviewType>,
    required: true
  }
})
</script>