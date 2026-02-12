<template>
  <VerticalLayout>
    <PageTitle title="Invoices" subtitle="Invoice"/>

    <b-card no-body>
      <b-card-body class="p-0">
        <b-row class="row-cols-xxl-5 row-cols-md-3 row-cols-1 g-0 text-center align-items-center">
          <b-col v-for="(item,idx) in statistics" :key="idx" class="border-end border-light border-dashed">
            <div class="mt-3 mt-md-0 p-3">
              <h5 class="text-muted fs-13 text-uppercase">{{ item.label }}</h5>
              <div class="d-flex align-items-center justify-content-center gap-2 my-3">
                <div class="avatar-sm flex-shrink-0">
                  <span v-if="item.icon" class="avatar-title rounded-circle fs-22"
                        :class="`bg-${item.variant}-subtle text-${item.variant}`">
                    <Icon :icon="item.icon"/>
                  </span>
                </div>
                <h3 class="mb-0 fw-bold">{{ item.prefix }}{{ item.value }}{{ item.suffix }}</h3>
              </div>
              <p class="mb-0 text-muted">
                <span v-if="item.growth > 0" class="text-success me-2"><i
                    class="ti ti-caret-up-filled"></i> {{ item.growth }}%</span>
                <span v-else class="text-danger me-2"><i class="ti ti-caret-down-filled"></i>
                  {{ Math.abs(item.growth) }}%
                </span>
                <span class="text-nowrap">Since last {{ item.duration }}</span>
              </p>
            </div>
          </b-col>
        </b-row>
      </b-card-body>
    </b-card>

    <div class="d-flex flex-wrap flex-lg-nowrap align-items-center gap-2 mb-3">
      <div class="d-inline-flex align-items-center gap-2 me-auto">
        <h5 class="mb-0 fs-14 text-muted">Last Updated a minute ago</h5>
        <a href="#!"><i class="ti ti-refresh align-middle fs-16"></i></a>
      </div>

      <div class="d-inline-flex flex-wrap align-items-center gap-1">
        <a href="#!"><img :src="mastercard" alt="master card img" height="24"></a>
        <a href="#!"><img :src="visa" alt="vis card img" height="24"></a>
        <p class="mb-0">Invoice get paid 3x faster with online payments, <a href="#!" class="fw-medium">Turn On
          Payments</a></p>
      </div>
    </div>

    <b-row>
      <b-col cols="12">
        <b-card no-body>
          <b-card-header class="border-bottom card-tabs d-flex flex-wrap align-items-center gap-2">
            <div class="flex-grow-1">
              <b-card-title tag="h4" class="mb-0">Invoices</b-card-title>
            </div>

            <div class="d-flex flex-wrap flex-lg-nowrap gap-2">
              <div class="flex-shrink-0 d-flex align-items-center gap-2">
                <div class="position-relative">
                  <input type="text" class="form-control ps-4" placeholder="Search Here...">
                  <i class="ti ti-search position-absolute top-50 translate-middle-y start-0 ms-2"></i>
                </div>
              </div>
              <a href="apps-invoice-create.html" class="btn btn-primary"><i class="ti ti-plus me-1"></i>Add Invoice</a>
            </div>
          </b-card-header>

          <b-table-simple responsive hover class="text-nowrap mb-0">
            <b-thead class="bg-light-subtle">
              <b-tr>
                <b-th class="ps-3" style="width: 50px;">
                  <b-form-checkbox/>
                </b-th>
                <b-th>Invoice ID</b-th>
                <b-th>Category</b-th>
                <b-th>Created On</b-th>
                <b-th>Invoice To</b-th>
                <b-th>Amount</b-th>
                <b-th>Due Date</b-th>
                <b-th>Status</b-th>
                <b-th class="text-center" style="width: 120px;">Action</b-th>
              </b-tr>
            </b-thead>
            <b-tbody>
              <b-tr v-for="(item,idx) in invoices" :key="idx">
                <b-td class="ps-3">
                  <b-form-checkbox/>
                </b-td>
                <b-td><span class="text-muted fw-semibold">#{{ item.id }}</span></b-td>
                <b-td>{{ item.category }}</b-td>
                <b-td><span class="fs-15 text-muted">{{ item.createdOn }}</span></b-td>
                <b-td>
                  <div class="d-flex align-items-center gap-2">
                    <div class="avatar-sm">
                      <img :src="item.invoiceTo.image" alt="" class="img-fluid rounded-circle">
                    </div>
                    <h6 class="fs-14 mb-0">{{ item.invoiceTo.name }}</h6>
                  </div>
                </b-td>
                <b-td>{{ currency }}{{ item.amount }}</b-td>
                <b-td><span class="fs-15 text-muted">{{ item.dueDate }}</span></b-td>
                <b-td>
                  <b-badge :variant="null" class="fs-12 p-1"
                           :class="item.status === 'paid' ? 'bg-success-subtle text-success' : item.status === 'cancelled' ? 'bg-danger-subtle text-danger' : 'bg-warning-subtle text-warning'">
                    {{ toSentenceCase(item.status) }}
                  </b-badge>
                </b-td>
                <b-td class="pe-3">
                  <div class="hstack gap-1 justify-content-end">
                    <a href="javascript:void(0);" class="btn btn-soft-primary btn-icon btn-sm rounded-circle"> <i
                        class="ti ti-eye"></i></a>
                    <a href="javascript:void(0);" class="btn btn-soft-success btn-icon btn-sm rounded-circle"> <i
                        class="ti ti-edit fs-16"></i></a>
                    <a href="javascript:void(0);" class="btn btn-soft-danger btn-icon btn-sm rounded-circle"> <i
                        class="ti ti-trash"></i></a>
                  </div>
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>

          <b-card-footer>
            <b-pagination v-model="currentPage" :total-rows="30" :per-page="10"
                          class="justify-content-end mb-0"/>
          </b-card-footer>
        </b-card>
      </b-col>
    </b-row>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import {invoices, statistics} from "@/views/apps/invoice/components/data";
import {Icon} from "@iconify/vue";

import mastercard from "@/assets/images/cards/mastercard.svg"
import visa from "@/assets/images/cards/visa.svg"
import {ref} from "vue";
import {currency} from "../../../helpers";
import {toSentenceCase} from "../../../helpers/change-casing";

const currentPage = ref(1)

</script>

