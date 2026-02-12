<template>
  <VerticalLayout>
    <PageTitle title="Sales Orders" subtitle="Sales Orders" />

    <b-row>
      <b-col>
        <b-card>
          <b-row>
            <div class="col-md-3 mb-2">
              <div class="input-group">
                <input
                  type="date"
                  id="startDate"
                  v-model="startDate"
                  class="form-control"
                />
                <button
                  v-if="startDate"
                  class="btn btn-outline-info"
                  type="button"
                  @click="startDate = ''"
                >
                  ✕
                </button>
              </div>
            </div>

            <div class="col-md-3 mb-2">
              <div class="input-group">
                <input
                  type="date"
                  id="endDate"
                  v-model="endDate"
                  class="form-control"
                />
                <button
                  v-if="endDate"
                  class="btn btn-outline-info"
                  type="button"
                  @click="endDate = ''"
                >
                  ✕
                </button>
              </div>
            </div>

            <b-col class="col-md-3">
              <b-button
                type="button"
                variant="primary"
                @click="openModel('create')"
                >Submit New Order <i class="ti ti-plus ms-1"></i
              ></b-button>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>
    <b-row>
      <b-col>
        <b-card no-body>
          <div class="card-body pt-0 m-3">
            <div class="chart-wrapper">
              <!-- Skeleton -->
              <Transition name="fade-slide-smooth">
                <ChartSkeleton v-show="loading" class="absolute-fill" />
              </Transition>

              <!-- Chart -->
              <Transition name="fade-slide-smooth">
                <div v-show="!loading" dir="ltr" class="absolute-fill">
                  <ApexChart
                    v-if="chartConfig"
                    id="distributed-column"
                    class="apex-charts"
                    :chart="chartConfig"
                  />
                </div>
              </Transition>
            </div>
          </div>
        </b-card>
      </b-col>
    </b-row>
    <b-row> </b-row>

    <div class="card">
      <b-row>
        <b-col>
          <b-card class="shadow-none">
            <b-card-body class="p-0">
              <div class="row m-2">
                <div
                  class="col d-flex align-items-center justify-content-start gap-4"
                >
                  <!-- Show dropdown -->
                  <div class="d-flex align-items-center gap-2">
                    <span>Display</span>
                    <select
                      v-model="newPageSize"
                      class="form-select form-select-sm w-auto"
                    >
                      <option
                        v-for="option in newOptions"
                        :key="option"
                        :value="option"
                      >
                        {{ option }}
                      </option>
                    </select>
                    <b-button
                      type="button"
                      variant="outline-dark"
                      class="col-md-2 btn-icon"
                      size="sm"
                      title="Export All to Excel"
                      @click="exportToExcelAll()"
                    >
                      <b-spinner
                        v-if="loadingExport"
                        small
                        class="m-1"
                      ></b-spinner>

                      <i v-else class="ti ti-file-type-xls fs-16"></i>
                    </b-button>
                    <b-button
                      type="button"
                      variant="outline-dark"
                      class="col-md-2 btn-icon"
                      size="sm"
                      title="Refresh Sales Orders"
                      @click="loadNewData()"
                      ><i class="ti ti-refresh fs-16"></i>
                    </b-button>
                  </div>
                </div>
              </div>

              <b-table-simple
                small
                hover
                responsive
                class="table-custom table-centered table-sm table-nowrap mb-0"
              >
                <b-thead>
                  <b-tr>
                    <b-th>Order Number</b-th>
                    <b-th>PO Number</b-th>
                    <b-th>Order Date Submitted</b-th>
                    <b-th>Order Description</b-th>
                    <b-th>Order Status</b-th>
                    <b-th>Production Status</b-th>
                    <b-th>Order Ship Address</b-th>
                    <b-th>Order Ship City</b-th>
                    <b-th>Order Ship State</b-th>
                    <b-th>Order Ship Country</b-th>
                    <b-th>Action</b-th>
                  </b-tr>
                </b-thead>

                <b-tbody>
                  <!-- Loading Row -->
                  <b-tr
                    v-if="loadingData"
                    v-for="n in newPageSize"
                    :key="'skeleton-' + n"
                  >
                    <b-td v-for="i in 11" :key="i">
                      <div class="skeleton"></div>
                    </b-td>
                  </b-tr>
                  <b-tr v-if="NewOrders.length === 0 && !loadingData">
                    <b-th :colspan="10" class="text-center">
                      <div>
                        <strong> No data available in this table ...</strong>
                      </div>
                    </b-th>
                  </b-tr>

                  <!-- Error Row -->
                  <b-tr v-else-if="newErrorMessage" class="fade-slide">
                    <b-td :colspan="9" class="text-center text-danger">
                      {{ newErrorMessage }}
                    </b-td>
                  </b-tr>

                  <!-- Data Rows -->
                  <b-tr
                    v-else
                    v-for="(order, idx) in NewOrders"
                    :key="idx"
                    class="fade-slide"
                    :style="{ transitionDelay: `${idx * 0.05}s` }"
                  >
                    <b-td>{{ order.ordOrderNo }}</b-td>
                    <b-td>{{ order.ordPONumber }}</b-td>
                    <b-td>{{
                      new Date(order.ordOrderDate).toLocaleDateString("en-US")
                    }}</b-td>

                    <b-td style="max-width: 200px">
                      <div class="text-truncate" style="width: 100%">
                        {{ order.ordDescription }}
                      </div>
                    </b-td>
                    <b-td>
                      <b-badge
                        v-if="order.sttValue === 1100"
                        :variant="null"
                        class="badge-outline-primary"
                        >Saved</b-badge
                      >
                      <b-badge v-if="order.sttValue === 1888" variant="info"
                        >Import in progress</b-badge
                      >
                      <b-badge
                        v-if="order.sttValue === 1999"
                        :variant="null"
                        class="badge-outline-warning"
                        >Import failed</b-badge
                      >
                      <b-badge
                        v-if="order.sttValue === 2000"
                        :variant="null"
                        class="badge-outline-success"
                        >Imported</b-badge
                      >
                    </b-td>
                    <b-td>
                      <b-row>
                        <b-col v-if="order.insgsttValue">
                          <div class="d-flex align-items-center">
                            <b-badge
                              :variant="null"
                              :class="colorClass(order.insgsttValue)"
                            >
                              <i :class="getIcon(order.insgsttValue)"></i>
                              {{ groupMap[order.insgsttValue] }}
                            </b-badge>

                            <a
                              href="javascript:void(0);"
                              @click="viewProductionStatus(order.ordID)"
                              class="link-reset ms-auto"
                              title="View Production Status"
                            >
                              <i class="ti ti-history-toggle text-dark"></i>
                            </a>
                          </div>
                          <!-- <b-row>
                                <b-col lg="8">

                                  <b-progress class="mb-2" variant="primary" striped animated :value="getProgress(order.insgsttValue)" />
                                </b-col>
                                <b-col lg="2" class="text-end" >
                                  <span class="text-sm">{{ getProgress(order.insgsttValue) }}%</span>
                                </b-col>
                              </b-row> -->
                        </b-col>
                      </b-row>
                    </b-td>
                    <b-td style="max-width: 150px">
                      <div class="text-truncate" style="width: 100%">
                        {{ order.shipAddress1 }}
                      </div>
                    </b-td>
                    <b-td>{{ order.shipCity }}</b-td>
                    <b-td>{{ order.shipState }}</b-td>
                    <b-td>{{ order.shipCountry }}</b-td>

                    <b-td class="text-muted" style="width: 30px">
                      <a
                        href="javascript:void(0);"
                        @click="salesOrderDetails(order.ordID)"
                        class="link-reset fs-20 p-1"
                        title="View Order Details"
                      >
                        <!--  Display Loader Only If Section Is Active -->
                        <b-spinner
                          v-if="loadingRowIdDetails === order.ordID"
                          small
                          class="m-1"
                        ></b-spinner>

                        <!-- If Not Display Edit Icon -->
                        <i v-else class="ti ti-eye"></i>
                      </a>
                      <a
                        v-if="
                          order.sttValue !== 2000 &&
                          order.sttValue !== 1999 &&
                          order.sttValue !== 1888
                        "
                        href="javascript:void(0);"
                        @click="edit(order.ordID)"
                        class="link-reset fs-20 p-1"
                        title="Edit Order"
                      >
                        <!--  Display Loader Only If Section Is Active -->
                        <b-spinner
                          v-if="loadingRowId === order.ordID"
                          small
                          class="m-1"
                        ></b-spinner>

                        <!-- If Not Display Edit Icon -->
                        <i v-else class="ti ti-pencil"></i>
                      </a>
                      <a
                        v-else
                        href="javascript:void(0);"
                        class="link-reset fs-20 p-1 disabled-edit-icon"
                        title="Edit Order"
                        style="pointer-events: none; cursor: not-allowed"
                      >
                        <i class="ti ti-pencil-off"></i>
                      </a>
                    </b-td>
                  </b-tr>
                </b-tbody>
              </b-table-simple>
            </b-card-body>
            <b-card-footer>
              <Pagination
                v-model="newPageNumber"
                :total-items="newUnfilteredTotalCount"
                :page-size="newPageSize"
              />
            </b-card-footer>
          </b-card>
        </b-col>
      </b-row>
    </div>
  </VerticalLayout>
  <b-modal
    v-model="largeModal"
    :title="mode === 'create' ? 'New Sales Order' : 'Update Sales Order'"
    title-tag="h4"
    size="xl"
    ok-title="Submit Order"
    hide-footer
    @hide="cancelOrder"
  >
    <b-form @submit.prevent="submitted">
      <b-tabs nav-class="mb-4" id="order-tabs">
        <b-tab title="Order" id="order">
          <b-row>
            <b-col lg="4">
              <b-col class="mb-3">
                <b-form-group
                  label="Order number:"
                  label-for="ordOrderNo"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordOrderNo"
                    v-model="v.ordOrderNo.$model"
                    :class="{ 'is-invalid': v.ordOrderNo.$error }"
                    type="text"
                    readonly
                    disabled
                  />

                  <div v-if="v.ordOrderNo.$error" class="text-danger">
                    <span v-for="(err, idx) in v.ordOrderNo.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3">
                <b-form-group
                  label="PO Number:"
                  label-for="ordPONumber"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordPONumber"
                    v-model="v.ordPONumber.$model"
                    :class="{ 'is-invalid': v.ordPONumber.$error }"
                    type="text"
                  />
                  <div v-if="v.ordPONumber.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordPONumber.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                  <small class="text-danger"
                    >* Add PO Or Will Auto Generate</small
                  >
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Order Date:"
                  label-for="ordOrderDate"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordOrderDate"
                    v-model="v.ordOrderDate.$model"
                    :class="{ 'is-invalid': v.ordOrderDate.$error }"
                    type="date"
                  />
                  <div v-if="v.ordOrderDate.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordOrderDate.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Customer Order Date:"
                  label-for="ordCustOrderDate"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordCustOrderDate"
                    v-model="v.ordCustOrderDate.$model"
                    :class="{ 'is-invalid': v.ordCustOrderDate.$error }"
                    type="date"
                  />
                  <div v-if="v.ordCustOrderDate.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordCustOrderDate.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Request Date:"
                  label-for="ordCustRequestDate"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordCustRequestDate"
                    v-model="v.ordCustRequestDate.$model"
                    :class="{ 'is-invalid': v.ordCustRequestDate.$error }"
                    type="date"
                  />
                  <div v-if="v.ordCustRequestDate.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordCustRequestDate.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Sched Ship Date:"
                  label-for="ordSchedShipDate"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordSchedShipDate"
                    v-model="v.ordSchedShipDate.$model"
                    :class="{ 'is-invalid': v.ordSchedShipDate.$error }"
                    type="date"
                  />
                  <div v-if="v.ordSchedShipDate.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordSchedShipDate.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Created On:"
                  label-for="ordCreatedDateTime"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordCreatedDateTime"
                    v-model="v.ordCreatedDateTime.$model"
                    :class="{ 'is-invalid': v.ordCreatedDateTime.$error }"
                    type="date"
                    readonly
                    disabled
                  />
                  <div v-if="v.ordCreatedDateTime.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordCreatedDateTime.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Created By:"
                  label-for="ordCreatedBy"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordCreatedBy"
                    v-model="v.ordCreatedBy.$model"
                    :class="{ 'is-invalid': v.ordCreatedBy.$error }"
                    type="text"
                    readonly
                    disabled
                  />
                  <div v-if="v.ordCreatedBy.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordCreatedBy.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
            </b-col>
            <b-col lg="4">
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Order Type:"
                  label-for="otpId"
                  label-cols-md="4"
                >
                  <b-form-select
                    id="otpId"
                    v-model="v.otpId.$model"
                    :class="{ 'is-invalid': v.otpId.$error }"
                  >
                    <option value="0">Select...</option>
                    <option
                      v-for="item in createFormData?.orderType"
                      :key="item.value"
                      :value="item.value"
                    >
                      [{{ item.label }}] {{ item.description }}
                    </option>
                  </b-form-select>
                  <div v-if="v.otpId.$error" class="text-danger">
                    <span v-for="(err, idx) in v.otpId.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Plant:"
                  label-for="pltId"
                  label-cols-md="4"
                >
                  <b-form-select
                    id="pltId"
                    v-model="v.pltId.$model"
                    :class="{ 'is-invalid': v.pltId.$error }"
                  >
                    <option
                      v-for="item in createFormData?.plant"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.description }}
                    </option>
                  </b-form-select>
                  <div v-if="v.pltId.$error" class="text-danger">
                    <span v-for="(err, idx) in v.pltId.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3">
                <b-form-group
                  label="Customer:"
                  label-for="venId"
                  label-cols-md="4"
                >
                  <b-form-input
                    hidden
                    id="venId"
                    v-model="v.venId.$model"
                    :class="{ 'is-invalid': v.venId.$error }"
                    type="text"
                    readonly
                    disabled
                  />
                  <b-form-input
                    id="venCompanyName"
                    v-model="v.venCompanyName.$model"
                    :class="{ 'is-invalid': v.venCompanyName.$error }"
                    type="text"
                    readonly
                    disabled
                  />
                  <div v-if="v.venId.$error" class="text-danger">
                    <span v-for="(err, idx) in v.venId.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                  <div v-if="v.venCompanyName.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.venCompanyName.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3">
                <b-form-group
                  label="Address:"
                  label-for="ordDescription"
                  label-cols-md="4"
                >
                  <b-form-textarea
                    rows="5"
                    v-model="v.ordDescription.$model"
                    :class="{ 'is-invalid': v.ordDescription.$error }"
                    type="text"
                    id="ordDescription"
                  />
                  <div v-if="v.ordDescription.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordDescription.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Info 1:"
                  label-for="ordInfoField1"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordInfoField1"
                    v-model="v.ordInfoField1.$model"
                    :class="{ 'is-invalid': v.ordInfoField1.$error }"
                    type="text"
                  />
                  <div v-if="v.ordInfoField1.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordInfoField1.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Info 2:"
                  label-for="ordInfoField2"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordInfoField2"
                    v-model="v.ordInfoField2.$model"
                    :class="{ 'is-invalid': v.ordInfoField2.$error }"
                    type="text"
                  />
                  <div v-if="v.ordInfoField2.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordInfoField2.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Info 3:"
                  label-for="ordInfoField3"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordInfoField3"
                    v-model="v.ordInfoField3.$model"
                    :class="{ 'is-invalid': v.ordInfoField3.$error }"
                    type="text"
                  />
                  <div v-if="v.ordInfoField3.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordInfoField3.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Ext. Order No:"
                  label-for="ordOrderNoForeign"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordOrderNoForeign"
                    v-model="v.ordOrderNoForeign.$model"
                    :class="{ 'is-invalid': v.ordOrderNoForeign.$error }"
                    type="text"
                  />
                  <div v-if="v.ordOrderNoForeign.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordOrderNoForeign.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
            </b-col>
            <b-col lg="4">
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Tax Code:"
                  label-for="txcDescription"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="taxId"
                    v-model="v.taxId.$model"
                    :class="{ 'is-invalid': v.taxId.$error }"
                    type="text"
                    hidden
                    disabled
                  />
                  <b-form-input
                    id="txcDescription"
                    v-model="v.txcDescription.$model"
                    :class="{ 'is-invalid': v.txcDescription.$error }"
                    type="text"
                    readonly
                    disabled
                  />
                  <div v-if="v.txcDescription.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.txcDescription.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Payment Terms:"
                  label-for="payId"
                  label-cols-md="4"
                >
                  <b-form-select
                    id="payId"
                    v-model="v.payId.$model"
                    :class="{ 'is-invalid': v.payId.$error }"
                  >
                    <option value="">Select...</option>
                    <option
                      v-for="item in createFormData?.paymentTerms"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.description }}
                    </option>
                  </b-form-select>
                  <div v-if="v.payId.$error" class="text-danger">
                    <span v-for="(err, idx) in v.payId.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3">
                <b-form-group
                  label="Rush Order:"
                  label-for="ordRush"
                  label-cols-md="4"
                >
                  <b-form-checkbox
                    id="ordRush"
                    v-model="v.ordRush.$model"
                    :class="{ 'is-invalid': v.ordRush.$error }"
                  >
                  </b-form-checkbox>

                  <div v-if="v.ordRush.$error" class="text-danger">
                    <span v-for="(err, idx) in v.ordRush.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3">
                <b-form-group
                  label="Priority Order:"
                  label-for="ordPriority"
                  label-cols-md="4"
                >
                  <b-form-checkbox
                    id="ordPriority"
                    v-model="v.ordPriority.$model"
                    :class="{ 'is-invalid': v.ordPriority.$error }"
                  >
                  </b-form-checkbox>

                  <div v-if="v.ordPriority.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordPriority.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" v-if="v.ordPriority.$model">
                <b-form-group
                  label="Priority Description:"
                  label-for="ordPriorityDescription"
                  label-cols-md="4"
                >
                  <b-form-textarea
                    rows="5"
                    v-model="v.ordPriorityDescription.$model"
                    :class="{ 'is-invalid': v.ordPriorityDescription.$error }"
                    type="text"
                    id="ordPriorityDescription"
                  />
                  <div
                    v-if="v.ordPriorityDescription.$error"
                    class="text-danger"
                  >
                    <span
                      v-for="(err, idx) in v.ordPriorityDescription.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Currency:"
                  label-for="curId"
                  label-cols-md="4"
                >
                  <b-form-select
                    id="curId"
                    v-model="v.curId.$model"
                    :class="{ 'is-invalid': v.curId.$error }"
                  >
                    <option value="">Select...</option>
                    <option
                      v-for="item in createFormData?.currency"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.label }}
                    </option>
                  </b-form-select>
                  <div v-if="v.curId.$error" class="text-danger">
                    <span v-for="(err, idx) in v.curId.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Price Date:"
                  label-for="ordPriceDate"
                  label-cols-md="4"
                >
                  <b-form-input
                    id="ordPriceDate"
                    v-model="v.ordPriceDate.$model"
                    :class="{ 'is-invalid': v.ordPriceDate.$error }"
                    type="date"
                  />
                  <div v-if="v.ordPriceDate.$error" class="text-danger">
                    <span
                      v-for="(err, idx) in v.ordPriceDate.$errors"
                      :key="idx"
                    >
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>

              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Market:"
                  label-for="maId"
                  label-cols-md="4"
                >
                  <b-form-select
                    id="maId"
                    v-model="v.maId.$model"
                    :class="{ 'is-invalid': v.maId.$error }"
                  >
                    <option value="">Select...</option>
                    <option
                      v-for="item in createFormData?.market"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.label }}
                    </option>
                  </b-form-select>
                  <div v-if="v.maId.$error" class="text-danger">
                    <span v-for="(err, idx) in v.maId.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col class="mb-3" hidden>
                <b-form-group
                  label="Business Type:"
                  label-for="btId"
                  label-cols-md="4"
                >
                  <b-form-select
                    id="btId"
                    v-model="v.btId.$model"
                    :class="{ 'is-invalid': v.btId.$error }"
                  >
                    <option value="0">Select...</option>
                    <option
                      v-for="item in createFormData?.businessType"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.description }}
                    </option>
                  </b-form-select>
                  <div v-if="v.btId.$error" class="text-danger">
                    <span v-for="(err, idx) in v.btId.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col hidden>
                <b-form-group
                  label="Status:"
                  label-for="sttValue"
                  label-cols-md="4"
                >
                  <b-row>
                    <b-col class="col-md-4">
                      <b-form-input
                        id="sttValue"
                        v-model="v.sttValue.$model"
                        :class="{ 'is-invalid': v.sttValue.$error }"
                        type="text"
                        readonly
                        disabled
                      />
                    </b-col>
                    <b-col class="col-md-8">
                      <h1
                        style="font-size: 13px"
                        :class="{
                          'badge bg-info py-2 col-md-12':
                            v.sttValue.$model == 1100,
                          'badge bg-success py-2 col-md-12':
                            v.sttValue.$model == 2000,
                        }"
                      >
                        <span
                          v-if="
                            v.sttValue.$model == 1100 && v.ordId.$model != 0
                          "
                          >Saved</span
                        >
                        <span
                          v-if="
                            v.sttValue.$model == 1100 && v.ordId.$model == 0
                          "
                          >Quote</span
                        >
                        <span v-if="v.sttValue.$model == 2000">Imported</span>
                      </h1>
                    </b-col>
                  </b-row>
                </b-form-group>
              </b-col>
            </b-col>
          </b-row>
          <hr />
          <b-row hidden>
            <b-col md="12">
              <b-card no-body class="shadow-none">
                <h5 class="card-header bg-light">Shipping</h5>
                <b-card-body>
                  <b-row>
                    <b-col class="mb-3 col-md-4">
                      <b-form-group
                        label="Shipment Mode:"
                        label-for="shmIDDefault"
                        label-cols-md="4"
                      >
                        <b-form-select
                          id="shmIDDefault"
                          v-model="v.shmIDDefault.$model"
                          :class="{ 'is-invalid': v.shmIDDefault.$error }"
                        >
                          <option value="">Select...</option>
                          <option
                            v-for="item in createFormData?.shipmentMode"
                            :key="item.value"
                            :value="item.value"
                          >
                            [{{ item.label }}] {{ item.description }}
                          </option>
                        </b-form-select>
                        <div v-if="v.shmIDDefault.$error" class="text-danger">
                          <span
                            v-for="(err, idx) in v.shmIDDefault.$errors"
                            :key="idx"
                          >
                            {{ err.$message }}
                          </span>
                        </div>
                      </b-form-group>
                    </b-col>
                    <b-col class="mb-3 col-md-4" hidden>
                      <b-form-group
                        label="Freight Code:"
                        label-for="frtCode"
                        label-cols-md="4"
                      >
                        <b-form-select
                          id="frtCode"
                          v-model="v.frtCode.$model"
                          :class="{ 'is-invalid': v.frtCode.$error }"
                        >
                          <option value="">Select...</option>
                        </b-form-select>
                        <div v-if="v.frtCode.$error" class="text-danger">
                          <span
                            v-for="(err, idx) in v.frtCode.$errors"
                            :key="idx"
                          >
                            {{ err.$message }}
                          </span>
                        </div>
                      </b-form-group>
                    </b-col>
                    <b-col class="mb-3 col-md-4">
                      <b-form-group
                        label="Carrier:"
                        label-for="venIdCarrier"
                        label-cols-md="4"
                      >
                        <b-form-select
                          id="venIdCarrier"
                          v-model="v.venIdCarrier.$model"
                          :class="{ 'is-invalid': v.venIdCarrier.$error }"
                        >
                          <option value="0">Select...</option>
                          <option
                            v-for="item in createFormData?.carrier"
                            :key="item.value"
                            :value="item.value"
                          >
                            [{{ item.label }}] {{ item.description }}
                          </option>
                        </b-form-select>
                        <div v-if="v.venIdCarrier.$error" class="text-danger">
                          <span
                            v-for="(err, idx) in v.venIdCarrier.$errors"
                            :key="idx"
                          >
                            {{ err.$message }}
                          </span>
                        </div>
                      </b-form-group>
                    </b-col>
                    <b-col class="mb-3 col-md-4">
                      <b-form-group
                        label="Shipping Zone:"
                        label-for="shpzCode"
                        label-cols-md="4"
                      >
                        <b-form-select
                          id="shpzCode"
                          v-model="v.shpzId.$model"
                          :class="{ 'is-invalid': v.shpzId.$error }"
                        >
                          <option value="0">Select...</option>
                          <option
                            v-for="item in createFormData?.shippingZone"
                            :key="item.value"
                            :value="item.value"
                          >
                            [{{ item.label }}] {{ item.description }}
                          </option>
                        </b-form-select>
                        <div v-if="v.shpzId.$error" class="text-danger">
                          <span
                            v-for="(err, idx) in v.shpzId.$errors"
                            :key="idx"
                          >
                            {{ err.$message }}
                          </span>
                        </div>
                      </b-form-group>
                    </b-col>
                    <b-col class="mb-3 col-md-4" hidden>
                      <b-form-group
                        label="Net/Gross Weight:"
                        label-for="ordmNetWeight"
                        label-cols="4"
                      >
                        <b-form-input
                          id="ordmNetWeight"
                          v-model="v.ordmNetWeight.$model"
                          :class="{ 'is-invalid': v.ordmNetWeight.$error }"
                          type="text"
                          readonly
                        />
                        <div v-if="v.ordmNetWeight.$error" class="text-danger">
                          <span
                            v-for="(err, idx) in v.ordmNetWeight.$errors"
                            :key="idx"
                          >
                            {{ err.$message }}
                          </span>
                        </div>
                      </b-form-group>
                    </b-col>
                    <b-col class="mb-3 col-md-4" hidden>
                      <b-form-group
                        label="Volume:"
                        label-for="ordmNetVolume"
                        label-cols="4"
                      >
                        <b-form-input
                          id="ordmNetVolume"
                          v-model="v.ordmNetVolume.$model"
                          :class="{ 'is-invalid': v.ordmNetVolume.$error }"
                          type="text"
                          readonly
                        />
                        <div v-if="v.ordmNetVolume.$error" class="text-danger">
                          <span
                            v-for="(err, idx) in v.ordmNetVolume.$errors"
                            :key="idx"
                          >
                            {{ err.$message }}
                          </span>
                        </div>
                      </b-form-group>
                    </b-col>
                    <b-col class="mb-3 col-md-4">
                      <b-form-group
                        label="Instructions:"
                        label-for="ordShipInstructions"
                        label-cols="4"
                      >
                        <b-form-textarea
                          rows="2"
                          type="text"
                          id="ordShipInstructions"
                          v-model="v.ordShipInstructions.$model"
                          :class="{
                            'is-invalid': v.ordShipInstructions.$error,
                          }"
                        />
                        <div
                          v-if="v.ordShipInstructions.$error"
                          class="text-danger"
                        >
                          <span
                            v-for="(err, idx) in v.ordShipInstructions.$errors"
                            :key="idx"
                          >
                            {{ err.$message }}
                          </span>
                        </div>
                      </b-form-group>
                    </b-col>
                  </b-row>
                </b-card-body>
              </b-card>
            </b-col>
          </b-row>
        </b-tab>
        <b-tab title="Address" id="address">
          <b-row>
            <b-col lg="5" class="mb-3">
              <b-form-group
                label="Ship-to Address:"
                label-for="ShipToAddress"
                label-cols-md="4"
              >
                <b-form-input
                  id="addLocationName"
                  type="text"
                  class="mb-1"
                  v-model="v.addLocationName.$model"
                  :class="{
                    'is-invalid': v.addLocationName.$error,
                  }"
                  readonly
                  disabled
                />
                <div v-if="v.addLocationName.$error" class="text-danger">
                  <span
                    v-for="(err, idx) in v.addLocationName.$errors"
                    :key="idx"
                  >
                    {{ err.$message }}
                  </span>
                </div>
                <b-form-input
                  id="addLocationNameExt"
                  type="text"
                  class="mb-1"
                  v-model="v.addLocationNameExt.$model"
                  :class="{
                    'is-invalid': v.addLocationNameExt.$error,
                  }"
                  readonly
                  disabled
                />
                <div v-if="v.addLocationNameExt.$error" class="text-danger">
                  <span
                    v-for="(err, idx) in v.addLocationNameExt.$errors"
                    :key="idx"
                  >
                    {{ err.$message }}
                  </span>
                </div>
                <b-form-textarea
                  rows="4"
                  type="text"
                  id="ShipToAddress"
                  v-model="v.shipToAddress.$model"
                  :class="{
                    'is-invalid': v.shipToAddress.$error,
                  }"
                  readonly
                  disabled
                />
                <div v-if="v.shipToAddress.$error" class="text-danger">
                  <span
                    v-for="(err, idx) in v.shipToAddress.$errors"
                    :key="idx"
                  >
                    {{ err.$message }}
                  </span>
                </div>
              </b-form-group>
            </b-col>
            <b-col lg="5" class="mb-3">
              <b-form-group
                label="Bill-to Address:"
                label-for="BillToAddress"
                label-cols-md="4"
              >
                <b-form-input
                  id="addLocationName1"
                  type="text"
                  class="mb-1"
                  v-model="v.addLocationName1.$model"
                  :class="{
                    'is-invalid': v.addLocationName1.$error,
                  }"
                  readonly
                  disabled
                />
                <div v-if="v.addLocationName1.$error" class="text-danger">
                  <span
                    v-for="(err, idx) in v.addLocationName1.$errors"
                    :key="idx"
                  >
                    {{ err.$message }}
                  </span>
                </div>
                <b-form-input
                  id="addLocationNameExt1"
                  type="text"
                  class="mb-1"
                  v-model="v.addLocationNameExt1.$model"
                  :class="{
                    'is-invalid': v.addLocationNameExt1.$error,
                  }"
                  readonly
                  disabled
                />
                <div v-if="v.addLocationNameExt1.$error" class="text-danger">
                  <span
                    v-for="(err, idx) in v.addLocationNameExt1.$errors"
                    :key="idx"
                  >
                    {{ err.$message }}
                  </span>
                </div>
                <b-form-textarea
                  rows="4"
                  type="text"
                  id="BillToAddress"
                  v-model="v.billToAddress.$model"
                  :class="{
                    'is-invalid': v.billToAddress.$error,
                  }"
                  readonly
                  disabled
                />
                <div v-if="v.billToAddress.$error" class="text-danger">
                  <span
                    v-for="(err, idx) in v.billToAddress.$errors"
                    :key="idx"
                  >
                    {{ err.$message }}
                  </span>
                </div>
              </b-form-group>
            </b-col>
          </b-row>
        </b-tab>
        <b-tab title="TSV File Import" id="TSVImport">
          <p class="mb-0">
            <b-col class="mb-12 col-md-12">
              <b-col class="mb-3 col-md-4">
                <b-form-group label="Catalog:" label-for="clID">
                  <b-form-select
                    id="clID"
                    v-model="v.clID.$model"
                    :class="{ 'is-invalid': v.clID.$error }"
                  >
                    <option value="0">Select...</option>
                    <option
                      v-for="item in createFormData?.catalogs"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.description }}
                    </option>
                  </b-form-select>
                  <div v-if="v.clID.$error" class="text-danger">
                    <span v-for="(err, idx) in v.clID.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>

              <TsvReader
                :reset-flag="resetTsv"
                @data-loaded="processData"
                @data-cleared="handleDataCleared"
              />
              <div class="container mt-4" v-if="processedItems.length > 0">
                <h3>Items processed ({{ processedItems.length }} items)</h3>

                <b-row scrollable style="max-height: 400px; overflow-y: auto">
                  <div class="table-responsive">
                    <table class="table table-striped table-hover">
                      <thead class="table-dark">
                        <tr>
                          <th>#</th>
                          <th>Qty</th>
                          <th>User Code</th>
                          <th>Width</th>
                          <th>Height</th>
                          <th>Depth</th>
                          <th>LeftRight</th>
                          <th>Price</th>
                          <th>Hng</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(item, index) in processedItems"
                          :key="index"
                        >
                          <td>{{ item.id }}</td>
                          <td>{{ item.qty }}</td>
                          <td>
                            <strong>{{ item.userCode }}</strong>
                          </td>
                          <td>{{ item.width }}</td>
                          <td>{{ item.height }}</td>
                          <td>{{ item.depth }}</td>
                          <td>{{ item.leftRight }}</td>
                          <td>{{ item.price }}</td>
                          <td>{{ item.hng }}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </b-row>
                <b-row class="mt-3" v-if="tsvFileNotCompatible">
                  <b-alert
                    variant="dark"
                    class="d-flex align-items-center mb-0"
                    :model-value="true"
                  >
                    <i class="ti ti-info-circle mx-2"></i>
                    <div class="lh-1">
                      <strong>TSV is not supported - </strong> Please check the
                      file format and try again.
                    </div>
                  </b-alert>
                </b-row>
                <b-row class="mt-3">
                  <b-col lg="4">
                    <ChoicesSelect
                      id="choices-single-no-sorting"
                      label="Header:"
                      v-model="tsvArea"
                      :options="areas"
                      :disabled="tsvFileNotCompatible"
                      class="form-control"
                    />
                  </b-col>
                  <b-col lg="5">
                    <b-form-group
                      label="Header Description: "
                      label-for="areaDesc"
                    >
                      <b-form-input
                        id="areaDesc"
                        type="text"
                        class="mb-1"
                        v-model="areaDesc"
                        autocomplete="off"
                        :disabled="tsvFileNotCompatible"
                      />
                    </b-form-group>
                  </b-col>
                </b-row>

                <b-row>
                  <div
                    :class="{
                      'alert alert-success mt-3':
                        importingDetails.status === 'success',
                      'alert alert-danger mt-3':
                        importingDetails.status === 'error',
                    }"
                    role="alert"
                    v-if="importingDetails.message && !importing"
                  >
                    {{ importingDetails.message }}
                    Import details:
                    <ul>
                      <li
                        v-for="(detail, i) in importingDetails.details"
                        :key="i"
                      >
                        {{ detail }}
                      </li>
                    </ul>
                  </div>
                  <br />
                  <!-- <button
                    hidden
                    type="button"
                    @click="downloadJSON"
                    class="btn btn-primary mt-3"
                  >
                    Download as JSON
                  </button> -->

                  <button
                    type="button"
                    @click="importLines"
                    class="btn btn-dark mt-3"
                    :disabled="importingLines || tsvFileNotCompatible"
                  >
                    <b-spinner small class="me-1" v-if="importing" />
                    <i
                      class="ti ti-file-import mx-2 fs-3"
                      v-if="!importing"
                    ></i>
                    Import to Lines
                  </button>
                </b-row>
              </div>
            </b-col>
          </p>
        </b-tab>
        <!-- <b-tab title="Lines" id="lines" :disabled="v.ordId.$model === 0"> -->
        <b-tab title="Lines" id="lines">
          <p class="mb-0">
            <b-row>
              <b-col lg="3">
                <b-form-group label="Line Type:" label-for="ltpID">
                  <b-form-select
                    id="ltpID"
                    v-model="v.ltpID.$model"
                    :class="{ 'is-invalid': v.ltpID.$error }"
                  >
                    <option value="0">Select...</option>
                    <option
                      v-for="item in createFormData?.lineType"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.label }} - {{ item.description }}
                    </option>
                  </b-form-select>
                  <div v-if="v.ltpID.$error" class="text-danger">
                    <span v-for="(err, idx) in v.ltpID.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col
                v-if="v.ltpID.$model == 3 || v.ltpID.$model == 13"
                lg="2"
                class="mb-3"
              >
                <b-form-group label="Catalog:" label-for="clID">
                  <b-form-select
                    id="clID"
                    v-model="v.clID.$model"
                    :class="{ 'is-invalid': v.clID.$error }"
                  >
                    <option value="0">Select...</option>
                    <option
                      v-for="item in createFormData?.catalogs"
                      :key="item.value"
                      :value="item.value"
                    >
                      {{ item.description }}
                    </option>
                  </b-form-select>
                  <div v-if="v.clID.$error" class="text-danger">
                    <span v-for="(err, idx) in v.clID.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>

              <b-col v-if="v.ltpID.$model == 4" lg="4" class="mb-3">
                <b-form-group label="Description:" label-for="topDescription">
                  <b-form-input
                    id="topDescription"
                    type="text"
                    class="mb-1"
                    v-model="topDescription"
                    autocomplete="off"
                  />
                </b-form-group>
              </b-col>
              <b-col
                v-if="v.ltpID.$model == 3 || v.ltpID.$model == 13"
                lg="4"
                class="mb-3"
              >
                <b-form-group label="Product :" label-for="clID">
                  <SearchBar
                    :clID="v.clID.$model"
                    :ltpID="v.ltpID.$model"
                    @productSelected="productSelected"
                    @clearProductSelected="clearProductSelected"
                    :disabled="v.clID.$model === 0"
                  />

                  <div v-if="v.pdID.$error" class="text-danger">
                    <span v-for="(err, idx) in v.pdID.$errors" :key="idx">
                      {{ err.$message }}
                    </span>
                  </div>
                </b-form-group>
              </b-col>
              <b-col v-if="v.pdID.$model" lg="1" class="mb-3">
                <b-form-group label="Qty:" label-for="qty">
                  <b-form-input
                    id="qty"
                    type="number"
                    class="mb-1"
                    v-model="qty"
                  />
                </b-form-group>
              </b-col>

              <b-col v-if="v.ltpID.$model != 0" lg="2" class="mb-3">
                <b-form-group label="&nbsp;" label-for="btnAdd">
                  <b-button
                    variant="outline-info"
                    @click="addProductLine"
                    :disabled="v.ltpID.$model === 0 || addproductLoading"
                    ><b-spinner small v-if="addproductLoading" />
                    <span v-else>Add</span></b-button
                  >
                </b-form-group>
              </b-col>
            </b-row>
            <b-row scrollable style="max-height: 500px; overflow-y: auto">
              <b-col class="col-md-8">
                <ProductTable
                  :items="lineItems"
                  :columns="tableColumns"
                  v-model:selectedTopRowId="selectedTopRowId"
                  v-model:selectedProductId="selectedProductId"
                  @delete-item="handleDeleteItem"
                  @move-item="handleMoveItem"
                  @clear-table="clearTable"
                  @open-global-options="openGlobalOptions"
                />
              </b-col>
              <b-col class="col-md-4 sticky-col">
                <div v-if="selectedProduct && selectedProduct.options">
                  <h5>Options: {{ selectedProduct.productDescription }}</h5>
                  <OptionsTable
                    :options="selectedProduct.options"
                    :product-id="selectedProduct.id"
                    :is-option-available="isOptionAvailable"
                    @update-option="handleUpdateOption"
                  />
                </div>
              </b-col>
            </b-row>
          </p>

          <b-row v-if="subTotal != 0">
            <b-col lg="8" v-if="selectedProduct?.pricing?.productPrice != null">
              <b-card
                no-body
                class="border-dark border border-dashed shadow-none"
              >
                <b-card-body>
                  <p>
                    Base price: ${{
                      selectedProduct?.pricing?.productPrice.toFixed(2) ?? 0
                    }}
                  </p>
                  <p class="text-success">
                    Discount ({{ selectedProduct?.pricing?.percentage }}%): ${{
                      selectedProduct?.pricing?.discount.toFixed(2)
                    }}
                  </p>
                  <h4>
                    <b-badge variant="dark" text-variant="light" pil
                      >Net price: ${{
                        selectedProduct?.pricing?.netPrice.toFixed(2)
                      }}</b-badge
                    >
                  </h4>
                </b-card-body>
              </b-card>
            </b-col>
            <b-col
              v-if="subTotal"
              :lg="selectedProduct?.pricing?.productPrice != null ? 4 : 8"
            >
              <b-card
                no-body
                class="border-dark border border-dashed shadow-none"
              >
                <b-card-body class="text-end">
                  <p>Sub-Total: ${{ subTotal.toFixed(2) }}</p>
                  <p class="text-success">
                    Total Discount : ${{ totalDiscount.toFixed(2) }}
                  </p>
                  <h4>
                    <b-badge variant="dark" text-variant="light" pil
                      >Order Total: ${{ total.toFixed(2) }}</b-badge
                    >
                  </h4>
                </b-card-body>
              </b-card>
            </b-col>
          </b-row>
        </b-tab>
      </b-tabs>
      <br />
      <br />
      <div class="mb-3 d-flex justify-content-end">
        <b-button
          variant="light"
          type="button"
          class="me-2"
          @click="cancelOrder"
          >Cancel
          <i class="ti ti-arrow-narrow-left ms-1"></i>
        </b-button>
        <b-button
          class="me-2"
          variant="primary"
          type="submit"
          :disabled="form.sttValue === 2000"
          ><b-spinner small class="me-1" v-if="postData" />Save

          <i class="ti ti-device-floppy ms-1"></i>
        </b-button>

        <!-- <b-button
          variant="success"
          type="button"
          :disabled="!lineItems.length && v.ordId.$model === 0" 
          @click="saveLinesOrder"
          ><b-spinner small class="me-1" v-if="postData1" />Submit order
          <i class="ti ti-send-2 ms-1"></i>
        </b-button> -->
        <div
          v-if="isImportDisabled"
          v-b-tooltip.hover="'Please save the order before submitting.'"
          class="d-inline-block"
        >
          <b-button
            variant="success"
            type="button"
            disabled
            style="pointer-events: none"
          >
            <b-spinner small class="me-1" v-if="postDataImportOrder" />
            Submit Order
            <i class="ti ti-send-2 ms-1"></i>
          </b-button>
        </div>

        <b-button v-else variant="success" type="button" @click="importOrder">
          <b-spinner small class="me-1" v-if="postDataImportOrder" />
          Submit Order
          <i class="ti ti-send-2 ms-1"></i>
        </b-button>
      </div>
    </b-form>
  </b-modal>
  <SaleOrderDetails
    v-model:is-open="isModalOpen"
    :order-data="orderDetails"
    :form="form"
    :createFormData="createFormData"
  />
  <ProgressStatus
    v-model:is-open="isModalOpenStatus"
    :order-data="orderDetails"
    :form="form"
    :order-status="orderStatus"
  />
  <GlobalOptions
    v-model:is-open="isGlobalOptionsOpen"
    :lineItems="lineItems"
    @global-update-option="handleUpdateOption"
  />
</template>
<style scoped>
.chart-wrapper {
  position: relative;
  min-height: 350px;
}

.absolute-fill {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.fade-slide-smooth-enter-active,
.fade-slide-smooth-leave-active {
  transition: all 1s cubic-bezier(0.25, 1, 0.5, 1);
}

.fade-slide-smooth-enter-from {
  opacity: 0;
  transform: translateY(15px);
}

.fade-slide-smooth-leave-to {
  opacity: 0;
  transform: translateY(-15px);
}

.fade-slide {
  opacity: 0;
  transform: translateY(-10px);
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

/* When it appears, we use a fade-in effect and slide it to its original position. */
.fade-slide:nth-child(n) {
  opacity: 1;
  transform: translateY(0);
}

/* Skeleton Loader table */
.skeleton {
  height: 1rem;
  width: 100%;
  border-radius: 4px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.fade-slide {
  opacity: 0;
  transform: translateY(-10px);
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.fade-slide:nth-child(n) {
  opacity: 1;
  transform: translateY(0);
}

/*hidden order-tabs */
/* :deep(#order-tabs .nav-tabs > .nav-item:nth-child(1)),
:deep(#order-tabs .nav-tabs > .nav-item:nth-child(2)) {
  display: none !important;
} */

.sticky-col {
  position: sticky;
  top: 0;
  align-self: flex-start;
  z-index: 10;
  padding-top: 0.5rem;
}

.disabled-edit-icon {
  color: #d1d5db;
  opacity: 0.6;
}

[data-bs-theme="dark"] .disabled-edit-icon,
.dark-mode .disabled-edit-icon {
  color: #4b5563;
  opacity: 0.5;
}

/* Styles for outline-dark buttons in dark theme */
[data-bs-theme="dark"] .btn-outline-dark,
.dark-mode .btn-outline-dark {
  border-color: #6c757d !important;
  color: #f8f9fa !important;
}

[data-bs-theme="dark"] .btn-outline-dark:hover,
.dark-mode .btn-outline-dark:hover {
  background-color: #495057 !important;
  border-color: #495057 !important;
  color: #ffffff !important;
}

[data-bs-theme="dark"] .btn-outline-dark i,
.dark-mode .btn-outline-dark i {
  color: #b9c1c7 !important;
}

[data-bs-theme="dark"] .btn-outline-dark .b-spinner,
.dark-mode .btn-outline-dark .b-spinner {
  color: #f8f9fa !important;
}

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

/* Jira-style pulsating effect to draw attention to a button or filter */

.attention-pulse {
  position: relative;
  display: inline-block;
}

.attention-pulse::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  transform: translate(-50%, -50%);
  border-radius: 12px; /* Adjust according to the shape of the button */
  border: 2px solid rgba(0, 123, 255, 0.6);
  animation: pulse 1.6s ease-out infinite;
}
</style>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import type { ApexChartType } from "@/types";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/dist/sweetalert2.css";
type TVueSwalInstance = typeof Swal & typeof Swal.fire;

import ExcelJS from "exceljs";
import saveAs from "file-saver";

import {
  ref,
  getCurrentInstance,
  computed,
  reactive,
  nextTick,
  toRaw,
} from "vue";
import TsvReader from "./components/TsvReader.vue";

import { onMounted, watch } from "vue";

//chart
import ChartSkeleton from "./components/skeleton.vue";

//validation
import { required, requiredIf } from "@vuelidate/validators";
import { useVuelidate } from "@vuelidate/core";
import { useAuthStore } from "@/stores/auth";

const postData = ref(false);
const postDataImportOrder = ref(false);
const importing = ref(false);
const importingDetails = ref({
  status: "", // 'success' | 'error' | ''
  message: "",
  details: [] as string[],
});
const importingLines = ref(false);
const resetTsv = ref(false);

const mode = ref("");
const { proxy } = getCurrentInstance()!;

const today = new Date().toISOString().split("T")[0];

import { usePagination } from "@/composables/pagination-sales-orders";
import { getDistributedColumnChart } from "@/views/dashboards/sales-wbs/components/graphic-data";
import Pagination from "@/composables/Pagination.vue";
import SearchBar from "./components/SearchBar.vue";
import ProductTable from "./components/ProductTable.vue";
import OptionsTable from "./components/OptionsTable.vue";
import { OptionCalculator } from "./services/optionCalculator";
import SaleOrderDetails from "./components/SaleOrderDetails.vue";
import ProgressStatus from "./components/ProgressStatus.vue";
import GlobalOptions from "./components/GlobalOptions.vue";

const startDate = ref("");
const endDate = ref("");
const loading = ref(false);
const loadingData = ref(true);
const chartConfig = ref<ApexChartType | null>(null);

const addproductLoading = ref(false);

const loadingRowId = ref(0);
const loadingRowIdDetails = ref(0);
const loadingExport = ref(false);

const createFormData = ref<iCreateFormData | null>(null); // variable to set the dealer from the api

const someThingChanged = ref(false);
const initialState = ref<string>("");
//Lines tabs
const qty = ref(1);
const topDescription = ref("");
const productDescription = ref("");
const product = ref<iProduct | null>(null);

const isModalOpen = ref(false);
const isModalOpenStatus = ref(false);
const isGlobalOptionsOpen = ref(false);
const orderDetails = ref([]);

const orderStatus = ref([]);
const areaDesc = ref("");

const areas = ref<Array<{ value: string; text: string }>>([]);

const tsvFileNotCompatible = ref(false);
const tsvArea = ref("");

//ProductPricing
const productPricing = ref<iProductPricing[] | null>(null);
const totalDiscount = ref<number>(0);
const subTotal = ref<number>(0);
const total = ref<number>(0);

interface iProductPricing {
  prlaInstanceID: number;
  prlaSequence: number;
  prlaValue: number;
  prlaOverrideFormula: number;
  glcID: string;
}

//Tsv File Import
interface TsvData {
  headers: string[];
  rows: string[][];
}
interface ProcessedItem {
  id: string;
  qty: string;
  userCode: string;
  width: string;
  height: string;
  depth: string;
  price: string;
  hng: string;
  leftRight?: string; // Machine (U-U, F-F, etc)
}
const processedItems = ref<ProcessedItem[]>([]);
const detectedColumns = ref<string[]>([]);

const processData = (data: TsvData) => {
  detectedColumns.value = data.headers;

  // Find indexes of the columns we need
  const idIndex = data.headers.findIndex(
    (h) => h === "#" || h.toLowerCase() === "id",
  );
  const qtyIndex = data.headers.findIndex((h) => h.toLowerCase() === "qty");
  const userCodeIndex = data.headers.findIndex((h) =>
    h.toLowerCase().includes("user code"),
  );
  const widthIndex = data.headers.findIndex((h) => h.toLowerCase() === "width");
  const heightIndex = data.headers.findIndex(
    (h) => h.toLowerCase() === "height",
  );
  const depthIndex = data.headers.findIndex((h) => h.toLowerCase() === "depth");
  const priceIndex = data.headers.findIndex((h) => h.toLowerCase() === "price");
  const hngIndex = data.headers.findIndex((h) => h.toLowerCase() === "hng");
  const leftRightIndex = data.headers.findIndex((h) =>
    h.toLowerCase().includes("left-right"),
  );

  processedItems.value = data.rows
    .filter((row) => {
      const userCode = row[userCodeIndex] || "";
      return userCode.trim() !== "";
    })
    .map((row, index) => ({
      id: idIndex !== -1 ? row[idIndex] : (index + 1).toString(),
      qty: qtyIndex !== -1 ? row[qtyIndex] : "",
      userCode: userCodeIndex !== -1 ? row[userCodeIndex] : "",
      width: widthIndex !== -1 ? row[widthIndex] : "",
      height: heightIndex !== -1 ? row[heightIndex] : "",
      depth: depthIndex !== -1 ? row[depthIndex] : "",
      price: priceIndex !== -1 ? row[priceIndex] : "",
      hng: hngIndex !== -1 ? row[hngIndex] : "", //machine size
      leftRight: leftRightIndex !== -1 ? row[leftRightIndex] : undefined, // door orientation
    }));
  let x = 0;
  processedItems.value.forEach((item) => {
    if (x < 20) {
      if (item.hng === "" || item.hng === undefined) {
        tsvFileNotCompatible.value = true;
      }
    }
    x++;
  });
};

const downloadJSON = () => {
  const dataStr = JSON.stringify(processedItems.value, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cabinet-data.json";
  link.click();
  URL.revokeObjectURL(url);
};

const handleDataCleared = () => {
  processedItems.value = [];
  importingLines.value = false;
  areaDesc.value = "";
  tsvArea.value = "";
  tsvFileNotCompatible.value = false;
  importingDetails.value = {
    status: "",
    message: "",
    details: [],
  };
  importing.value = false;
};
//tsv end
interface iProduct {
  pdID: number;
  pdCode: string;
  name: string;
  pdvVerNo: number;
  pdvDescription: string;
  clID: number;
  bomtID: number;
  ltpID: number;
  sysID: number;
  pmExtCode: string;
  clvVerNo: number;
}
interface ProductOption {
  pdId: number;
  olnId: number;
  featureId: number;
  featureName: string;
  featureDescription: string;
  featureType: number;
  featureSequence: number;
  ftrIsCalculated: number;
  ftrSetOption: string | null;
  ftrHideIf: string | null;
  pftrIsIdentityRelevant: boolean;
  ftrSetOptionOverride: number;
  ftrID: number;
  clID: number | null;

  clvVerNo: number;
  optID: number;
  olnoValue: string;
  olnoEngValue: number | null;
  optoID: number | null;
  olosID: number | boolean | null;
  olnoFeatureHidden: boolean;
  olnoIsEditable: boolean;

  selectedOptionId: number | null;
  options: Array<{
    pdId: number;
    olnId: number;
    optionId: number;
    optionCode: string;
    optionDescription: string;
    optionDefault: boolean;
    optionSequence: number;
    optionEngValueDef: number | null;
    optionAttributes: string | null;
    optionCalculation: string | null;
    mxIDHideIf: number | null;
    moIDHideIf: number | null;
    disabled?: boolean;
  }>;
}

//pagination
interface iCreateFormData {
  businessType: any[];
  buyingGroup: any[];
  carrier: any[];
  currency: any[];
  customer: any[];
  customerAddress: any[];
  freightCode: any[];
  market: any[];
  orderType: any[];
  paymentTerms: any[];
  plant: any[];
  shipmentMode: any[];
  shippingZone: any[];
  lineType: any[];
  catalogs: any[];
  areas: any[];
  customerMultiplier: any[];
}
//form variables -- model
const form = reactive({
  UserId: 0,
  ordId: 0,
  ordPriority: false,
  ordPriorityDescription: null,
  ordRush: false,
  ordOrderNo: 0,
  ordPONumber: null,
  ordOrderDate: today,
  ordCustOrderDate: today,
  ordCustRequestDate: null,
  ordSchedShipDate: null,
  ordCreatedDateTime: today,
  ordCreatedBy: null as string | null,
  otpId: 3,
  pltId: 68,
  venId: 0,
  addId: [] as number[],
  venCompanyName: null,
  ordDescription: null,
  ordInfoField1: null,
  ordInfoField2: null,
  ordInfoField3: null,
  ordOrderNoForeign: null,
  taxId: 0,
  txcDescription: null,
  payId: 0,
  curId: 0,
  ordPriceDate: today,
  ordNetPrice: 0,
  ordExchangeRate: 1,
  ordNetPriceBase: 0,
  maId: 0,
  btId: 0,
  sttValue: 1100,
  shmIDDefault: 0,
  frtCode: 0,
  venIdCarrier: 0,
  shpzId: 0,
  ShpzCode: null,
  ordmNetWeight: null,
  ordmNetVolume: null,
  ordShipInstructions: null,
  addLocationName: null,
  addLocationNameExt: null,
  shipToAddress: null,
  addLocationName1: null,
  addLocationNameExt1: null,
  billToAddress: null,
  //Lines
  ltpID: 0,
  clID: 7,
  pdID: 0,
  lineItems: [] as LineItem[],
});

const isPriorityRequired = computed(() => !!form.ordPriority);

//variables rules from '@vuelidate/validators'
const vuelidateRules = computed(() => ({
  UserId: { required },
  ordId: {},
  ordPriority: {},
  ordPriorityDescription: {
    required: requiredIf(isPriorityRequired),
  },
  ordRush: {},
  ordOrderNo: {},
  ordPONumber: {},
  ordOrderDate: { required },
  ordCustOrderDate: { required },
  ordCustRequestDate: { required },
  ordSchedShipDate: {},
  ordCreatedDateTime: { required },
  ordCreatedBy: { required },
  otpId: { required },
  pltId: { required },
  venId: { required },
  addId: { required },
  venCompanyName: { required },
  ordDescription: {},
  ordInfoField1: {},
  ordInfoField2: {},
  ordInfoField3: {},
  ordOrderNoForeign: {},
  taxId: { required },
  txcDescription: { required },
  payId: { required },
  curId: { required },
  ordPriceDate: { required },
  ordNetPrice: {},
  ordExchangeRate: {},
  ordNetPriceBase: {},
  maId: { required },
  btId: {},
  sttValue: { required },
  shmIDDefault: {},
  frtCode: {},
  venIdCarrier: {},
  shpzId: {},
  ShpzCode: {},
  ordmNetWeight: {},
  ordmNetVolume: {},
  ordShipInstructions: {},
  addLocationName: {},
  addLocationNameExt: {},
  shipToAddress: { required },
  addLocationName1: {},
  addLocationNameExt1: {},
  billToAddress: { required },

  //Lines
  ltpID: {},
  clID: {},
  pdID: {},
}));

//to reset the form
const initialForm = {
  UserId: 0,
  ordId: 0,
  ordPriority: false,
  ordPriorityDescription: null,
  ordRush: false,
  ordOrderNo: 0,
  ordPONumber: null,
  ordOrderDate: today,
  ordCustOrderDate: today,
  ordCustRequestDate: today,
  ordSchedShipDate: null,
  ordCreatedDateTime: today,
  ordCreatedBy: null,
  otpId: 3,
  pltId: 68,
  venId: 0,
  addId: [] as number[],
  venCompanyName: null,
  ordDescription: null,
  ordInfoField1: null,
  ordInfoField2: null,
  ordInfoField3: null,
  ordOrderNoForeign: null,
  taxId: 0,
  txcDescription: null,
  payId: 0,
  curId: 0,
  ordPriceDate: today,
  ordNetPrice: 0,
  ordExchangeRate: 1,
  ordNetPriceBase: 0,
  maId: 0,
  btId: 0,
  sttValue: 1100,
  shmIDDefault: 0,
  frtCode: 0,
  venIdCarrier: 0,
  shpzId: 0,
  ShpzCode: null,
  ordmNetWeight: null,
  ordmNetVolume: null,
  ordShipInstructions: null,
  addLocationName: null,
  addLocationNameExt: null,
  shipToAddress: null,
  addLocationName1: null,
  addLocationNameExt1: null,
  billToAddress: null,
  //Lines
  ltpID: 0,
  clID: 7,
  pdID: 0,
  lineItems: [] as LineItem[],
};

//Lines

interface GroupedItem {
  main: ProcessedItem;
  options: ProcessedItem[];
}

const groupItemsWithOptions = (items: ProcessedItem[]): GroupedItem[] => {
  const grouped: GroupedItem[] = [];
  const itemMap = new Map<string, GroupedItem>();

  for (const item of items) {
    const id = item.id.trim();

    if (/^[0-9]+$/.test(id)) {
      const groupedItem: GroupedItem = {
        main: item,
        options: [],
      };
      itemMap.set(id, groupedItem);
      grouped.push(groupedItem);
    } else if (/^[0-9]+\.[0-9]+$/.test(id)) {
      const mainId = id.split(".")[0];
      const parentGroup = itemMap.get(mainId);

      if (parentGroup) {
        parentGroup.options.push(item);
      }
    }
  }

  return grouped;
};

const importLines = async () => {
  if (processedItems.value.length === 0) {
    importingDetails.value = {
      status: "error",
      message: "Error to import - no items found.",
      details: [],
    };
    return;
  }

  importingDetails.value = {
    status: "success",
    message: "Import completed successfully.",
    details: [],
  };
  importing.value = true;
  let errorDetails: string[] = [];

  const groupedItems = groupItemsWithOptions(processedItems.value);
  //if areaDesc is set, add a header line
  let headerLine: LineItem | undefined;
  if (areaDesc.value.trim() !== "") {
    headerLine = {
      id: Date.now(),
      ordID: form.ordId,
      olnLineNo: lineItems.value.length + 1,
      olnDisplaySequence: lineItems.value.length + 1,
      ltpID: 4,
      sttID: 11,
      olnOutlineNo: "",
      sysID: 0,
      clID: 0,
      clvVerNo: 0,
      pdID: 0,
      pdvVerNo: 0,
      olnpdQuantity: null,
      olnpdNetPrice: 0,
      olnpdNetPriceBase: 0,
      parentId: undefined,
      olnpdEngModel: "",
      bomtID: 0,
      topDescription: areaDesc.value,
      olnDescription: areaDesc.value,
      productDescription: areaDesc.value,
      pdCode: "",
      options: [],
    };
    lineItems.value.push(headerLine);
  }

  for (const group of groupedItems) {
    const mainItem = group.main;
    const itemOptions = group.options;

    if (
      !mainItem.userCode ||
      mainItem.userCode.trim() === "" ||
      mainItem.userCode === "Hng"
    ) {
      continue;
    }

    const product = await getProductLine(mainItem.userCode, form.clID);

    if (product[0]?.pdCode !== undefined) {
      const itemToAdd: LineItem = {
        id: Date.now(),
        ordID: form.ordId,
        olnLineNo: lineItems.value.length + 1,
        olnDisplaySequence: lineItems.value.length + 1,
        ltpID: form.ltpID,
        sttID: 11,
        olnOutlineNo: "",
        sysID: Number(product.sysID) || 0,
        clID: product[0]?.clID,
        clvVerNo: product[0]?.clvVerNo,
        pdID: product[0]?.pdID,
        pdvVerNo: product[0]?.pdvVerNo,
        olnpdQuantity: parseInt(mainItem.qty) || 1,
        olnpdNetPrice: 0,
        olnpdNetPriceBase: 0,
        parentId: headerLine ? headerLine.id : undefined,
        olnpdEngModel: "",
        bomtID: product.bomtID,
        topDescription: "",
        olnDescription: product[0]?.pdvDescription,
        productDescription:
          product[0]?.pdCode + " - " + product[0]?.pdvDescription,
        pdCode: product[0]?.pdCode,
        options: [],
      };

      const productCode = product[0].value?.pdCode || "AD30";
      const productVersionGroupCode = "Apoth";
      const effectiveDate = new Date().toISOString().split("T")[0];

      let options = await loadProductOptions(
        product[0],
        itemToAdd.pdID,
        0,
        itemToAdd.pdvVerNo || 1,
        effectiveDate,
        productCode,
        productVersionGroupCode,
        mainItem.hng || "",
        mainItem.depth || "",
        mainItem.leftRight || "",
        itemOptions,
      );

      itemToAdd.options = options;

      const pricing = await getProductPricing(
        itemToAdd.pdCode,
        itemToAdd.clID,
        itemToAdd.olnpdQuantity || 1,
      );
      if (pricing) {
      itemToAdd.pricing = pricing;
      itemToAdd.olnpdNetPrice = pricing.netPrice ?? 0;
      itemToAdd.olnpdNetPriceBase = pricing.productPrice ?? 0;
      itemToAdd.extendedPrice =
        (pricing.netPrice ?? 0) * (itemToAdd.olnpdQuantity || 1);
      totalDiscount.value +=
        (pricing.discount ?? 0) * (itemToAdd.olnpdQuantity || 1);
      subTotal.value +=
        (pricing.productPrice ?? 0) * (itemToAdd.olnpdQuantity || 1);
      total.value = subTotal.value - totalDiscount.value;
    }

      lineItems.value.push(itemToAdd);
    } else {
      errorDetails.push(`Product not found: ${mainItem.userCode}`);
    }
    if (errorDetails.length > 0) {
      importingDetails.value.status = "error";
      importingDetails.value.message = "Import completed with errors.";
      importingDetails.value.details = errorDetails;
    }
  }

  recalculateLineNumbers();

  importing.value = false;
  importingLines.value = true;
};

const getProductLine = async (pdCode: string, clID: number) => {
  try {
    if (clID == null || clID == undefined) {
      clID = 7;
    }
    const response = await proxy?.$axios.get(
      `/SalesOrders/products/getProductBypdCode?pdCode=${pdCode}&clID=${clID}`,
    );
    return response?.data;
  } catch (error) {
    return null;
  }
};

const productSelected = (productSelected: any) => {
  product.value = productSelected;
  form.pdID = productSelected.pdID;
  form.clID = productSelected.clID;
  productDescription.value = productSelected.name;
};

const selectedProduct = computed(() => {
  if (selectedProductId.value) {
    return lineItems.value.find((item) => item.id === selectedProductId.value);
  }
  return null;
});

const handleUpdateOption = (data: {
  productId: number;
  featureId: number;
  optionId: number;
}) => {
  const product = lineItems.value.find((item) => item.id === data.productId);
  if (product && product.options) {
    const feature = product.options.find((f) => f.featureId === data.featureId);
    if (feature) {
      const oldOption = feature.options.find(
        (o) => o.optionId === feature.selectedOptionId,
      );
      const newOption = feature.options.find(
        (o) => o.optionId === data.optionId,
      );
      if (newOption !== undefined) {
        feature.selectedOptionId = data.optionId;
        feature.olnoValue = newOption?.optionCode || feature.olnoValue;
        feature.olosID = newOption?.optionDefault === true ? 1 : 4;
        feature.optoID = 4; //User Specified
        feature.clID = product.clID || null;
        feature.clvVerNo = product.clvVerNo || 1;
        feature.olnoEngValue =
          newOption?.optionEngValueDef || feature.olnoEngValue;
        if (feature.ftrIsCalculated !== 1 && newOption) {
          feature.optID = newOption.optionId;
        }

        // REVALIDATE exclusions after changing an option
        const relevantFeatures = product.options.filter(
          (f) => f.pftrIsIdentityRelevant,
        );
        featureOptionAvailability(relevantFeatures);

        // Force reactive update
        product.options = [...product.options];
      } else {
      }
    }
  }
};
const clearProductSelected = () => {
  form.pdID = 0;
  form.clID = 7;
  qty.value = 1;
};

watch(
  () => form.ltpID,
  (newValue, oldValue) => {
    form.pdID = 0;
  },
);
interface LineItem {
  id: number;
  ordID: number;
  olnLineNo: number;
  olnDescription?: string;
  ltpID: string | number;
  sttID: number;
  olnDisplaySequence: number;
  olnOutlineNo: string;
  sysID?: number;
  clID?: number;
  clvVerNo?: number;
  pdID?: number;
  pdvVerNo?: number;
  olnpdQuantity: number | null;
  olnpdNetPrice: number;
  olnpdNetPriceBase: number;
  olnpdEngModel?: string;
  bomtID?: number;
  topDescription?: string;
  productDescription?: string;
  pdCode?: string;
  parentId?: number;
  options?: ProductOption[];
  extendedPrice?: number;
  pricing?: {
    productPrice: number;
    netPrice: number;
    discount: number;
    percentage: string;
    extendedPrice: number;
  };
}

interface ColumnDefinition {
  key: keyof LineItem | "description";
  label: string;
}

const selectedTopRowId = ref<number | null>(null);
const selectedProductId = ref<number | null>(null);

const lineItems = ref<LineItem[]>([]);

const tableColumns = ref<ColumnDefinition[]>([
  { key: "olnLineNo", label: "Line No" },
  { key: "olnDescription", label: "Line Description" },
  { key: "pdCode", label: "Product" },
  { key: "olnpdNetPrice", label: "Price" },
  { key: "olnpdQuantity", label: "Qty" },
  { key: "extendedPrice", label: "Total" },
]);

const initialNewItemState = {
  ltpID: 0,
  pdID: 0,
  productDescription: "",
  topDescription: "",
  qty: 0,
};

const newItem = ref({ ...initialNewItemState });

const addProductLine = async () => {
  if (product.value !== null || topDescription.value.trim() !== "") {
    addproductLoading.value = true;
    const itemToAdd: LineItem = {
      id: Date.now(),
      ordID: form.ordId,
      olnLineNo:
        Math.max(...lineItems.value.map((item) => item.olnLineNo), 0) + 1,
      olnDisplaySequence: lineItems.value.length + 1,
      ltpID: form.ltpID,
      sttID: 11,
      olnOutlineNo: "",
      sysID: Number(product.value?.sysID) || 0,
      clID: 0,
      clvVerNo: 0,
      pdvVerNo: 0,
      olnpdEngModel: "",
      bomtID: 0,
      olnpdNetPrice: 0,
      olnpdNetPriceBase: 0,
      ...(form.ltpID == 4
        ? {
            olnpdQuantity: 0,
            topDescription: topDescription.value,
            olnDescription: topDescription.value,
            parentId: undefined,
          }
        : {
            pdID: form.pdID,
            olnpdQuantity: qty.value || 1,
            productDescription: productDescription.value,
            olnDescription: product.value?.pdvDescription,
            pdCode: product.value?.pdCode,
            sysID: Number(product.value?.sysID) || 0,
            clID: product.value?.clID,
            clvVerNo: product.value?.clvVerNo,
            pdvVerNo: product.value?.pdvVerNo,
            olnpdEngModel: product.value?.pmExtCode,
            bomtID: product.value?.bomtID,
            parentId: selectedTopRowId.value || undefined,
          }),
    };

    if (itemToAdd.ltpID != 4 && itemToAdd.pdID) {
      const effectiveDate = new Date().toISOString().split("T")[0];
      const productCode = product.value?.pdCode || "AD30";
      const productVersionGroupCode = "Apoth";

      const options = await loadProductOptions(
        product.value,
        itemToAdd.pdID,
        0,
        itemToAdd.pdvVerNo || 1,
        effectiveDate,
        productCode,
        productVersionGroupCode,
        "none",
        "",
        "",
        [],
      );
      itemToAdd.options = options;
    }
    const pricing = await getProductPricing(
      itemToAdd.pdCode,
      itemToAdd.clID,
      itemToAdd.olnpdQuantity || 1,
    );
    if (pricing) {
      itemToAdd.pricing = pricing;
      itemToAdd.olnpdNetPrice = pricing.netPrice ?? 0;
      itemToAdd.olnpdNetPriceBase = pricing.productPrice ?? 0;
      itemToAdd.extendedPrice =
        (pricing.netPrice ?? 0) * (itemToAdd.olnpdQuantity || 1);
      totalDiscount.value +=
        (pricing.discount ?? 0) * (itemToAdd.olnpdQuantity || 1);
      subTotal.value +=
        (pricing.productPrice ?? 0) * (itemToAdd.olnpdQuantity || 1);
      total.value = subTotal.value - totalDiscount.value;
    }

    addproductLoading.value = false;
    if (itemToAdd.ltpID != 4 && selectedProductId.value) {
      const selectedProductIndex = lineItems.value.findIndex(
        (item) => item.id === selectedProductId.value,
      );

      if (selectedProductIndex !== -1) {
        const selectedProduct = lineItems.value[selectedProductIndex];
        itemToAdd.parentId = selectedProduct.parentId;

        lineItems.value.splice(selectedProductIndex + 1, 0, itemToAdd);
        sortItemsByVisualOrder();
        recalculateLineNumbers();
        selectedProductId.value = itemToAdd.id;

        resetForm();
        return;
      }
    }

    if (itemToAdd.ltpID !== 4 && selectedTopRowId.value) {
      itemToAdd.parentId = selectedTopRowId.value;

      const topRowIndex = lineItems.value.findIndex(
        (item) => item.id === selectedTopRowId.value,
      );

      if (topRowIndex !== -1) {
        lineItems.value.splice(topRowIndex + 1, 0, itemToAdd);
        sortItemsByVisualOrder();
        recalculateLineNumbers();
        selectedProductId.value = itemToAdd.id;
        selectedTopRowId.value = null;

        resetForm();
        return;
      }
    }

    if (itemToAdd.ltpID == 4) {
      if (!itemToAdd.topDescription) return;

      lineItems.value.push(itemToAdd);

      sortItemsByVisualOrder();
      recalculateLineNumbers();

      selectedTopRowId.value = itemToAdd.id;
      selectedProductId.value = null;

      resetForm();
      return;
    }

    if (itemToAdd.ltpID != 4 && !itemToAdd.productDescription) {
      return;
    }

    lineItems.value.push(itemToAdd);
    sortItemsByVisualOrder();
    recalculateLineNumbers();

    selectedProductId.value = itemToAdd.id;
    selectedTopRowId.value = null;
    addproductLoading.value = false;
    resetForm();
  } else {
    Swal.fire({
      title: "No product selected",
      text: "Please select a product before adding.",
      icon: "warning",
      confirmButtonText: "Ok",
      customClass: {
        confirmButton: "btn btn-primary",
      },
      buttonsStyling: false,
    });
  }
};

//get Product Pricing
const getProductPricing = async (
  pdCode: string | undefined,
  clID: number | undefined,
  qty: number | undefined,
) => {
  try {
    // check for undefined values
    if (!pdCode || !clID || !createFormData.value?.catalogs) {
      return null;
    }

    let dCode = createFormData.value.catalogs.find(
      (cat: any) => cat.value === clID.toString(),
    )?.label;

    // check if dCode was found
    if (!dCode) {
      return null;
    }

    const response = await proxy?.$axios.get(
      `/SalesOrders/productPricing?pdCode=${pdCode}&clID=${clID}`,
    );
    const pricing: any = {};
    pricing.productPrice = productPricing.value = response?.data[0]?.totalCost;
    pricing.percentage = createFormData.value?.customerMultiplier?.[0]
      ?.prlaValue
      ? `${Math.abs(createFormData.value.customerMultiplier[0].prlaValue)}`
      : "0";
    pricing.discount =
      ((pricing.productPrice ?? 0) * parseFloat(pricing.percentage)) / 100;
    pricing.netPrice = (pricing.productPrice ?? 0) - pricing.discount;
    pricing.extendedPrice = pricing.productPrice * (qty || 1); // Use the provided quantity or default to 1
    return pricing;
  } catch (error) {
    return null;
  }
};

const resetForm = () => {
  newItem.value = { ...initialNewItemState };
  form.ltpID = 0;
  form.pdID = 0;
  form.clID = 7;
  qty.value = 1;
  topDescription.value = "";
  productDescription.value = "";
  product.value = null;
};

const handleDeleteItem = (itemId: number) => {
  const item = lineItems.value.find((item) => item.id === itemId);
  if (!item) return;

  const isTopRow = item.ltpID === 4 || item.ltpID === "4";

  if (isTopRow) {
    // Check for child products
    const children = lineItems.value.filter(
      (child) => child.parentId === itemId,
    );

    if (children.length > 0) {
      Swal.fire({
        title: "Delete Header with products?",
        html: `
          <p>This Header <strong>"${item.topDescription}"</strong> contains <strong>${children.length} product(s)</strong>.</p>
          <p>Do you want to delete the Header and all its products?</p>
        `,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete all!",
        cancelButtonText: "Cancel",
      }).then((result: any) => {
        if (result.isConfirmed) {
          let itemsToKeep = lineItems.value.filter(
            (item) => item.id !== itemId,
          );
          itemsToKeep = itemsToKeep.filter((item) => item.parentId !== itemId);

          lineItems.value = itemsToKeep;
          recalculateLineNumbers();

          if (selectedTopRowId.value === itemId) {
            selectedTopRowId.value = null;
          }
          //Remove the pricing of the child products
          children.forEach((child) => {
            subTotal.value -= child.pricing?.extendedPrice || 0;
            totalDiscount.value -=
              (child.pricing?.discount ?? 0) * (child.olnpdQuantity ?? 0) || 0;
            total.value = subTotal.value - totalDiscount.value;
          });

          Swal.fire({
            title: "Deleted!",
            text: `TopRow "${item.topDescription}" and ${children.length} product(s) have been deleted.`,
            icon: "success",
            confirmButtonText: "Ok",
            customClass: {
              confirmButton: "btn btn-primary",
            },
            buttonsStyling: false,
          });
        }
      });

      return;
    }
  }

  let itemsToKeep = lineItems.value.filter((item) => item.id !== itemId);

  if (isTopRow) {
    itemsToKeep = itemsToKeep.filter((item) => item.parentId !== itemId);
  }

  lineItems.value = itemsToKeep;
  recalculateLineNumbers();

  if (selectedTopRowId.value === itemId) {
    selectedTopRowId.value = null;
  }

  if (selectedProductId.value === itemId) {
    subTotal.value -= item.pricing?.extendedPrice || 0;
    totalDiscount.value -=
      (item.pricing?.discount ?? 0) * (item.olnpdQuantity ?? 0) || 0;
    total.value = subTotal.value - totalDiscount.value;
    selectedProductId.value = null;
  }
};

const sortItemsByVisualOrder = () => {
  const sortedItems: LineItem[] = [];
  const processedIds = new Set<number>();

  lineItems.value.forEach((item) => {
    const isTopRow = item.ltpID === 4 || item.ltpID === "4";

    if (isTopRow && !processedIds.has(item.id)) {
      sortedItems.push(item);
      processedIds.add(item.id);

      lineItems.value.forEach((child) => {
        if (child.parentId === item.id && !processedIds.has(child.id)) {
          sortedItems.push(child);
          processedIds.add(child.id);
        }
      });
    }
  });

  lineItems.value.forEach((item) => {
    const isTopRow = item.ltpID === 4 || item.ltpID === "4";

    if (!isTopRow && !item.parentId && !processedIds.has(item.id)) {
      sortedItems.push(item);
      processedIds.add(item.id);
    }
  });

  lineItems.value = sortedItems;
};

const recalculateLineNumbers = () => {
  let lineNo = 1;

  lineItems.value.forEach((item) => {
    const isTopRow = item.ltpID === 4 || item.ltpID === "4";

    if (isTopRow) {
      item.olnDisplaySequence = lineNo;
      item.parentId = undefined;
      lineNo++;
    } else {
      if (item.parentId) {
        const parentExists = lineItems.value.some(
          (tr) =>
            tr.id === item.parentId && (tr.ltpID === 4 || tr.ltpID === "4"),
        );

        if (!parentExists) {
          item.parentId = undefined;
        }
      }

      item.olnDisplaySequence = lineNo;
      lineNo++;
    }
  });

  calculateOutlineNumbers();

  lineItems.value = [...lineItems.value];
};

const fixTopRowParentIds = () => {
  lineItems.value.forEach((item) => {
    const isTopRow = item.ltpID === 4 || item.ltpID === "4";
    if (isTopRow) {
      item.parentId = undefined;
    }
  });
  recalculateLineNumbers();
};

const handleMoveItem = (id: number, direction: "up" | "down") => {
  const currentIndex = lineItems.value.findIndex((item) => item.id === id);
  if (currentIndex === -1) return;

  const currentItem = lineItems.value[currentIndex];
  const isMovingUp = direction === "up";
  const isTopRow = (item: LineItem) => item.ltpID === 4 || item.ltpID === "4";

  if (isTopRow(currentItem)) {
    const originalArray = [...lineItems.value];

    const getGroupRange = (topRowId: number, items: LineItem[]) => {
      const start = items.findIndex((item) => item.id === topRowId);
      let end = start;

      for (let i = start + 1; i < items.length; i++) {
        if (items[i].parentId === topRowId) {
          end = i;
        } else {
          break;
        }
      }

      return { start, end };
    };

    const myRange = getGroupRange(currentItem.id, originalArray);

    const myGroup = originalArray.slice(myRange.start, myRange.end + 1);

    lineItems.value.splice(myRange.start, myGroup.length);

    let insertIndex: number;

    if (isMovingUp) {
      if (myRange.start === 0) {
        // Ya está al inicio
        lineItems.value.splice(0, 0, ...myGroup);
        recalculateLineNumbers();
        return;
      }

      let targetIndex = myRange.start - 1;
      const prevItem = originalArray[targetIndex];

      if (isTopRow(prevItem)) {
        const prevGroupStart = lineItems.value.findIndex(
          (item) => item.id === prevItem.id,
        );
        insertIndex = prevGroupStart;
      } else {
        const prevProductIndex = lineItems.value.findIndex(
          (item) => item.id === prevItem.id,
        );
        insertIndex = prevProductIndex;
      }
    } else {
      const nextIndex = myRange.end + 1;

      if (nextIndex >= originalArray.length) {
        insertIndex = lineItems.value.length;
      } else {
        const nextItem = originalArray[nextIndex];

        if (isTopRow(nextItem)) {
          const nextGroupRange = getGroupRange(nextItem.id, originalArray);

          const lastItemOfNextGroup = originalArray[nextGroupRange.end];
          const lastItemIndex = lineItems.value.findIndex(
            (item) => item.id === lastItemOfNextGroup.id,
          );

          insertIndex =
            lastItemIndex !== -1 ? lastItemIndex + 1 : lineItems.value.length;
        } else {
          const nextProductIndex = lineItems.value.findIndex(
            (item) => item.id === nextItem.id,
          );
          insertIndex =
            nextProductIndex !== -1
              ? nextProductIndex + 1
              : lineItems.value.length;
        }
      }
    }

    lineItems.value.splice(insertIndex, 0, ...myGroup);
  } else {
    const targetIndex = isMovingUp ? currentIndex - 1 : currentIndex + 1;
    const targetItem = lineItems.value[targetIndex];

    if (!targetItem) return;

    lineItems.value.splice(currentIndex, 1);

    let newIndex: number;
    let newParentId: number | undefined = undefined;

    if (isMovingUp) {
      if (isTopRow(targetItem)) {
        newParentId = targetItem.id;

        let lastChildIndex = targetIndex;
        for (let i = targetIndex + 1; i < lineItems.value.length; i++) {
          if (lineItems.value[i].parentId === targetItem.id) {
            lastChildIndex = i;
          } else {
            break;
          }
        }

        newIndex = lastChildIndex + 1;
      } else if (targetItem.parentId) {
        newParentId = targetItem.parentId;
        newIndex = targetIndex;
      } else {
        let foundTopRow = false;
        for (let i = targetIndex - 1; i >= 0; i--) {
          if (isTopRow(lineItems.value[i])) {
            newParentId = lineItems.value[i].id;
            foundTopRow = true;
            break;
          } else if (!lineItems.value[i].parentId) {
            break;
          }
        }

        if (!foundTopRow) {
          newParentId = undefined;
        }

        newIndex = targetIndex;
      }
    } else {
      if (isTopRow(targetItem)) {
        newParentId = targetItem.id;
        newIndex = currentIndex + 1;
      } else if (targetItem.parentId) {
        newParentId = targetItem.parentId;
        newIndex = currentIndex + 1;
      } else {
        newParentId = undefined;
        newIndex = currentIndex + 1;
      }
    }

    currentItem.parentId = newParentId;
    lineItems.value.splice(newIndex, 0, currentItem);
  }

  recalculateLineNumbers();
};

const calculateOutlineNumbers = () => {
  const topRows = lineItems.value.filter(
    (item) => item.ltpID == 4 || item.ltpID == "4",
  );
  const products = lineItems.value.filter(
    (item) => item.ltpID != 4 && item.ltpID != "4",
  );

  let topRowCounter = 1;

  topRows.forEach((topRow) => {
    topRow.olnOutlineNo = topRowCounter.toString();

    const children = products.filter((p) => p.parentId === topRow.id);

    children.forEach((child, childIndex) => {
      child.olnOutlineNo = `${topRowCounter}.${childIndex + 1}`;
    });

    topRowCounter++;
  });

  const standaloneProducts = products.filter((p) => !p.parentId);
  standaloneProducts.forEach((product) => {
    product.olnOutlineNo = topRowCounter.toString();
    topRowCounter++;
  });
};

//get FeatureOptionExclusions
const getFeatureOptionExclusions = async (
  clId: number,
  clvVerNo: number,
  featureId: number,
  featureId1: number,
): Promise<any[]> => {
  try {
    const response = await proxy?.$axios.get(
      `/SalesOrders/products/getFeatureOptionExclusions?clId=${clId}&clvVerNo=${clvVerNo}&featureId=${featureId}&featureId1=${featureId1}`,
    );
    return response?.data || [];
  } catch (error) {
    return [];
  }
};

const getFeatureOptionExclusionsBatch = async (
  clId: number,
  clvVerNo: number,
  featurePairs: Array<{ featureId1: number; featureId2: number }>,
): Promise<any[]> => {
  try {
    const response = await proxy?.$axios.post(
      `/SalesOrders/products/getFeatureOptionExclusionsBatch`,
      {
        clId,
        clvVerNo,
        featurePairs,
      },
    );
    return response?.data || [];
  } catch (error) {
    return [];
  }
};

const featureOptionAvailability = async (features: Array<ProductOption>) => {
  if (features.length === 0) return;

  // Obtain relationships between features
  const compareFeatures: Array<{
    clID: number;
    clvVerNo: number;
    feature: number;
    feature1: number;
  }> = [];

  features = features.sort((a, b) => a.featureId - b.featureId);

  features.forEach((feature) => {
    features.forEach((feature1) => {
      if (
        feature.featureId !== feature1.featureId &&
        feature.featureId < feature1.featureId
      ) {
        compareFeatures.push({
          clID: feature.clID!,
          clvVerNo: feature.clvVerNo,
          feature: feature.featureId,
          feature1: feature1.featureId,
        });
      }
    });
  });

  if (compareFeatures.length === 0) {
    return;
  }

  const clID = compareFeatures[0].clID;
  const clvVerNo = compareFeatures[0].clvVerNo;

  const featurePairs = compareFeatures.map((cf) => ({
    featureId1: cf.feature,
    featureId2: cf.feature1,
  }));

  const optionExclusions = await getFeatureOptionExclusionsBatch(
    clID,
    clvVerNo,
    featurePairs,
  );

  // Get selected options
  const selectedOptions = features
    .filter((f) => f.selectedOptionId !== null && f.ftrIsCalculated !== 1)
    .map((f) => ({
      featureId: f.featureId,
      optionId: f.selectedOptionId,
      featureName: f.featureName,
      optionCode: f.olnoValue,
    }));

  // Apply exclusions
  features.forEach((feature) => {
    if (feature.ftrIsCalculated === 1) return;

    feature.options.forEach((option) => {
      option.disabled = false;

      selectedOptions.forEach((selected) => {
        if (selected.featureId === feature.featureId) return;

        const isExcluded = optionExclusions.some((exclusion: any) => {
          const case1 =
            exclusion.ftrID1 === selected.featureId &&
            exclusion.optID1 === selected.optionId &&
            exclusion.ftrID2 === feature.featureId &&
            exclusion.optID2 === option.optionId;

          const case2 =
            exclusion.ftrID2 === selected.featureId &&
            exclusion.optID2 === selected.optionId &&
            exclusion.ftrID1 === feature.featureId &&
            exclusion.optID1 === option.optionId;

          const case3 =
            exclusion.ftrID3 &&
            exclusion.optID3 &&
            ((exclusion.ftrID1 === selected.featureId &&
              exclusion.optID1 === selected.optionId) ||
              (exclusion.ftrID2 === selected.featureId &&
                exclusion.optID2 === selected.optionId)) &&
            exclusion.ftrID3 === feature.featureId &&
            exclusion.optID3 === option.optionId;

          return case1 || case2 || case3;
        });

        if (isExcluded) {
          option.disabled = true;
        }
      });
    });
  });

  //Validate current selections
  features.forEach((feature) => {
    if (feature.selectedOptionId) {
      const selectedOption = feature.options.find(
        (opt) => opt.optionId === feature.selectedOptionId,
      );

      if (selectedOption?.disabled) {
        const firstEnabledOption = feature.options.find((opt) => !opt.disabled);

        if (firstEnabledOption) {
          feature.selectedOptionId = null;
          feature.olnoValue = firstEnabledOption.optionCode;
          feature.optID = 0;
          feature.olosID = firstEnabledOption.optionDefault ? 1 : 4;
        } else {
          feature.selectedOptionId = null;
          feature.olnoValue = "";
          feature.optID = 0;
          feature.olosID = 4;
        }
      }
    }
  });
};
//We keep the old version as backup, in case the batch API has issues
const featureOptionAvailabilityBackup = async (
  features: Array<ProductOption>,
) => {
  //get the relation features
  // Obtain relationships between features (all against all)
  let compareFeatures: any = [];
  let optionExclusions: any = [];
  features = features.sort((a, b) => a.featureId - b.featureId);
  features.forEach((feature) => {
    features.forEach((feature1) => {
      if (
        feature.featureId !== feature1.featureId &&
        feature.featureId < feature1.featureId
      ) {
        compareFeatures.push({
          clID: feature.clID,
          clvVerNo: feature.clvVerNo,
          feature: feature.featureId,
          feature1: feature1.featureId,
        });
      }
    });
  });

  //get from compareFeatures the full feature exclusions
  //Obtain exclusions from the API
  for (const compareFeature of compareFeatures) {
    let exclusions = await getFeatureOptionExclusions(
      compareFeature.clID,
      compareFeature.clvVerNo,
      compareFeature.feature,
      compareFeature.feature1,
    );

    if (exclusions && exclusions.length > 0) {
      optionExclusions.push(...exclusions);
    }
  }

  // Get the selected options (defaults)
  const selectedOptions = features
    .filter((f) => f.selectedOptionId !== null && f.ftrIsCalculated !== 1)
    .map((f) => ({
      featureId: f.featureId,
      optionId: f.selectedOptionId,
      featureName: f.featureName,
      optionCode: f.olnoValue,
    }));

  // APPLY EXCLUSIONS: Disable incompatible options
  features.forEach((feature) => {
    if (feature.ftrIsCalculated === 1) return; // Ignore calculated features

    feature.options.forEach((option) => {
      // By default, enable all options
      option.disabled = false;

      // Check if this option is excluded by any current selection
      selectedOptions.forEach((selected) => {
        // Do not validate against itself
        if (selected.featureId === feature.featureId) return;

        // Look for exclusions that affect this option
        const isExcluded = optionExclusions.some((exclusion: any) => {
          // Case 1: ftrID1 (selected) exclude optID2 (current option)
          const case1 =
            exclusion.ftrID1 === selected.featureId &&
            exclusion.optID1 === selected.optionId &&
            exclusion.ftrID2 === feature.featureId &&
            exclusion.optID2 === option.optionId;

          // Case 2: ftrID2 (selected) excludes OPID1 (current option) [inverse relationship]
          const case2 =
            exclusion.ftrID2 === selected.featureId &&
            exclusion.optID2 === selected.optionId &&
            exclusion.ftrID1 === feature.featureId &&
            exclusion.optID1 === option.optionId;

          // Case 3: Exclusion with ftrID3/optID3 (ternary)
          const case3 =
            exclusion.ftrID3 &&
            exclusion.optID3 &&
            ((exclusion.ftrID1 === selected.featureId &&
              exclusion.optID1 === selected.optionId) ||
              (exclusion.ftrID2 === selected.featureId &&
                exclusion.optID2 === selected.optionId)) &&
            exclusion.ftrID3 === feature.featureId &&
            exclusion.optID3 === option.optionId;

          return case1 || case2 || case3;
        });

        if (isExcluded) {
          option.disabled = true;
        }
      });
    });
  });

  // VALIDATE: If the selected option is disabled, reset
  features.forEach((feature) => {
    if (feature.selectedOptionId) {
      const selectedOption = feature.options.find(
        (opt) => opt.optionId === feature.selectedOptionId,
      );

      if (selectedOption?.disabled) {
        // Search for the first enabled option
        const firstEnabledOption = feature.options.find((opt) => !opt.disabled);

        if (firstEnabledOption) {
          feature.selectedOptionId = null;
          feature.olnoValue = firstEnabledOption.optionCode;
          feature.optID = 0;
          feature.olosID = firstEnabledOption.optionDefault ? 1 : 4;
        } else {
          // If no options are enabled, reset to null
          feature.selectedOptionId = null;
          feature.olnoValue = "";
          feature.optID = 0;
          feature.olosID = 4;
        }
      }
    }
  });
};

const isOptionAvailable = (
  feature: ProductOption,
  option: (typeof feature.options)[0],
  allOptions: ProductOption[],
): boolean => {
  const optionAttributes = OptionCalculator.parseAttributes(
    option.optionAttributes,
  );

  return true;
};

const recalculateOptions = (
  options: ProductOption[],
  productCode: string = "AD30",
  productVersionGroupCode: string = "Apoth",
): ProductOption[] => {
  const updatedOptions = JSON.parse(JSON.stringify(options));

  updatedOptions
    .filter((f: any) => f.ftrIsCalculated === 1)
    .forEach((f: any) => {});

  return updatedOptions;
};

const processApiOptions = async (
  product: any,
  pdID: number,
  olnId: number | undefined,
  apiResponse: any[],
  msOption: string,
  cdOption: string,
  fOption: string,
  itemOptions: any[],
): Promise<ProductOption[]> => {
  const featuresMap = new Map<number, ProductOption>();
  let specialFeatures: string[] = [];

  let pftrIsIdentityRelevant = false;
  apiResponse.forEach((item) => {
    if (itemOptions.length > 0) {
      specialFeatures = [
        "FINISH",
        "DOOR ORIENTATION",
        "CUSTOM DEPTH",
        "LINE",
        "MATCHING SIDES",
        "SPECIES",
        "FINISH OPTION",
      ];
      for (let i = 0; i < itemOptions.length; i++) {
        const element = itemOptions[i];

        if (
          element.userCode === "DRPFRML" ||
          element.userCode === "DRPFRMR" ||
          (element.userCode === "DRPFRMB" &&
            !specialFeatures.includes("DROP FRAME"))
        ) {
          specialFeatures.push("DROP FRAME");
        }
        if (
          element.userCode === "ESL(0.5)" ||
          element.userCode === "ESL(1.5)" ||
          (element.userCode === "ESL(3)" &&
            !specialFeatures.includes("EXTEND STILE L"))
        ) {
          specialFeatures.push("EXTEND STILE L");
        }
        if (
          element.userCode === "ESR(0.5)" ||
          element.userCode === "ESR(1.5)" ||
          (element.userCode === "ESR(3)" &&
            !specialFeatures.includes("EXTEND STILE R"))
        ) {
          specialFeatures.push("EXTEND STILE R");
        }
        if (
          element.userCode === "EXTBR(0.5)" ||
          element.userCode === "EXTBR(1)" ||
          element.userCode === "EXTBR(1.5)" ||
          element.userCode === "EXTBR(2)" ||
          element.userCode === "EXTBR(2.5)" ||
          element.userCode === "EXTBR(3)" ||
          (element.userCode === "EXTBR(3.5)" &&
            !specialFeatures.includes("EXTENDED BOT RL"))
        ) {
          specialFeatures.push("EXTENDED BOT RL");
        }
        if (
          element.userCode === "EXTBL(0.5)" ||
          element.userCode === "EXTBR(1)" ||
          element.userCode === "EXTBR(1.5)" ||
          element.userCode === "EXTBR(2)" ||
          element.userCode === "EXTBR(2.5)" ||
          element.userCode === "EXTBR(3)" ||
          (element.userCode === "EXTBR(3.5)" &&
            !specialFeatures.includes("EXTENDED BOT RL"))
        ) {
          specialFeatures.push("EXTENDED BOT RL");
        }
      }
    } else {
      specialFeatures = [
        "FINISH",
        "DOOR ORIENTATION",
        "CUSTOM DEPTH",
        "LINE",
        "MATCHING SIDES",
        "SPECIES",
        "FINISH OPTION",
      ];
    }
    if (!featuresMap.has(item.featureId)) {
      if (specialFeatures.includes(item.featureName)) {
        pftrIsIdentityRelevant = true;
      } else {
        pftrIsIdentityRelevant = item.pftrIsIdentityRelevant;
      }
      featuresMap.set(item.featureId, {
        pdId: pdID,
        olnId: olnId || 0,
        featureId: item.featureId,
        featureName: item.featureName,
        featureDescription: item.featureDescription,
        featureType: item.featureType,
        featureSequence: item.featureSequence,
        ftrIsCalculated: item.ftrIsCalculated,
        ftrSetOption: item.ftrSetOption,
        ftrHideIf: item.ftrHideIf,
        pftrIsIdentityRelevant: pftrIsIdentityRelevant,
        ftrSetOptionOverride: item.ftrSetOptionOverride,
        ftrID: item.featureId,
        clID: product.clID, //from de product line
        optoID: 0,

        olosID: item.optionDefault === true ? 1 : 4,

        clvVerNo: product.clvVerNo, //from de product line
        optID: item.optionId,
        olnoValue: "",
        olnoEngValue: item.optionEngValueDef, //from de product line
        olnoFeatureHidden: false,
        olnoIsEditable: true,
        selectedOptionId: null,
        options: [],
      });
    }

    const feature = featuresMap.get(item.featureId)!;

    if (!feature.options.some((opt) => opt.optionId === item.optionId)) {
      feature.olnoEngValue = item.optionEngValueDef;
      feature.options.push({
        pdId: pdID || 0,
        olnId: olnId || 0,
        optionId: item.optionId,
        optionCode: item.optionCode,
        optionDescription: item.optionDescription,
        optionDefault: item.optionDefault,
        optionSequence: item.optionSequence,
        optionEngValueDef: item.optionEngValueDef,
        optionAttributes: item.optionAttributes,
        optionCalculation: item.optionCalculation,
        mxIDHideIf: item.mxIDHideIf,
        moIDHideIf: item.moIDHideIf,
        disabled: false,
      });
    }

    msOption = msOption;
    cdOption = cdOption.replace(/["\s]/g, "");
    // Convert fractions to decimals
    const fractionMatch = cdOption.match(/(\d+)\s*(\d+)\/(\d+)/);
    if (fractionMatch) {
      const whole = parseInt(fractionMatch[1]);
      const numerator = parseInt(fractionMatch[2]);
      const denominator = parseInt(fractionMatch[3]);
      cdOption = (whole + numerator / denominator).toString();
    } else {
      // If no fraction, just parse as number
      const numericValue = parseFloat(cdOption);
      if (!isNaN(numericValue)) {
        cdOption = numericValue.toString();
      }
    }

    fOption = fOption;
    let optionId = 0;
    let featureValue = "";

    if (item.optionDefault && !feature.selectedOptionId) {
      if (
        cdOption !== "" &&
        cdOption !== "0" &&
        feature.featureName === "CUSTOM DEPTH"
      ) {
        const availableOption = apiResponse.find(
          (opt) =>
            opt.featureName === "CUSTOM DEPTH" && opt.optionCode === cdOption,
        );

        if (availableOption) {
          feature.selectedOptionId = availableOption.optionId;
          feature.olnoValue = availableOption.optionCode;
          feature.optoID = 4; //User Specified
          feature.olosID = 1;
          feature.optID = availableOption.optionId;
        }
      } else if (feature.featureName === "DOOR ORIENTATION") {
        const availableOption = apiResponse.find(
          (opt) =>
            opt.featureName === "DOOR ORIENTATION" &&
            opt.optionCode === msOption.toUpperCase(),
        );

        if (availableOption) {
          feature.selectedOptionId = availableOption.optionId;

          feature.olnoValue = availableOption.optionCode;
          feature.optoID = 4; //User Specified
          feature.olosID = 1;
          feature.optID = availableOption.optionId;
        }
      } else if (
        itemOptions.length > 0 &&
        feature.featureName === "DROP FRAME"
      ) {
        for (let i = 0; i < itemOptions.length; i++) {
          const element = itemOptions[i];

          if (element.userCode === "DRPFRML") {
            optionId = 326;
            featureValue = element.optionCode;
          }
          if (element.userCode === "DRPFRMR") {
            optionId = 327;
            featureValue = element.optionCode;
          }
          if (element.userCode === "DRPFRMB") {
            optionId = 325;
            featureValue = element.optionCode;
          }
        }
        feature.selectedOptionId = optionId;
        feature.olnoValue = featureValue;
        feature.olosID = 1;
        feature.optoID = 4; //User Specified
        feature.optID = optionId;
      } else if (
        itemOptions.length > 0 &&
        feature.featureName === "EXTEND STILE R"
      ) {
        for (let i = 0; i < itemOptions.length; i++) {
          const element = itemOptions[i];

          if (element.userCode === "ESR(0.5)") {
            optionId = 344;
            featureValue = element.optionCode;
          }
          if (element.userCode === "ESR(1.5)") {
            optionId = 345;
            featureValue = element.optionCode;
          }
          if (element.userCode === "ESR(3)") {
            optionId = 352;
            featureValue = element.optionCode;
          }
        }
        feature.selectedOptionId = optionId;
        feature.olnoValue = featureValue;
        feature.optoID = 4; //User Specified
        feature.olosID = 1;
        feature.optID = optionId;
      } else if (
        itemOptions.length > 0 &&
        feature.featureName === "EXTEND STILE L"
      ) {
        for (let i = 0; i < itemOptions.length; i++) {
          const element = itemOptions[i];

          if (element.userCode === "ESL(0.5)") {
            optionId = 344;
            featureValue = element.optionCode;
          }
          if (element.userCode === "ESL(1.5)") {
            optionId = 345;
            featureValue = element.optionCode;
          }
          if (element.userCode === "ESL(3)") {
            optionId = 352;
            featureValue = element.optionCode;
          }
        }
        feature.selectedOptionId = optionId;
        feature.olnoValue = featureValue;
        feature.optoID = 4; //User Specified
        feature.olosID = 1;
        feature.optID = optionId;
      } else {
        feature.selectedOptionId = item.optionId;
        feature.olnoValue = item.optionCode;
        feature.olosID = item.optionDefault === true ? 1 : 4;
        feature.optID = item.optionId;
        feature.optoID = 4; //User Specified
      }
    } else {
      if (fOption != "" && feature.featureName === "MATCHING SIDES") {
        if (fOption === "U-U") {
          //U-U = NO OPTION
          fOption = "NO OPTION";
        }
        if (fOption === "F-F") {
          //F-F = BOTH MATCHING PAPER SIDE
          fOption = "MCHPPRB";
        }
        if (fOption === "U-F") {
          //U-F = RIGHT MATCHING PAPER SIDE
          fOption = "MCHPPRR";
        }
        if (fOption === "F-U") {
          //F-U = LEFT MATCHING PAPER SIDE
          fOption = "MCHPPRL";
        }
        const availableOption = apiResponse.find(
          (opt) =>
            opt.featureName === "MATCHING SIDES" && opt.optionCode === fOption,
        );

        if (availableOption) {
          feature.selectedOptionId = availableOption.optionId;
          feature.olnoValue = availableOption.optionCode;
          feature.olosID = 1;
          feature.optID = availableOption.optionId;
          feature.optoID = 4; //User Specified
        }
      }
    }

    //adding option from edit line item
    const editOption = itemOptions.find(
      (opt) => opt.ftrId === feature.featureId && opt.olnId === feature.olnId,
    );
    if (editOption) {
      const availableOption = apiResponse.find(
        (opt) => opt.optionId === editOption.optId,
      );

      if (availableOption) {
        feature.selectedOptionId = editOption.optId;
        feature.olnoValue = availableOption.optionCode;
        feature.olosID = 1;
        feature.optID = editOption.optId;
        feature.optoID = 4; //User Specified
      }
    }
  });

  const featuresArray = Array.from(featuresMap.values());
  featuresArray.sort((a, b) => a.featureSequence - b.featureSequence);

  featuresArray.forEach((feature) => {
    feature.options.sort((a, b) => a.optionSequence - b.optionSequence);
  });

  const relevantFeatures = featuresArray.filter(
    (f) => f.pftrIsIdentityRelevant,
  );

  if (relevantFeatures.length > 0) {
    await featureOptionAvailability(relevantFeatures);
  }

  featuresArray.forEach((feature) => {
    const disabledCount = feature.options.filter((o) => o.disabled).length;
    if (disabledCount > 0) {
    }
  });

  return featuresArray;
};

const loadProductOptions = async (
  product: any,
  pdID: number | undefined,
  olnId: number | undefined,
  pdvVerNo: number,
  effectiveDate: string,
  productCode: string = "AD30",
  productVersionGroupCode: string = "Apoth",
  msOption: string,
  cdOption: string,
  fOption: string,
  itemOptions: any[],
) => {
  try {
    const response = await proxy?.$axios.get(
      "/SalesOrders/products/getOptions",
      {
        headers: { pdID, pdvVerNo, effectiveDate },
      },
    );

    const data = response?.data ?? [];

    const processedOptions = await processApiOptions(
      product,
      pdID || 0,
      olnId || 0,
      data,
      msOption,
      cdOption,
      fOption,
      itemOptions,
    );

    return recalculateOptions(
      processedOptions,
      productCode,
      productVersionGroupCode,
    );
  } catch (error) {
    return [];
  }
};

const clearTable = () => {
  Swal.fire({
    title: "Are you sure?",
    text: "This will remove all line items from the product line table.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, clear it!",
  }).then((result: any) => {
    if (result.value) {
      lineItems.value = [];
      subTotal.value = 0;
      totalDiscount.value = 0;
      recalculateLineNumbers();
      Swal.fire("Cleared!", "The line items have been removed.", "success");
    }
  });
};
const importOrder = async () => {
  try {
    const validOptions = lineItems.value
      .flatMap((item) => item.options || [])
      .filter(
        (opt) => opt.pftrIsIdentityRelevant && opt.selectedOptionId === null,
      );

    const validLines = lineItems.value.filter((item) => item.ltpID != 4);
    const duplicateLinesNo = lineItems.value
      .map((item) => item.olnLineNo)
      .filter((value, index, self) => self.indexOf(value) !== index);
    if (duplicateLinesNo.length > 0) {
      sweetAlert(
        `Duplicate olnLineNo numbers found: ${[
          ...new Set(duplicateLinesNo),
        ].join(
          ", ",
        )}. Please ensure all line items have unique outline numbers before saving.`,
        "error",
      );
      return;
    }
    if (validLines.length == 0) {
      sweetAlert(
        "No line product items available to import. Please add line product items before importing the order.",
        "error",
      );
      return;
    }

    if (validOptions.length > 0) {
      sweetAlert(
        "Some line items have invalid or incomplete options. Please review and correct them before saving.",
        "error",
      );
      return;
    } else {
      // sweetAlert(
      //   "All line items have valid options. Proceeding to submit the order.",
      //   "success"
      // );
      if (form.ordId != 0) {
        await confirmImportOrder(form.ordId);
      } else {
        sweetAlert(
          "Order ID is invalid. Cannot proceed with saving the order.",
          "error",
        );
      }
    }
  } catch (error) {}
};

const cancelOrder = (bvModalEvent: any) => {
  bvModalEvent.preventDefault();
  if (someThingChanged.value) {
    Swal.fire({
      title: "Are you sure?",
      text: "This will discard all changes made to the line items.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, discard changes!",
    }).then((result: any) => {
      if (result.value) {
        largeModal.value = false;
        resetTsv.value = true;
        someThingChanged.value = false;
        tsvFileNotCompatible.value = false;
        totalDiscount.value = 0;
        subTotal.value = 0;
        total.value = 0;
      }
    });
  } else {
    largeModal.value = false;
    resetTsv.value = true;
    tsvFileNotCompatible.value = false;
    totalDiscount.value = 0;
    subTotal.value = 0;
    total.value = 0;
  }
};

//Lines END
//variable to validade the rules
const v = useVuelidate(vuelidateRules, form);

const loadChart = async () => {
  try {
    loading.value = true;
    chartConfig.value = await getDistributedColumnChart({
      StartDate: startDate.value,
      EndDate: endDate.value,
    });
    loading.value = false;
  } catch (error: any) {
    //any error
    loading.value = false;
    if (error.code === "ERR_NETWORK") {
      //ERR_NETWORK error show
      sweetAlert("There is no connection to the server.", "error");
    } else if (error.code === "ERR_BAD_REQUEST") {
      //ERR_BAD_REQUEST error show
      sweetAlert(
        error.response?.data?.message ||
          error.response?.data?.title ||
          "Unknown error",
        "error",
      );
    } else {
      //any else error shoe datails from api
      sweetAlert(error.response.data.detail, "error");
    }
  }
};

onMounted(async () => {
  loadChart();

  loadNewData();
  fixTopRowParentIds();
});

// keep local <-> pagination in sync
watch(startDate, (val) => {
  paginationStartDate.value = val || null;
  newPaginationStartDate.value = val || null;
});
watch(endDate, (val) => {
  paginationEndDate.value = val || null;
  newPaginationEndDate.value = val || null;
});

watch([startDate, endDate], () => {
  loadChart();
  loadNewData();
});

watch(tsvArea, (val) => {
  if (val === "0") {
    areaDesc.value = "";
    return;
  }
  areaDesc.value = areas.value.find((area) => area.value == val)?.text || "";
});

watch(tsvArea, (val) => {
  if (val === "0") {
    areaDesc.value = "";
    return;
  }
  areaDesc.value = areas.value.find((area) => area.value == val)?.text || "";
});

const submitted = () => {
  if (mode.value == "create") {
    store();
  }
  if (mode.value == "update") {
    store();
  }
};
watch(
  [form, lineItems],
  () => {
    if (initialState.value) {
      const currentState = JSON.stringify({
        form: toRaw(form),
        lineItems: toRaw(lineItems.value),
      });
      someThingChanged.value = currentState !== initialState.value;
    }
  },
  { deep: true },
);

//function to open modal for data and show create or update mode
const openModel = async (getModemode: string) => {
  mode.value = getModemode;
  resetTsv.value = false;
  someThingChanged.value = false;
  lineItems.value = [];
  processedItems.value = [];
  fixTopRowParentIds();
  recalculateLineNumbers();
  addproductLoading.value = false;
  selectedTopRowId.value = 0;

  if (getModemode == "create") {
    Object.assign(form, initialForm);
    v.value.$reset();
    await getCreateFormData();
  } else {
    createFormData.value = null;
  }

  nextTick(() => {
    initialState.value = JSON.stringify({
      form: toRaw(form),
      lineItems: toRaw(lineItems.value),
    });
    someThingChanged.value = false;
  });

  largeModal.value = true;
};

//get all info for create form
const getCreateFormData = async () => {
  try {
    const authStore = useAuthStore();
    const userID = JSON.parse(authStore.user ?? "{}").userID;
    const response = await proxy?.$axios.get("/SalesOrders/create/" + userID);
    const fullName = JSON.parse(authStore.user ?? "{}").fullName;

    createFormData.value = response?.data ?? [];
    form.UserId = userID;
    form.ordCreatedBy = "WEBDEALER/" + fullName;
    form.venId = createFormData.value?.customer[0].venID;
    form.venCompanyName = createFormData.value?.customer[0].venCompanyName;
    form.taxId = createFormData.value?.customer[0].taxID;
    form.txcDescription = createFormData.value?.customer[0].txcLocationCode;
    form.payId = createFormData.value?.customer[0].payID;
    form.curId = createFormData.value?.customer[0].curID;
    form.maId = createFormData.value?.customer[0].maID;
    form.shmIDDefault = createFormData.value?.customer[0].shmIDDefault;
    form.venIdCarrier = 78;
    form.shpzId = createFormData.value?.customer[0].shpzID;
    form.ShpzCode = createFormData.value?.customer[0].shpzCode;
    form.addId = [];
    form.addId.push(createFormData.value?.customerAddress[0].addID ?? []);
    form.addId.push(createFormData.value?.customerAddress[1].addID ?? []);

    form.addLocationName =
      createFormData.value?.customerAddress[0].addLocationName;
    form.addLocationNameExt =
      createFormData.value?.customerAddress[0].addLocationNameExt;
    form.shipToAddress = createFormData.value?.customerAddress[0].shipAddress;

    form.addLocationName1 =
      createFormData.value?.customerAddress[1].addLocationName;
    form.addLocationNameExt1 =
      createFormData.value?.customerAddress[1].addLocationNameExt;
    form.billToAddress = createFormData.value?.customerAddress[1].shipAddress;

    areas.value = createFormData.value?.areas ?? [];
  } catch (error: any) {
    if (error.code === "ERR_NETWORK") {
      errorMessage.value = "There is no connection to the server.";
    } else {
      errorMessage.value =
        "An error occurred while loading the data. Please try again later.";
    }
  }
};

//store
const store = async () => {
  //run the validations
  const validate = await v.value.$validate();
  //validate = true go
  if (validate) {
    try {
      //check if any line item has invalid options
      const validOptions = lineItems.value
        .flatMap((item) => item.options || [])
        .filter(
          (opt) =>
            opt.pftrIsIdentityRelevant &&
            (opt.selectedOptionId === null || opt.selectedOptionId === 0),
        );

      if (validOptions.length > 0) {
        sweetAlert(
          "Some line items have invalid or incomplete options. Please review and correct them before saving.",
          "error",
        );
        return;
      } else {
        //show spinner
        postData.value = true;
        form.lineItems = lineItems.value;
        //send request to api endpont
        const response = await proxy?.$axios.post("/SalesOrders/store", form);

        sweetAlert("Saved successfully!", "success");
        postData.value = false;
        form.ordId = response?.data?.ordId;
        form.ordOrderNo = response?.data?.ordOrderNo;
        form.ordPONumber = response?.data?.ordPONumber;
        loadChart();
        loadNewData();
        someThingChanged.value = false; //reset the flag

        nextTick(() => {
          initialState.value = JSON.stringify({
            form: toRaw(form),
            lineItems: toRaw(lineItems.value),
          });
          someThingChanged.value = false;
        });
      }
    } catch (error: any) {
      //any error
      postData.value = false;
      if (error.code === "ERR_NETWORK") {
        //ERR_NETWORK error show
        sweetAlert("There is no connection to the server.", "error");
      } else if (error.code === "ERR_BAD_REQUEST") {
        //ERR_BAD_REQUEST error show
        sweetAlert(
          error.response?.data?.message ||
            error.response?.data?.title ||
            "Unknown error",
          "error",
        );
      } else {
        //any else error shoe datails from api
        sweetAlert(error.response.data.detail, "error");
      }
    }
  } else {
    //validation failed
    sweetAlert("Please correct the errors in the form.", "error");
  }
};

//Data Interface
interface Data {
  ordID: number;
  ordPriority: number;
  ordPriorityDescription: string;
  ordRush: number;
  ordOrderNo: number;
  ordDescription: string;
  ordOrderDate: string;
  ordCustOrderDate: Date;
  ordCustRequestDate: Date;
  ordSchedShipDate: Date;
  otpCode: string;
  sttValue: number;
  sttDescription: string;
  venCode: string;
  txcLocationCode: string;
  payCode: string;
  venID: number;
  maCode: string;
  venCompanyName: string;
  curCode: string;
  ordPriceDate: Date;
  billLocationCode: string;
  shipAddress1: string;
  shipCity: string;
  shipState: string;
  shipZip: string;
  shipCountry: string;
}

const data = async ({
  startDate,
  endDate,
  sttValue,
  pageNumber,
  pageSize,
  sortColumn,
}: {
  startDate?: string | null;
  endDate?: string | null;
  sttValue?: number | null;
  pageNumber: number;
  pageSize: number;
  sortColumn?: string | null;
}) => {
  const authStore = useAuthStore();
  const expiration = JSON.parse(authStore.user ?? "{}").expiration;
  const currentUser = JSON.parse(authStore.user ?? "{}");
  const userID = currentUser?.userID;

  loadingData.value = true;
  const response = await proxy?.$axios.get("/SalesOrders", {
    params: {
      userId: userID,
      startDate: startDate,
      endDate: endDate,
      sttValue,
      pageNumber,
      pageSize,
      sortColumn,
    },
  });
  loadingData.value = false;
  return {
    data: response?.data.data as Data[],
    totalCount: response?.data.totalCount as number,
    unfilteredTotalCount: response?.data.unfilteredTotalCount as number,
  };
};

//New sales order data fetch function
const dataNew = async ({
  startDate,
  endDate,
  sttValue,
  pageNumber,
  pageSize,
  sortColumn,
}: {
  startDate?: string | null;
  endDate?: string | null;
  sttValue?: number | null;
  pageNumber: number;
  pageSize: number;
  sortColumn?: string | null;
}) => {
  const authStore = useAuthStore();
  const currentUser = JSON.parse(authStore.user ?? "{}");
  const userID = currentUser?.userID;
  loadingData.value = true;
  const response = await proxy?.$axios.get("/SalesOrders/new", {
    params: {
      userId: userID,
      startDate: startDate,
      endDate: endDate,
      sttValue,
      pageNumber,
      pageSize,
      sortColumn,
    },
  });
  loadingData.value = false;
  return {
    data: response?.data.data as Data[],
    totalCount: response?.data.totalCount as number,
    unfilteredTotalCount: response?.data.unfilteredTotalCount as number,
  };
};

const {
  items: Orders,
  pageNumber,
  options,
  pageSize,
  totalPages,
  search,
  totalCount,
  unfilteredTotalCount,
  errorMessage,
  showingTo,
  showingFrom,
  changePage,
  loadData,
  startDate: paginationStartDate,
  endDate: paginationEndDate,
} = usePagination({ fetchFn: data });

//new sales order
const {
  items: NewOrders,
  pageNumber: newPageNumber,
  options: newOptions,
  pageSize: newPageSize,
  totalPages: newTotalPages,
  search: newSearch,
  totalCount: newTotalCount,
  unfilteredTotalCount: newUnfilteredTotalCount,
  errorMessage: newErrorMessage,
  showingTo: newShowingTo,
  showingFrom: newShowingFrom,
  changePage: newChangePage,
  loadData: loadNewData,
  startDate: newPaginationStartDate,
  endDate: newPaginationEndDate,
} = usePagination({ fetchFn: dataNew });

const largeModal = ref(false);

onMounted(() => {
  const cancelButton = document.querySelector(".sweetalert-params");
  if (cancelButton) {
    cancelButton.addEventListener("click", function () {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        customClass: {
          confirmButton: "btn btn-primary me-2 mt-2",
          cancelButton: "btn btn-danger mt-2",
        },
        buttonsStyling: false,
        showCloseButton: true,
      }).then(function (result: any) {
        if (result.value) {
          Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
            customClass: {
              confirmButton: "btn btn-primary mt-2",
            },
            buttonsStyling: false,
          });
        } else if (
          // Read more about handling dismissals
          result.dismiss === Swal.DismissReason.cancel
        ) {
          Swal.fire({
            title: "Cancelled",
            text: "Your imaginary file is safe :)",
            icon: "error",
            customClass: {
              confirmButton: "btn btn-primary mt-2",
            },
            buttonsStyling: false,
          });
        }
      });
    });
  }
});

function sweetAlert(message: any, icon: any) {
  Swal.fire({
    text: message,
    icon: icon,
    buttonsStyling: false,
    confirmButtonText: "Ok",
    customClass: {
      confirmButton: "btn btn-primary",
    },
  });
}

const edit = async (ordId: number) => {
  mode.value = "update";
  loadingRowId.value = ordId;
  someThingChanged.value = false;
  lineItems.value = [];
  processedItems.value = [];
  fixTopRowParentIds();
  recalculateLineNumbers();
  addproductLoading.value = false;
  selectedTopRowId.value = 0;
  v.value.$reset();

  try {
    resetTsv.value = false;
    await getCreateFormData();
    const response = await proxy?.$axios.get("/SalesOrders/edit/" + ordId);

    const orderData = response?.data.order[0] ?? [];

    form.ordId = orderData.ordId;
    form.ordPriority = orderData.ordPriority;
    form.ordPriorityDescription = orderData.ordPriorityDescription;
    form.ordRush = orderData.ordRush;
    form.venId = orderData.venId;
    form.pltId = orderData.pltId;
    form.otpId = orderData.otpId;
    form.payId = orderData.payId;
    form.curId = orderData.curId;
    form.taxId = orderData.taxId;
    form.sttValue = orderData.sttValue;
    form.shmIDDefault = orderData.shmIDDefault;
    form.venIdCarrier = orderData.venIdCarrier;
    form.maId = orderData.maId;
    form.btId = orderData.btId;
    form.shpzId = orderData.shpzId;
    form.ordOrderNo = orderData.ordOrderNo;
    form.ordPONumber = orderData.ordPONumber;
    form.ordDescription = orderData.ordDescription;
    form.ordOrderDate = orderData.ordOrderDate;
    form.ordCustOrderDate = orderData.ordCustOrderDate;
    form.ordCustRequestDate = orderData.ordCustRequestDate;
    form.ordSchedShipDate = orderData.ordSchedShipDate;
    form.ordInfoField1 = orderData.ordInfoField1;
    form.ordInfoField2 = orderData.ordInfoField2;
    form.ordInfoField3 = orderData.ordInfoField3;
    form.ordShipInstructions = orderData.ordShipInstructions;
    form.ordCreatedBy = orderData.ordCreatedBy
      ? orderData.ordCreatedBy
      : form.ordCreatedBy;

    //adding lines
    const getLineItems = response?.data.orderLines ?? [];
    const getLineItemsOptions = response?.data.orderLinesOptions ?? [];

    for (const item of getLineItems) {
      let product = [];
      if (item.pdCode !== "") {
        product = await getProductLine(item.pdCode, item.clID);
      }

      if (product[0]?.pdCode != undefined) {
        const pricing = await getProductPricing(
          product[0]?.pdCode,
          product[0]?.clID,
          item.olnpdQuantity,
        );
        const itemToAdd: LineItem = {
          id: item.olnId,
          ordID: form.ordId,
          olnLineNo: item.olnLineNo,
          olnDisplaySequence: item.olnDisplaySequence,
          ltpID: form.ltpID,
          sttID: 11,
          olnOutlineNo: "",
          sysID: Number(product[0]?.sysID) || 0,
          clID: product[0]?.clID,
          clvVerNo: product[0]?.clvVerNo,
          pdID: product[0]?.pdID,
          pdvVerNo: product[0]?.pdvVerNo,
          olnpdQuantity: parseInt(item.olnpdQuantity) || 1,
          olnpdNetPrice: item.olnpdNetPrice,
          olnpdNetPriceBase: item.olnpdNetPriceBase,
          parentId: item.olnParentId || undefined,
          olnpdEngModel: "",
          bomtID: product.bomtID,
          topDescription: "",
          olnDescription: product[0]?.pdvDescription,
          productDescription:
            product[0]?.pdCode + " - " + product[0]?.pdvDescription,
          pdCode: product[0]?.pdCode,
          extendedPrice: item.extendedPrice,
          options: [],
          pricing: pricing,
        };

        const productCode = product[0]?.pdCode;
        const productVersionGroupCode = "Apoth";
        const effectiveDate = new Date().toISOString().split("T")[0];

        const options = await loadProductOptions(
          product[0],
          itemToAdd.pdID,
          itemToAdd.id,
          itemToAdd.pdvVerNo || 1,
          effectiveDate,
          productCode,
          productVersionGroupCode,
          "none",
          "",
          "",
          getLineItemsOptions,
        );

        itemToAdd.options = options;
        lineItems.value.push(itemToAdd);

        if (pricing) {
          itemToAdd.pricing = pricing;
          itemToAdd.olnpdNetPrice = pricing.netPrice;
          itemToAdd.olnpdNetPriceBase = pricing.productPrice;
          itemToAdd.extendedPrice =
            pricing.netPrice * (itemToAdd.olnpdQuantity || 1);
          totalDiscount.value +=
            pricing.discount * (itemToAdd.olnpdQuantity || 1);
          subTotal.value +=
            pricing.productPrice * (itemToAdd.olnpdQuantity || 1);
          total.value = subTotal.value - totalDiscount.value;
        }
      } else {
        const itemToAdd: LineItem = {
          id: item.olnId,
          ordID: form.ordId,
          olnLineNo: item.olnLineNo,
          olnDisplaySequence: item.olnDisplaySequence,
          ltpID: 4,
          sttID: 11,
          olnOutlineNo: "",
          sysID: 0,
          clID: 0,
          clvVerNo: 0,
          pdID: 0,
          pdvVerNo: 0,
          olnpdQuantity: parseInt(item.olnpdQuantity) || 1,
          olnpdNetPrice: 0,
          olnpdNetPriceBase: 0,
          parentId: item.olnParentId || undefined,
          olnpdEngModel: "",
          bomtID: 0,
          topDescription: "",
          olnDescription: item.olnShortDesc,
          productDescription: item.olnShortDesc,
          pdCode: "",
          options: [],
        };

        lineItems.value.push(itemToAdd);
      }
    }
    recalculateLineNumbers();

    loadingRowId.value = 0;
    largeModal.value = true;
    nextTick(() => {
      initialState.value = JSON.stringify({
        form: toRaw(form),
        lineItems: toRaw(lineItems.value),
      });
      someThingChanged.value = false;
    });
  } catch (error) {
    loadingRowId.value = 0;
    sweetAlert("An error occurred while trying to edit the order.", "error");
  }
};

const salesOrderDetails = async (ordId: number) => {
  try {
    loadingRowIdDetails.value = ordId;
    await getCreateFormData();
    const response = await proxy?.$axios.get("/SalesOrders/edit/" + ordId);
    const orderData = response?.data ?? [];

    orderDetails.value = orderData ?? [];
    loadingRowIdDetails.value = 0;
    isModalOpen.value = true;
  } catch (error) {
    loadingRowIdDetails.value = 0;
    sweetAlert(
      "An error occurred while trying to load the order details.",
      "error",
    );
  }
};

const sendImportOrder = async (ordId: number) => {
  try {
    postDataImportOrder.value = true;
    const response = await proxy?.$axios.get("/SalesOrders/import/", {
      params: { ordId: ordId, userId: form.UserId },
    });

    sweetAlert("Order imported successfully!", "success");
    postDataImportOrder.value = false;
    largeModal.value = false;
    await loadChart();
    await loadNewData();
  } catch (error: any) {
    postDataImportOrder.value = false;
    if (error.code === "ERR_NETWORK") {
      sweetAlert("There is no connection to the server.", "error");
    } else if (error.code === "ERR_BAD_REQUEST") {
      sweetAlert(
        error.response?.data?.message ||
          error.response?.data?.title ||
          "Unknown error",
        "error",
      );
    } else {
      sweetAlert(error.response.data.details, "error");
    }
  }
};
const confirmImportOrder = (ordId: number) => {
  Swal.fire({
    title: "Are you sure?",
    text: "Please make sure all line items and options are correct before importing the order. This action cannot be undone. After importing, you will not be able to make further changes to the order.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, import it!",
    cancelButtonText: "No, cancel!",
    customClass: {
      confirmButton: "btn btn-primary me-2 mt-2",
      cancelButton: "btn btn-dark mt-2",
    },
    buttonsStyling: false,
    showCloseButton: true,
  }).then(function (result: any) {
    if (result.value) {
      sendImportOrder(ordId);
    } else if (
      // Read more about handling dismissals
      result.dismiss === Swal.DismissReason.cancel
    ) {
    }
  });
};

//group status
const groupMap: Record<number, string> = {
  1100: "IMPORTED",
  1010: "IMPORTED",
  1250: "IN PROCESSING",
  1300: "IN PROCESSING",
  1350: "IN PROCESSING",
  1400: "IN PROCESSING",
  1500: "IN PROCESSING",
  1550: "IN PROCESSING",
  1600: "IN PRODUCTION",
  1800: "SHIPPED",
  1900: "SHIPPED",
};

const getIcon = (status: number) => {
  if (!status) return "badge-soft-secondary";

  const statusLower = status;
  if ([1010, 1100].includes(statusLower)) {
    return "ti ti-check mx-1";
  }
  if ([1250, 1400, 1500, 1550].includes(statusLower)) {
    return "ti ti-progress-check mx-1 ";
  }
  if (statusLower === 1600) {
    return "ti ti-loader rotating-icon mx-1 ";
  }
  if ([1800, 1900].includes(statusLower)) {
    return "ti ti-truck mx-1";
  }
  return "info";
};

const colorClass = (status: number) => {
  if (!status) return "badge-soft-primary";

  const statusLower = status;
  if ([1010, 1100].includes(statusLower)) {
    return "badge-soft-warning";
  }
  if ([1250, 1300, 1400, 1500, 1550].includes(statusLower)) {
    return "badge-soft-info";
  }
  if (statusLower === 1600) {
    return "badge-soft-primary";
  }
  if ([1800, 1900].includes(statusLower)) {
    return "badge-soft-success";
  }
};

const removeColumns = (data: any[], columnsToRemove: string[]) => {
  return data.map((row) => {
    const newRow = { ...row };
    columnsToRemove.forEach((col) => delete newRow[col]);
    return newRow;
  });
};

const transformData = (data: any[], type: number) => {
  if (type === 1) {
    return data.map((row) => ({
      ...row,
      sttDescription:
        row.sttValue === 2000
          ? "Imported"
          : row.sttValue === 1100
            ? "Saved"
            : row.sttValue === 1999
              ? "Import Failed"
              : row.sttValue === 1888
                ? "In progress"
                : "Unknown",
      insgsttValue: groupMap[row.insgsttValue] || "Unknown",
      // status: row.status === 1 ? "Activo" : "Inactivo",
      // createdAt: new Date(row.createdAt).toLocaleDateString(),
      // fullName: `${row.firstName} ${row.lastName}`,
    }));
  } else {
    return data.map((row) => ({
      ...row,
      sttDescription: groupMap[row.sttValue] || "Unknown",
      // status: row.status === 1 ? "Activo" : "Inactivo",
      // createdAt: new Date(row.createdAt).toLocaleDateString(),
      // fullName: `${row.firstName} ${row.lastName}`,
    }));
  }
};

const exportToExcel = async (tableData: any[], type: number) => {
  const filtered = removeColumns(tableData, [
    "totalCount",
    "unfilteredTotalCount",
    "payCode",
    "venID",
    "venCode",
    "maCode",
    "ordSchedShipDate",
    "otpCode",
  ]);
  const transformed = transformData(filtered, type);

  // Create a new workbook and worksheet
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Data");

  // Get column headers from the first row of data
  if (transformed.length > 0) {
    const headers = Object.keys(transformed[0]);
    worksheet.columns = headers.map((header) => ({
      header: header,
      key: header,
      width: 15,
    }));

    // Add rows
    transformed.forEach((row) => {
      worksheet.addRow(row);
    });

    // Style the header row
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFE0E0E0" },
    };
  }

  // Generate Excel file
  const buffer = await workbook.xlsx.writeBuffer();
  const file = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  let today = new Date();
  const date =
    today.getFullYear() + "-" + (today.getMonth() + 1) + "-" + today.getDate();
  saveAs(file, `SaleOrderExport_${date}.xlsx`);
};

const exportToExcelAll = async () => {
  try {
    loadingExport.value = true;
    const authStore = useAuthStore();
    const currentUser = JSON.parse(authStore.user ?? "{}");
    const userID = currentUser?.userID;
    const response = await proxy?.$axios.get("/SalesOrders/new", {
      params: {
        userId: userID,
        startDate: null,
        endDate: null,
        sttValue: null,
        pageNumber: null,
        pageSize: 10000,
        sortColumn: null,
      },
    });
    const data = response?.data.data as Data[];
    exportToExcel(data, 1);
    loadingExport.value = false;
  } catch (error) {
    loadingExport.value = false;
    sweetAlert("An error occurred while exporting the data", "error");
  }
};

const isImportDisabled = computed(
  () =>
    someThingChanged.value ||
    v.value.ordId.$model === 0 ||
    !lineItems.value.length ||
    form.sttValue === 2000,
);

const viewProductionStatus = async (ordId: number) => {
  try {
    await getCreateFormData();
    const response = await proxy?.$axios.get("/SalesOrders/edit/" + ordId);
    const orderData = response?.data ?? [];
    orderDetails.value = orderData ?? [];

    const responseStatus = await proxy?.$axios.get("/SalesOrders/statuses/", {
      params: { ordId: orderData.insightOrderStatus[0]?.ordId },
    });
    orderStatus.value = responseStatus?.data ?? [];
    isModalOpenStatus.value = true;
  } catch (error) {
    //loadingRowIdDetails.value = 0;
    sweetAlert(
      "An error occurred while trying to load the production status details.",
      "error",
    );
  }
};

const getProgress = (status: number) => {
  if (!status) return 0;

  if (status >= 1100 && status < 1010) {
    return 10;
  }
  if (status >= 1010 && status < 1600) {
    return 30;
  }
  if (status === 1600) {
    return 60;
  }
  if (status >= 1800 && status <= 1900) {
    return 100;
  }
};

const openGlobalOptions = () => {
  isGlobalOptionsOpen.value = true;
};
</script>
