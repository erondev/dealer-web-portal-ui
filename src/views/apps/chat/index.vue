<template>
  <VerticalLayout>
    <PageTitle title="Chat" subtitle="Apps"/>

    <div class="card">
      <div class="chat d-flex">
        <b-offcanvas size="xxl" placement="start" id="contact-list" no-header body-class="p-0">
          <ContactList/>
        </b-offcanvas>

        <div class="d-md-block d-none">
          <ContactList/>
        </div>

        <ChatArea/>
      </div>
    </div>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import ContactList from "@/views/apps/chat/components/ContactList.vue";
import ChatArea from "@/views/apps/chat/components/ChatArea.vue";
</script>