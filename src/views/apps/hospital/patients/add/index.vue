<template>
  <VerticalLayout>
    <PageTitle title="Add Patients" subtitle="Hospital"/>

    <b-row>
      <b-col lg="7">
        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Basic information</b-card-title>
          </b-card-header>
          <b-card-body>
            <b-row>
              <b-col lg="6">
                <FormInput id="patientFirst" label="Patient First Name" placeholder="Enter First Name"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="patientLast" label="Patient Last Name" placeholder="Enter Last Name"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="email" type="email" label="Email Address" placeholder="Enter Email"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="phoneNumber" type="number" label="Phone Number" placeholder="Enter Number"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FlatPicker id="dob" label="Birth Date" placeholder="dd-mm-yyyy" :options="{dateFormat:'d M, Y'}"
                            class="flatpickr-input"
                            group-class="mb-3"/>
              </b-col>

              <b-col lg="6">
                <ChoicesSelect id="gender" label="Gender" class="my-1 my-md-0 me-sm-3">
                  <option>Male</option>
                  <option>Female</option>
                </ChoicesSelect>
              </b-col>
              <b-col lg="6">
                <FormInput id="age" type="number" label="Age" placeholder="Enter Age"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="weight" type="number" label="Weight" placeholder="Enter Weight"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="height" type="number" label="Height" placeholder="Enter Height"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <ChoicesSelect id="marital-status" label="Marital Status" class="my-1 my-md-0 me-sm-3">
                  <option>Married</option>
                  <option>Unmarried</option>
                </ChoicesSelect>
              </b-col>
              <b-col lg="12">
                <FormTextarea id="address" label="Patient Address" :rows="3" placeholder="Full Address"/>
              </b-col>
            </b-row>
          </b-card-body>
        </b-card>
      </b-col>

      <b-col lg="5">
        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Upload Profile Photo</b-card-title>
          </b-card-header>
          <b-card-body>
            <b-col cols="12">
              <FileUpload v-model="uploadedFiles"/>
            </b-col>
          </b-card-body>
        </b-card>
        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Medical Information</b-card-title>
          </b-card-header>
          <b-card-body>
            <b-row class="g-3">
              <b-col lg="6">
                <FormInput id="bloodGroup" label="Patient Blood Group" placeholder="Enter Blood Group"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="bloodPressure" label="Patient Blood Pressure" placeholder="Enter Blood Pressure"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="sugarLevel" label="Patient Sugar Level" placeholder="Enter Sugar Level"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="condition" label="Patient Condition" placeholder="Enter Condition"/>
              </b-col>
            </b-row>

          </b-card-body>
        </b-card>
        <div class="text-end mb-3">
          <a href="#!" class="btn btn-primary me-1">Add Patient</a>
          <a href="#!" class="btn btn-danger">Cancel</a>
        </div>
      </b-col>
    </b-row>

  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import FormInput from "@/components/form/FormInput.vue";
import FlatPicker from "@/components/FlatPicker.vue";
import ChoicesSelect from "@/components/ChoicesSelect.vue";
import FormTextarea from "@/components/form/FormTextarea.vue";
import FileUpload from "@/components/FileUpload.vue";
import {ref} from "vue";


const uploadedFiles = ref<File[]>([])
</script>