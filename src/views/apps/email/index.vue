<template>
  <VerticalLayout>
    <PageTitle title="Inbox" subtitle="Apps"/>

    <b-card no-body>
      <div class="d-flex">
        <div class="email-sidebar">
          <b-offcanvas size="xxl" placement="start" id="email-sidebar" no-header>
            <EmailSidebar/>
          </b-offcanvas>

          <div class="d-md-block d-none">
            <EmailSidebar/>
          </div>
        </div>

        <div class="flex-grow-1 card rounded-0 shadow-none mb-0">
          <div class="border-start border-light h-100">
            <b-card-body class="py-2">
              <div class="d-flex align-items-center gap-2">
                <b-button variant="light" class="d-xxl-none d-flex p-1" v-b-toggle="'email-sidebar'">
                  <i class="ti ti-menu-2 fs-17"></i>
                </b-button>

                <b-form-checkbox/>

                <div class="d-flex align-items-center">
                  <button type="button"
                          class="btn btn-sm btn-icon btn-ghost-light text-dark rounded-circle"
                          v-b-tooltip.top="'<span class=\'fs-12\'>Mark as read</span>'">
                    <i class="ti ti-mail-opened fs-18"></i>
                  </button>

                  <button type="button"
                          class="btn btn-sm btn-icon btn-ghost-light text-dark rounded-circle"
                          v-b-tooltip.top="'<span class=\'fs-12\'>Archive</span>'">
                    <i class="ti ti-archive fs-18"></i>
                  </button>

                  <button type="button"
                          class="btn btn-sm btn-icon btn-ghost-light text-dark rounded-circle"
                          v-b-tooltip.top="'<span class=\'fs-12\'>Delete</span>'">
                    <i class="ti ti-trash fs-18"></i>
                  </button>

                  <button type="button"
                          class="btn btn-icon btn-sm btn-ghost-light text-dark rounded-circle"
                          v-b-tooltip.top="'<span class=\'fs-12\'>Report spam</span>'">
                    <i class="ti ti-info-hexagon fs-18"></i>
                  </button>
                </div>

                <div class="ms-auto d-xl-flex d-none">
                  <div class="app-search">
                    <b-form-input type="text" class="rounded-pill"
                                  placeholder="Search mail..."/>
                    <i class="ti ti-mail-search fs-18 app-search-icon text-muted"></i>
                  </div>
                </div>
              </div>
            </b-card-body>

            <div class="border-top border-light">
              <b-table-simple hover responsive class="mail-list mb-0">
                <b-tbody>

                  <b-tr v-for="(email,idx) in emails" :key="idx" class="position-relative">
                    <b-td class="ps-3">
                      <b-form-checkbox class="position-relative z-2" type="checkbox"/>
                    </b-td>

                    <b-td>
                      <button v-if="email.isStared" class="btn p-0 text-warning fs-16 flex-shrink-0"><i
                          class="ti ti-star-filled"></i></button>
                      <button v-else class="btn p-0 text-warning fs-16 flex-shrink-0"><i
                          class="ti ti-star"></i></button>
                    </b-td>

                    <b-td>
                      <div class="d-flex align-items-center gap-2">
                        <img :src="email.sender.image" alt="user avatar"
                             class="avatar-md rounded-circle">

                        <h5 class="fs-14 mb-0 fw-medium">
                          <a href="#" class="link-reset text-truncate">{{ email.sender.name }}</a>
                        </h5>
                      </div>
                    </b-td>

                    <b-td>
                      <a role="button" @click="toggleMailDetailModal"
                         class="link-reset text-truncate fs-14 fw-semibold stretched-link">
                        {{ email.subject }}
                      </a>
                    </b-td>

                    <b-td>
                      <div>
                        <span class="fs-14 text-muted text-truncate mb-0">{{ email.message }}</span>
                      </div>
                    </b-td>

                    <b-td>
                      <a href="#" class="link-reset text-truncate text-nowrap">
                        <i v-if="email.attachmentCount" class="ti ti-paperclip"></i> {{ email.attachmentCount }} </a>
                    </b-td>

                    <b-td>
                      <p class="fs-12 text-muted mb-0 text-end text-truncate">
                        {{ email.receivedAt }}
                      </p>
                    </b-td>

                    <b-td class="pe-3">
                      <Icon v-if="email.label === 'client'" icon="solar:bolt-circle-bold-duotone"
                            class="text-danger fs-16 ms-2 align-middle"/>

                      <Icon v-else-if="email.label === 'personal'" icon="solar:bolt-circle-bold-duotone"
                            class="text-success fs-16 ms-2 align-middle"/>

                      <Icon v-else-if="email.label === 'marketing'" icon="solar:bolt-circle-bold-duotone"
                            class="text-info fs-16 ms-2 align-middle"/>

                      <Icon v-else-if="email.label === 'office'" icon="solar:bolt-circle-bold-duotone"
                            class="text-secondary fs-16 ms-2 align-middle"/>
                    </b-td>
                  </b-tr>

                </b-tbody>
              </b-table-simple>
            </div>
          </div>
        </div>
      </div>
    </b-card>

    <!--  Mail Details modal -->
    <b-modal v-model="isMailDetailModalOpen" id="email-details-modal" size="lg"
             header-class="d-flex flex-wrap gap-2 align-items-start" footer-class="gap-1 py-2">

      <template v-slot:header>
        <img class="me-2 rounded-circle" :src="avatar2" alt="placeholder image" height="40">
        <div class="flex-grow-1">
          <h6 class="fs-16">Steven Smith</h6>
          <p class="text-muted mb-0">From: jonathan@domain.com</p>
        </div>

        <div>
          <button type="button" class="btn-close" @click="toggleMailDetailModal"></button>
        </div>
      </template>

      <div>
        <h5 class="fs-18">Your elite author Graphic Optimization reward is ready!</h5>

        <hr>

        <p>Hi Coderthemes!</p>
        <p>Clicking ‘Order Service’ on the right-hand side of the above page will present you with
          an order page. This service has the following Briefing Guidelines that will need to be
          filled before placing your order:</p>
        <ol>
          <li>Your design preferences (Color, style, shapes, Fonts, others)</li>
          <li>Tell me, why is your item different?</li>
          <li>Do you want to bring up a specific feature of your item? If yes, please tell me</li>
          <li>Do you have any preference or specific thing you would like to change or improve on
            your item page?
          </li>
          <li>Do you want to include your item's or your provider's logo on the page? if yes,
            please send it to me in vector format (Ai or EPS)
          </li>
          <li>Please provide me with the copy or text to display</li>
        </ol>

        <p>Filling in this form with the above information will ensure that they will be able to
          start work quickly.</p>
        <p>You can complete your order by putting your coupon code into the Promotional code box and
          clicking ‘Apply Coupon’.</p>
        <p><b>Best,</b> <br> Graphic Studio</p>
        <hr>

        <h5 class="mb-3">Attachments</h5>

        <b-row>
          <b-col xl="6">
            <b-card no-body class="mb-1 shadow-none border border-light">
              <div class="p-2">
                <b-row class="align-items-center">
                  <div class="col-auto">
                    <div class="avatar-lg">
                      <span
                          class="avatar-title bg-soft-primary text-primary rounded">
                        .ZIP
                      </span>
                    </div>
                  </div>
                  <b-col class="ps-0">
                    <a href="javascript:void(0);" class="text-muted fw-bold">Osen-admin-design.zip</a>
                    <p class="mb-0">2.3 MB</p>
                  </b-col>
                  <div class="col-auto">
                    <a href="javascript:void(0);"
                       class="btn btn-link btn-lg text-muted">
                      <i class="ti ti-download"></i>
                    </a>
                  </div>
                </b-row>
              </div>
            </b-card>
          </b-col>

          <b-col xl="6">
            <b-card no-body class="mb-1 shadow-none border border-light">
              <div class="p-2">
                <b-row class="align-items-center">
                  <div class="col-auto">
                    <img :src="seller6" class="avatar-lg rounded"
                         alt="file-image">
                  </div>
                  <div class="col ps-0">
                    <a href="javascript:void(0);" class="text-muted fw-bold">Dashboard-design.jpg</a>
                    <p class="mb-0">3.25 MB</p>
                  </div>
                  <div class="col-auto">
                    <a href="javascript:void(0);"
                       class="btn btn-link btn-lg text-muted">
                      <i class="ti ti-download"></i>
                    </a>
                  </div>
                </b-row>
              </div>
            </b-card>
          </b-col>
        </b-row>
      </div>

      <template v-slot:footer>
        <b-button variant="primary" @click="toggleMailDetailModal">
          <i class="align-text-bottom me-1 ti ti-arrow-back-up"></i>
          Reply
        </b-button>
        <b-button variant="primary" @click="toggleMailDetailModal">
          <i class="align-text-bottom me-1 ti ti-arrow-big-right"></i>
          Forward
        </b-button>
      </template>
    </b-modal>


  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import EmailSidebar from "@/views/apps/email/components/EmailSidebar.vue";
import {Icon} from "@iconify/vue";
import {ref} from "vue";
import avatar2 from "@/assets/images/users/avatar-2.jpg"
import seller6 from "@/assets/images/sellers/s-6.svg"
import {emails} from "@/views/apps/email/components/data";

const isMailDetailModalOpen = ref(false)
const toggleMailDetailModal = () => {
  isMailDetailModalOpen.value = !isMailDetailModalOpen.value
}
</script>