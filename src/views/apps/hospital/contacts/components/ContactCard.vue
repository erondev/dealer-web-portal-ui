<template>
  <b-card no-body>
    <b-card-body class="text-center">
      <b-row class="justify-content-between mb-3">
        <b-col lg="4" cols="4">
          <div class="d-flex align-items-center fs-16 gap-1">
            <span class="fw-medium">{{ item.rating }} </span>
            <span class="ti ti-star-filled text-warning"></span>
          </div>
        </b-col>
        <b-col lg="4" cols="4">
          <img :src="item.image" alt="" class="avatar-xl rounded">
        </b-col>
        <b-col lg="4" cols="4" class="text-end">
          <div class="d-flex align-items-center justify-content-end fs-16 gap-1">
            <span class="fw-medium">{{ item.distance }}</span>
            <span class="ti ti-map-pin-filled text-primary"></span>
          </div>
        </b-col>
      </b-row>
      <h4>{{ item.name }}</h4>
      <p class="mb-0 text-muted">{{ item.specialistIn }}</p>
      <div class="mt-3 d-flex gap-2 justify-content-center ">
        <a href="#!"
           class="btn btn-soft-danger d-inline-flex align-items-center justify-content-center rounded p-1">
          <Icon icon="solar:chat-round-call-bold-duotone" class="fs-22"/>
        </a>
        <a href="#!"
           class="btn btn-soft-primary d-inline-flex align-items-center justify-content-center rounded p-1">
          <Icon icon="solar:outgoing-call-rounded-bold-duotone" class="fs-22"/>
        </a>
        <a href="#!"
           class="btn btn-soft-success d-inline-flex align-items-center justify-content-center rounded p-1">
          <Icon icon="solar:videocamera-bold-duotone" class="fs-22"/>
        </a>
      </div>
      <div class="text-start mt-3">
        <p class="mb-1 fw-medium fs-14  d-flex align-items-center">Location : <span
            class="fs-13 ms-auto fw-normal">{{ item.address }}</span></p>
        <p class="mb-0 fw-medium fs-14  d-flex align-items-center">
          Email Address :
          <a href="#!" class="fs-13 ms-auto fw-normal">{{ item.email }}</a>
        </p>
      </div>
    </b-card-body>
    <b-card-footer class="border-top border-dashed gap-1 hstack">
      <a href="#!" class="btn btn-outline-primary w-100">Show All Services</a>
      <a href="#!" class="btn btn-primary w-100">Get Appointment</a>
    </b-card-footer>
  </b-card>
</template>

<script setup lang="ts">
import type {PropType} from "vue";
import type {ContactType} from "@/views/apps/hospital/contacts/components/data";
import {Icon} from "@iconify/vue";

defineProps({
  item: {
    type: Object as PropType<ContactType>,
    required: true
  }
})
</script>
