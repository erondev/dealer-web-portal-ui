<template>
  <VerticalLayout>
    <PageTitle title="Patient Details" subtitle="Hospital"/>

    <b-row>
      <b-col xl="4" lg="12">
        <b-card no-body>
          <b-card-body>
            <div class="d-flex align-items-center gap-2">
              <img :src="avatar5" alt=""
                   class="avatar-xl rounded-circle border border-light border-2">
              <div>
                <h4 class="text-dark fw-medium">Ernest J. Johnson</h4>
                <p class="mb-0 text-muted">ID: PS49201</p>
              </div>
              <div class="ms-auto">
                <b-badge variant="success" class="px-2 py-1 fs-12">Active</b-badge>
              </div>

            </div>
            <div class="mt-3">
              <h4 class="fs-15">Contact Details :</h4>
              <div class="mt-3">
                <div class="d-flex align-items-center gap-2 mb-2">
                  <div class="bg-opacity-75 d-flex align-items-center justify-content-center rounded">
                    <Icon icon="solar:point-on-map-bold-duotone" class="fs-20 text-primary"/>
                  </div>
                  <p class="mb-0 text-dark">2713 Frum Street Nashville, TN 37207</p>
                </div>
                <div class="d-flex align-items-center gap-2 mb-2">
                  <div class="bg-opacity-75 d-flex align-items-center justify-content-center rounded">
                    <Icon icon="solar:smartphone-2-bold-duotone" class="fs-20 text-primary"/>
                  </div>
                  <p class="mb-0 text-dark">+ (901) 234.5678</p>
                </div>
                <div class="d-flex align-items-center gap-2">
                  <div class="bg-opacity-75 d-flex align-items-center justify-content-center rounded">
                    <Icon icon="solar:letter-bold-duotone" class="fs-20 text-primary"/>
                  </div>
                  <p class="mb-0 text-dark">2713 Frum Street Nashville, TN 37207</p>
                </div>
              </div>
            </div>
            <div class="mt-3">
              <h4 class="fs-15">Diagnosis Details :</h4>
              <p class="mb-0 text-muted fs-14 mt-2">Hypertonic disease. Persistent atrial fibrillation. Chronic heart
                failure</p>
            </div>
            <div class="mt-3">
              <h4 class="fs-15">Treatment :</h4>
              <b-row class="mt-1 g-2">
                <b-col lg="4" cols="6">
                  <h4 class="fw-medium mb-0">10 G</h4>
                  <p class="mb-0 text-muted lh-lg">Dopamine</p>
                </b-col>
                <b-col lg="4" cols="6">
                  <h4 class="fw-medium mb-0">5-8 G</h4>
                  <p class="mb-0 text-muted lh-lg">Salt Restriction/day</p>
                </b-col>
                <b-col lg="4" cols="6">
                  <h4 class="fw-medium mb-0">1.5-2 L</h4>
                  <p class="mb-0 text-muted lh-lg">Fluid Restriction/day</p>
                </b-col>
                <b-col lg="4" cols="6">
                  <h4 class="fw-medium mb-0">90MM</h4>
                  <p class="mb-0 text-muted lh-lg">Nitroglycerin for BP</p>
                </b-col>
              </b-row>
            </div>
          </b-card-body>
          <b-card-footer class="border-top border-dashed gap-1 hstack">
            <a href="#" class="btn btn-primary w-100">Open Chat</a>
            <a href="#" class="btn btn-light w-100">Call Patient</a>
            <a href="#"
               class="btn btn-dark d-inline-flex align-items-center justify-content-center rounded avatar-md"><i
                class="ti ti-edit fs-20"></i></a>
          </b-card-footer>
        </b-card>

        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <div class="d-flex align-items-center gap-2">
              <div class="d-block">
                <b-card-title tag="h4" class="mb-0">Check Up File</b-card-title>
              </div>
              <div class="ms-auto">
                <a href="#" class="btn btn-soft-primary btn-sm">View All</a>
              </div>
            </div>
          </b-card-header>
          <b-card-body>
            <div v-for="(file,idx) in checkUpFiles" :key="idx"
                 class="d-flex p-2 rounded align-items-center gap-2 bg-light-subtle border border-dashed"
                 :class="{'mt-2':idx!=0}">
              <div class="avatar avatar-lg  d-flex align-items-center justify-content-center rounded-circle">
                <Icon icon="solar:file-download-bold" class="text-primary fs-3"/>
              </div>
              <div class="d-block">
                <a href="#" class="text-dark fw-medium">{{ file.name }}</a>
                <p class="text-muted mb-0 fs-13">{{ file.size }}</p>
              </div>
              <div class="ms-auto text-end">
                <b-dropdown :variant="null" toggle-class="card-drop p-0" no-caret>
                  <template v-slot:button-content>
                    <i class="ti ti-dots-vertical"></i>
                  </template>

                  <b-dropdown-item>Download</b-dropdown-item>
                  <b-dropdown-item>Share</b-dropdown-item>
                </b-dropdown>
              </div>
            </div>
          </b-card-body>
        </b-card>

        <b-card no-body>
          <b-card-header class="d-flex align-items-center justify-content-between border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Water</b-card-title>
            <div>
              <p class="mb-0 fs-15 text-dark fw-medium">Goal: 15/56</p>
            </div>
          </b-card-header>
          <b-card-body>
            <div class="custom-progress rounded">
              <div class="progress-info d-flex justify-content-between align-items-center">
                <div>
                  <span class="align-middle fw-medium fs-16">Cups Tracked</span>
                </div>
                <span class="fw-medium text-muted float-end">56</span>
              </div>
              <div class="progress-data rounded bg-primary" style="width: 15%;"></div>
            </div>
            <ApexChart :chart="waterChart" class="mt-5"/>
          </b-card-body>
        </b-card>

      </b-col>

      <b-col xl="8" lg="12">
        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Patient Information</b-card-title>
          </b-card-header>
          <b-card-body>
            <b-row class="justify-content-between align-items-center">
              <b-col lg="3" cols="6" class="border-end border-dashed">
                <p class="text-muted mb-1">Gender</p>
                <p class="fs-15 fw-medium mb-3">Male</p>
                <p class="text-muted mb-1">Date Of Birth</p>
                <p class="fs-15 fw-medium mb-0">1 January 1980</p>
              </b-col>
              <b-col lg="3" cols="6" class="border-end border-dashed">
                <p class="text-muted mb-1">Phone</p>
                <p class="fs-15 fw-medium mb-3">+ (901) 234.5678</p>
                <p class="text-muted mb-1">City</p>
                <p class="fs-15 fw-medium mb-0">New York</p>
              </b-col>
              <b-col lg="3" cols="6">
                <p class="text-muted mb-1">Address</p>
                <p class="fs-15 fw-medium mb-3">2713 Frum Street Nashville, TN</p>
                <p class="text-muted mb-1">Register Date</p>
                <p class="fs-15 fw-medium mb-0">18 May 2022</p>
              </b-col>
            </b-row>
            <hr class="my-3">
            <h4 class="mb-0 fs-15 fw-semibold">Body Status :</h4>
            <b-row class="mt-2 g-2">
              <b-col lg="2" cols="6">
                <h3 class="fw-medium">22.3</h3>
                <p class="mb-0 text-muted">BIM <span class="text-success fw-medium"><i
                    class="ti ti-arrow-down"></i>10</span></p>
              </b-col>
              <b-col lg="2" cols="6">
                <h3 class="fw-medium">70 <span class="text-muted fs-15">kg</span></h3>
                <p class="mb-0 text-muted">Weight <span class="text-success fw-medium"><i class="ti ti-arrow-down"></i>13 kg</span>
                </p>
              </b-col>
              <b-col lg="2" cols="6">
                <h3 class="fw-medium">175 <span class="text-muted fs-15">cm</span></h3>
                <p class="mb-0 text-muted">Height</p>
              </b-col>
              <b-col lg="2" cols="6">
                <h3 class="fw-medium">124/80</h3>
                <p class="mb-0 text-muted">Blood Pressure <span class="text-danger fw-medium"><i
                    class="ti ti-arrow-up"></i>12</span></p>
              </b-col>
            </b-row>
          </b-card-body>
        </b-card>

        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <div class="d-flex align-items-center gap-2">
              <div class="d-block">
                <b-card-title tag="h4" class="mb-0">Medical History</b-card-title>
              </div>
              <div class="ms-auto">
                <a href="#" class="btn btn-soft-primary btn-sm">Edit</a>
              </div>
            </div>
          </b-card-header>
          <b-card-body>
            <b-row class="g-3">
              <b-col lg="6">
                <div class="d-flex p-2 rounded align-items-center gap-2 border">
                  <div
                      class="avatar avatar-lg bg-danger-subtle  d-flex align-items-center justify-content-center rounded">
                    <Icon icon="solar:heart-pulse-bold" class="text-danger fs-32"/>
                  </div>
                  <div>
                    <p class="text-muted fw-medium mb-1 fs-15">Chronic Disease</p>
                    <p class="text-dark fw-medium mb-0 fs-15">IHD, Obesity, Chronic thyroid disorder</p>
                  </div>
                </div>
              </b-col>
              <b-col lg="6">
                <div class="d-flex p-2 rounded align-items-center gap-2 border">
                  <div
                      class="avatar avatar-lg bg-primary-subtle  d-flex align-items-center justify-content-center rounded">
                    <Icon icon="solar:waterdrop-bold" class="text-primary fs-32"/>
                  </div>
                  <div>
                    <p class="text-muted fw-medium mb-1 fs-15">Diabetes Emergencies</p>
                    <p class="text-dark fw-medium mb-0 fs-15">Diabetic Ketoacidosis</p>
                  </div>
                </div>
              </b-col>
              <b-col lg="6">
                <div class="d-flex p-2 rounded align-items-center gap-2 border">
                  <div
                      class="avatar avatar-lg bg-warning-subtle  d-flex align-items-center justify-content-center rounded">
                    <Icon icon="solar:medical-kit-bold" class="text-warning fs-32"/>
                  </div>
                  <div>
                    <p class="text-muted fw-medium mb-1 fs-15">Sugary</p>
                    <p class="text-dark fw-medium mb-0 fs-15">Liposuction</p>
                  </div>
                </div>
              </b-col>
              <b-col lg="6">
                <div class="d-flex p-2 rounded align-items-center gap-2 border">
                  <div
                      class="avatar avatar-lg bg-info-subtle  d-flex align-items-center justify-content-center rounded">
                    <Icon icon="solar:users-group-two-rounded-bold" class="text-info fs-32"/>
                  </div>
                  <div>
                    <p class="text-muted fw-medium mb-1 fs-15">Family Disease</p>
                    <p class="text-dark fw-medium mb-0 fs-15">Obesity (Father)</p>
                  </div>
                </div>
              </b-col>
              <div class="col-lg-12">
                <div class="d-flex p-2 rounded align-items-center gap-2 border">
                  <div
                      class="avatar avatar-lg bg-success-subtle  d-flex align-items-center justify-content-center rounded flex-shrink-0">
                    <Icon icon="solar:dropper-3-bold" class="text-success fs-32"/>
                  </div>
                  <div>
                    <p class="text-muted fw-medium mb-1 fs-15">Diabetes Related Complication</p>
                    <p class="text-dark fw-medium mb-0 fs-15">Nephropathy, Neuropathy, Retinopathy, Diabetic foot</p>
                  </div>
                </div>
              </div>
            </b-row>

          </b-card-body>
        </b-card>

        <b-row>
          <b-col lg="6">
            <b-card no-body>
              <b-card-header class="border-bottom border-dashed">
                <div class="d-flex align-items-center gap-2">
                  <div class="d-block">
                    <b-card-title tag="h4" class="mb-0">Patient Statistic</b-card-title>
                  </div>

                  <div class="ms-auto">
                    <b-dropdown :variant="null" size="sm" no-caret toggle-class="btn-soft-primary">
                      <template v-slot:button-content>
                        This Month
                      </template>
                      <b-dropdown-item>Download</b-dropdown-item>
                      <b-dropdown-item>Export</b-dropdown-item>
                      <b-dropdown-item>Import</b-dropdown-item>
                    </b-dropdown>
                  </div>
                </div>
              </b-card-header>
              <b-card-body>
                <ApexChart :chart="statisticChart"/>
                <div class="mt-4">
                  <p class="text-primary mb-0 fw-medium fs-16">Total Visit 11</p>
                </div>
              </b-card-body>
            </b-card>
          </b-col>

          <b-col lg="6">
            <b-card no-body>
              <b-card-header class="border-bottom border-dashed">
                <div class="d-flex align-items-center gap-2">
                  <div class="d-block">
                    <b-card-title tag="h4" class="mb-0">Diet</b-card-title>
                  </div>
                  <div class="ms-auto">
                    <a href="#" class="btn btn-soft-primary btn-sm">Add Note</a>
                  </div>
                </div>
              </b-card-header>

              <b-card-body>
                <b-row class="g-2">
                  <b-col lg="6">
                    <div class="d-flex p-2 rounded align-items-center gap-2 border">
                      <div class="avatar d-flex align-items-center justify-content-center rounded-circle">
                        <Icon icon="solar:wineglass-bold-duotone" class="text-primary fs-3"/>
                      </div>
                      <div>
                        <p class="text-muted fw-medium mb-0 fs-14"><span
                            class="fw-medium text-dark">8 Glass Water -</span>Per day</p>
                      </div>
                    </div>
                  </b-col>
                  <b-col lg="6">
                    <div class="d-flex p-2 rounded align-items-center gap-2 border">
                      <div class="avatar d-flex align-items-center justify-content-center rounded-circle">
                        <Icon icon="solar:cup-hot-bold-duotone" class="text-primary fs-3"/>
                      </div>
                      <div>
                        <p class="text-muted fw-medium mb-0 fs-14"><span
                            class="fw-medium text-dark">3 Black Tea -</span>Per day</p>
                      </div>
                    </div>
                  </b-col>
                </b-row>
                <div class="d-flex p-2 rounded align-items-center gap-2 border mt-2">
                  <div class="avatar d-flex align-items-center justify-content-center rounded-circle">
                    <Icon icon="solar:chef-hat-heart-bold-duotone" class="text-primary fs-3"/>
                  </div>
                  <div>
                    <p class="text-dark fw-medium mb-0 fs-14">Intermittent fasting, Intermittent fasting,</p>
                  </div>
                </div>
                <div class="d-flex p-2 rounded align-items-center gap-2 border mt-2">
                  <div class="avatar d-flex align-items-center justify-content-center rounded-circle">
                    <Icon icon="solar:chart-2-bold-duotone" class="text-primary fs-3"/>
                  </div>
                  <div>
                    <p class="text-dark fw-medium mb-0 fs-14">Table Sugar , Daily Avg 3/6</p>
                  </div>
                </div>
                <div class="d-flex p-2 rounded align-items-center gap-2 border mt-2">
                  <div class="avatar d-flex align-items-center justify-content-center rounded-circle">
                    <Icon icon="solar:virus-bold-duotone" class="text-primary fs-3"/>
                  </div>
                  <div>
                    <p class="text-dark fw-medium mb-0 fs-14">Lactose , Beans</p>
                  </div>
                </div>
                <div class="d-flex p-2 rounded align-items-center gap-2 border mt-2">
                  <div class="avatar d-flex align-items-center justify-content-center rounded-circle">
                    <Icon icon="solar:sleeping-circle-bold-duotone" class="text-primary fs-3"/>
                  </div>
                  <div>
                    <p class="text-dark fw-medium mb-0 fs-14">8 H (Continues) Sleeping</p>
                  </div>
                </div>
              </b-card-body>
            </b-card>
          </b-col>
        </b-row>

        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Treatment History</b-card-title>
          </b-card-header>

          <b-table-simple responsive size="sm" class="table-nowrap mb-0">
            <b-thead class="bg-light bg-opacity-25">
              <b-tr>
                <b-th class="ps-3">ID</b-th>
                <b-th>Type Treatment</b-th>
                <b-th>Date</b-th>
                <b-th>Result Treatment</b-th>
                <b-th>Payment Status</b-th>
                <b-th class="text-center" style="width: 120px;">Action</b-th>
              </b-tr>
            </b-thead>
            <b-tbody>
              <b-tr v-for="(treatment,idx) in treatmentHistory" :key="idx">
                <b-td class="ps-3">{{ treatment.id }}</b-td>
                <b-td>{{ treatment.type }}</b-td>
                <b-td>
                  {{ treatment.date }}
                </b-td>
                <b-td>
                  <b-badge variant="light" class="text-dark p-1 fs-11">
                    <i v-if="treatment.result === 'well-done'" class="ti ti-check text-success"></i>
                    <i v-else class="ti ti-x text-danger"></i>
                    {{ kebabToTitleCase(treatment.result) }}
                  </b-badge>
                </b-td>
                <b-td>
                  <b-badge
                      :variant="treatment.paymentStatus === 'paid' ? 'success' : treatment.paymentStatus === 'pending' ? 'warning' : 'danger'"
                      class="p-1 fs-11">{{ toSentenceCase(treatment.paymentStatus) }}
                  </b-badge>
                </b-td>
                <b-td class="pe-3">
                  <div class="hstack gap-1 justify-content-end">
                    <a href="#" class="btn btn-soft-primary btn-icon btn-sm rounded-circle"> <i
                        class="ti ti-eye"></i></a>
                    <a href="#" class="btn btn-soft-success btn-icon btn-sm rounded-circle"> <i
                        class="ti ti-edit fs-16"></i></a>
                    <a href="#" class="btn btn-soft-danger btn-icon btn-sm rounded-circle"> <i
                        class="ti ti-trash"></i></a>
                  </div>
                </b-td>
              </b-tr>
            </b-tbody>
          </b-table-simple>

        </b-card>
      </b-col>
    </b-row>

  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import {Icon} from "@iconify/vue";
import ApexChart from "@/components/ApexChart.vue";
import {
  checkUpFiles,
  statisticChart,
  treatmentHistory,
  waterChart
} from "@/views/apps/hospital/patients/details/components/data";
import avatar5 from "@/assets/images/users/avatar-5.jpg"
import {kebabToTitleCase, toSentenceCase} from "@/helpers/change-casing";


</script>