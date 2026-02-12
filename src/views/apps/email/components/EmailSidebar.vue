<template>

  <b-card-body>
    <div class="d-flex justify-content-between gap-2 align-items-center mb-2">
      <b-button variant="danger" type="button" class="fw-semibold w-100" @click="toggleComposeModal">Compose</b-button>

      <b-button size="sm" :variant="null" class="btn-icon btn-soft-danger ms-auto d-xl-none"
                v-b-toggle="'email-sidebar'">
        <i class="ti ti-x"></i>
      </b-button>
    </div>

    <div class="email-menu-list d-flex flex-column gap-1">
      <a href="#" class="active">
        <Icon icon="solar:inbox-bold-duotone"
              class="me-2 fs-18 text-muted"/>
        <span>Inbox</span>
        <span class="badge bg-danger-subtle fs-12 text-danger ms-auto">21</span>
      </a>

      <a href="#">
        <Icon icon="solar:map-arrow-right-bold-duotone"
              class="me-2 fs-18 text-muted"/>
        <span>Sent</span>
      </a>

      <a href="#">
        <Icon icon="solar:star-bold-duotone"
              class="me-2 fs-18 text-muted"/>
        <span>Starred</span>
      </a>

      <a href="#">
        <Icon icon="solar:clock-circle-bold-duotone"
              class="me-2 fs-18 text-muted"/>
        <span>Scheduled</span>
      </a>

      <a href="#">
        <Icon icon="solar:clapperboard-edit-bold-duotone"
              class="me-2 fs-18 text-muted"/>
        <span>Draft</span>
      </a>
    </div>
  </b-card-body>

  <b-card-body class="border-top border-light">
    <a role="button" class="btn-link d-flex align-items-center text-muted fw-bold fs-12 text-uppercase my-md-0 my-2"
       v-b-toggle="'other'">Other <i class="ti ti-chevron-down ms-auto"></i>
    </a>

    <b-collapse visible id="other">
      <div class="email-menu-list d-flex flex-column gap-1 mt-2">
        <a href="#">
          <Icon icon="solar:mailbox-bold-duotone"
                class="me-2 fs-18 text-muted"/>
          <span>All Mail</span>
        </a>

        <a href="#">
          <Icon icon="solar:trash-bin-trash-bold-duotone"
                class="me-2 fs-18 text-muted"/>
          <span>Trash</span>
        </a>
        <a href="#">
          <Icon icon="solar:info-square-bold-duotone"
                class="me-2 fs-18 text-muted"/>
          <span>Spam</span>
        </a>
        <a href="#">
          <Icon icon="solar:chat-round-line-bold-duotone"
                class="me-2 fs-18 text-muted"/>
          <span>Chats</span>
        </a>
      </div>
    </b-collapse>
  </b-card-body>

  <div class="card-body border-top border-light">
    <a role="button"
       class="btn-link d-flex align-items-center text-muted fw-bold fs-12 text-uppercase my-md-0 my-2"
       v-b-toggle="'labels'">Labels <i class="ti ti-chevron-down ms-auto"></i></a>
    <b-collapse visible id="labels">
      <div class="email-menu-list d-flex flex-column gap-1 mt-2">
        <a href="#">
          <Icon icon="solar:bolt-circle-bold-duotone"
                class="text-success fs-16 me-2"/>
          <span>Personal</span>
        </a>

        <a href="#">
          <Icon icon="solar:bolt-circle-bold-duotone"
                class="text-danger fs-16 me-2"/>
          <span>Client</span>
        </a>

        <a href="#">
          <Icon icon="solar:bolt-circle-bold-duotone"
                class="text-info fs-16 me-2"/>
          <span>Marketing</span>
        </a>

        <a href="#">
          <Icon icon="solar:bolt-circle-bold-duotone"
                class="text-secondary fs-16 me-2"/>
          <span>Office</span>
        </a>
      </div>
    </b-collapse>
  </div>

  <!-- Mail Compose Modal -->
  <b-modal v-model="isComposeModalOpen" centered size="lg" header-class="py-2" footer-class="py-2">

    <template v-slot:header>
      <h4 class="modal-title" id="email-compose-modalLabel">New Message</h4>
      <button type="button" class="btn-close btn-close-white" @click="toggleComposeModal"></button>
    </template>

    <b-form>
      <FormInput group-class="mb-2" label="To" placeholder="Example@email.com"/>

      <FormInput group-class="mb-2" label="Subject" placeholder="Your subject"/>

      <div>
        <label class="form-label">Message</label>
        <QuillEditor theme="snow" :toolbar="toolbar" style="height: 150px" :content="taskDetail" content-type="html"/>
      </div>
    </b-form>

    <template v-slot:footer>
      <b-button variant="primary" @click="toggleComposeModal">Send Message</b-button>
      <b-button variant="light" @click="toggleComposeModal">Cancel</b-button>
    </template>
  </b-modal>
</template>

<script setup lang="ts">
import {Icon} from "@iconify/vue";

;
import {ref} from "vue";
import FormInput from "@/components/form/FormInput.vue";
import {QuillEditor} from "@vueup/vue-quill";

const isComposeModalOpen = ref(false)
const toggleComposeModal = () => {
  isComposeModalOpen.value = !isComposeModalOpen.value
}


const toolbar = [[{header: [1, 2, false]}],
  ['bold', 'italic', 'underline'],
  ['image', 'code-block'],]

const taskDetail = `<p>Writing something...</p>`
</script>