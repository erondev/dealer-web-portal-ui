<template>
  <b-card no-body>
    <img :src="product.image" alt="product images" class="img-fluid">

    <b-card-body class="border-top border-dashed">
      <h5 class="text-primary fw-medium">{{ product.category }}</h5>
      <div>
        <router-link :to="product.route" class="fw-semibold fs-16 text-dark">{{ product.name }}</router-link>
      </div>
      <h5 class="my-1">Size :

        <span v-for="(size,idx) in product.size">{{ size }}<span v-if="idx != product.size.length-1">, </span></span>

      </h5>
      <div class="flex-grow-1 d-inline-flex align-items-center fs-16 mt-1">

        <span v-for="i in new Array(Math.floor(product.rating))" class="ti ti-star-filled text-warning"></span>
        <span v-if="!Number.isInteger(product.rating)" class="ti ti-star-half-filled text-warning"></span>
        <template v-if="product.rating < 5">
          <span v-for="i in new Array(5 - Math.ceil(product.rating))" class="ti ti-star text-warning"></span>
        </template>

        <span class="ms-1 fs-14">{{ abbreviatedNumber(product.totalReview) }} Reviews </span>
      </div>
    </b-card-body>

    <div
        class="card-footer d-flex flex-wrap align-items-center justify-content-between border-top border-dashed">
      <h4 class="fw-semibold text-danger d-flex align-items-center gap-2 mb-0">
        <span class="text-muted text-decoration-line-through">{{ currency }}{{ product.price }}</span>
        {{ currency }} {{ (product.price - calculateDiscount(product)).toFixed(2) }}
      </h4>

      <button class="btn btn-soft-primary px-2 fs-20" @click="updateQuantity(product,1)">
        <Icon icon="solar:cart-3-bold-duotone"/>
      </button>
    </div>

    <span class="position-absolute top-0 end-0 p-2">
        <button type="button" class="btn btn-icon btn-light rounded-circle" @click="toggleToWishlist(product)">
          <Icon v-if="isInWishlist(product)" icon="solar:heart-angle-bold-duotone"
                class="fs-22 text-danger"/>
          <Icon v-else icon="solar:heart-angle-bold-duotone"
                class="fs-22"/>
        </button>
    </span>

    <span v-if="product.tag" class="position-absolute top-0 start-0 p-2">
      <b-badge variant="danger" class="fs-11">{{ product.tag }}</b-badge>
    </span>
  </b-card>
</template>

<script setup lang="ts">
import type {ProductType} from "@/types/shop";
import type {PropType} from "vue";
import {abbreviatedNumber} from "@/helpers/numbers";
import {currency} from "@/helpers";
import {Icon} from "@iconify/vue";
import {calculateDiscount} from "@/helpers/shop";

import {useShoppingStore} from "@/stores/shop"

defineProps({
  product: {
    type: Object as PropType<ProductType>,
    required: true
  }
})

const {isInWishlist, toggleToWishlist, isInCart, updateQuantity} = useShoppingStore()
</script>