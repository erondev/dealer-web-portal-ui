<template>
  <VerticalLayout>
    <PageTitle title="Add Products" subtitle="eCommerce"/>

    <b-row>
      <b-col lg="7">
        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Product information</b-card-title>
            <p class="text-muted mb-0">Product Information encompasses all data within an organization pertaining to the
              products it manufactures, procures, sells, or distributes.</p>
          </b-card-header>
          <b-card-body>
            <b-row>
              <b-col lg="6">
                <FormInput id="productName" label="Product Name" placeholder="Enter Product Name"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="skuId" label="SKU Id" placeholder="#19588"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="12">
                <FormTextarea id="description" label="Product Description"
                              placeholder="Short description about the product"
                              :rows="7" group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <FormInput id="productCode" label="Product Code" placeholder="PC198866"
                           group-class="mb-3"/>
              </b-col>
              <b-col lg="6">
                <div class="mb-3">
                  <ChoicesSelect id="productCategory" label="Product Category" class="my-1 my-md-0 me-sm-3">
                    <option>Electronics</option>
                    <option>Mobile Accessories</option>
                    <option>Games</option>
                    <option>Sports</option>
                    <option>Watches</option>
                    <option>Bags</option>
                    <option>Toys</option>
                    <option>Cloth's</option>
                    <option>Shoes</option>
                    <option>Fashion</option>
                    <option>Furniture</option>
                  </ChoicesSelect>
                </div>
              </b-col>
              <b-col lg="6">
                <div class="mb-3">
                  <ChoicesSelect id="productType" label="Product Type" class="my-1 my-md-0 me-sm-3">
                    <option>Simple</option>
                    <option>Classy</option>
                  </ChoicesSelect>
                </div>
              </b-col>
              <b-col lg="6">
                <div class="mb-3">
                  <ChoicesSelect id="productBrand" label="Product Brand" class="my-1 my-md-0 me-sm-3">
                    <option>Sony</option>
                    <option>Canon</option>
                    <option>Snitch</option>
                    <option>Titan</option>
                    <option>JCB</option>
                    <option>Wood</option>
                    <option>Apple</option>
                    <option>Nike</option>
                  </ChoicesSelect>
                </div>
              </b-col>
              <b-col lg="6">
                <div class="mb-3">
                  <ChoicesSelect id="productStatus" label="Status" class="my-1 my-md-0 me-sm-3">
                    <option>Draft</option>
                    <option>Scheduled</option>
                    <option>Published</option>
                    <option>Entertainment</option>
                  </ChoicesSelect>
                </div>
              </b-col>

              <b-col lg="6">
                <div class="mb-3">
                  <ChoicesSelect id="productVisibility" label="Visibility" class="my-1 my-md-0 me-sm-3">
                    <option>Public</option>
                    <option>Hidden</option>
                  </ChoicesSelect>
                </div>
              </b-col>

              <b-col lg="6">
                <FormInput id="basic-datepicker" label="Publish Date & Time" placeholder="Basic datepicker"
                           group-class="mb-3"/>
              </b-col>

              <b-col lg="6">
                <FormInput type="number" id="productPrice" label="Price" placeholder="$00.00"
                           group-class="mb-3"/>
              </b-col>

              <b-col lg="6">
                <FormInput type="number" id="productDiscounts" label="Discounts" placeholder="0%"
                           group-class="mb-3"/>
              </b-col>

              <b-col lg="6">
                <div class="mb-3">
                  <ChoicesSelect id="productTax" label="Tax" class="my-1 my-md-0 me-sm-3">
                    <option>5%</option>
                    <option>8%</option>
                    <option>12%</option>
                    <option>16%</option>
                    <option>20%</option>
                    <option>22%</option>
                  </ChoicesSelect>
                </div>
              </b-col>
              <b-col lg="4">
                <h5>Product Size</h5>
                <FormInput type="number" id="productLength" label="Length" placeholder="0.00cm"
                           group-class="mb-3 pt-2"/>
              </b-col>
              <b-col lg="4">
                <FormInput type="number" id="productBreadth" label="Breadth" placeholder="0.00cm"
                           group-class="my-4"/>
              </b-col>
              <b-col lg="4">
                <FormInput type="number" id="productWidth" label="Width" placeholder="0.00cm"
                           group-class="my-4"/>
              </b-col>
              <b-col lg="6">
                <h5>Colors</h5>
                <div class="d-flex flex-wrap align-items-center gap-1 mt-2" role="group"
                     aria-label="Basic checkbox toggle button group">
                  <input type="checkbox" class="btn-check" id="color-dark2">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-dark2"> <i class="ti ti-circle-filled fs-28 border rounded-circle text-success"></i></label>

                  <input type="checkbox" class="btn-check" id="color-yellow2">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-yellow2"> <i
                      class="ti ti-circle-filled fs-28 border rounded-circle text-warning"></i></label>

                  <input type="checkbox" class="btn-check" id="color-white2">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-white2"> <i
                      class="ti ti-circle-filled fs-28 border rounded-circle text-primary"></i></label>

                  <input type="checkbox" class="btn-check" id="color-info">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-info"> <i
                      class="ti ti-circle-filled fs-28 border rounded-circle text-info"></i></label>

                  <input type="checkbox" class="btn-check" id="color-danger">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-danger"> <i class="ti ti-circle-filled fs-28 border rounded-circle text-danger"></i></label>

                  <input type="checkbox" class="btn-check" id="color-black">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-black"> <i
                      class="ti ti-circle-filled fs-28 border rounded-circle text-dark"></i></label>

                  <input type="checkbox" class="btn-check" id="color-light">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-light"> <i
                      class="ti ti-circle-filled fs-28 border rounded-circle text-light"></i></label>

                  <input type="checkbox" class="btn-check" id="color-purple">
                  <label class="btn avatar btn-icon rounded-circle d-flex justify-content-center align-items-center"
                         for="color-purple"> <i
                      class="ti ti-circle-filled fs-28 border rounded-circle text-secondary"></i></label>

                </div>
              </b-col>
            </b-row>
          </b-card-body>
        </b-card>
      </b-col>

      <b-col lg="5">
        <b-card no-body>
          <b-card-header class="border-bottom border-dashed">
            <b-card-title tag="h4" class="mb-0">Product Gallery</b-card-title>
            <p class="text-muted mb-0">You need at least 4 images. Pay attention to the quality of the pictures you add
              (important)</p>
          </b-card-header>
          <b-card-body>
            <b-col cols="12">
              <FileUpload v-model="uploadedFiles"/>
            </b-col>
          </b-card-body>
          <b-card-footer class="border-top border-dashed text-end">
            <div class="d-flex justify-content-end gap-1">
              <a href="#!" class="btn btn-primary">Create Product</a>
              <a href="#!" class="btn btn-danger">Cancel</a>
            </div>
          </b-card-footer>
        </b-card>
      </b-col>
    </b-row>
  </VerticalLayout>
</template>

<script setup lang="ts">
import VerticalLayout from "@/layouts/VerticalLayout.vue";
import PageTitle from "@/components/PageTitle.vue";
import FormInput from "@/components/form/FormInput.vue";
import FormTextarea from "@/components/form/FormTextarea.vue";
import ChoicesSelect from "@/components/ChoicesSelect.vue";
import FileUpload from "@/components/FileUpload.vue";
import {ref} from "vue";

const uploadedFiles = ref<File[]>([])
</script>