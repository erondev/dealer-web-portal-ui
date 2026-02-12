<template>
  <VerticalLayout>
    <PageTitle title="Reviews" subtitle="Hospital"/>

    <b-row>
      <b-col xl="4" lg="6" v-for="(item,idx) in doctorReviews" :key="idx">
        <ReviewCard :item="item"/>
      </b-col>
    </b-row>

  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import {doctorReviews} from "@/views/apps/hospital/reviews/components/data";
import ReviewCard from "@/views/apps/hospital/reviews/components/ReviewCard.vue";
</script>