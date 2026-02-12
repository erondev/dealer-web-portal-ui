<template>
  <div class="card shadow-none">
    <div class="card-body">
      <div class="skeleton-line skeleton-title"></div>

      <div class="skeleton-line skeleton-text-1"></div>
      <div class="skeleton-line skeleton-text-2"></div>

      <div class="chart-skeleton-container">
        <div
          v-for="(height, index) in barHeights"
          :key="index"
          class="skeleton-bar"
          :style="{ height: height }"
        ></div>
      </div>

      <div class="d-flex justify-content-around mt-2">
        <div v-for="n in 8" :key="n" class="skeleton-line skeleton-label"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ChartSkeleton",
  data() {
    return {
      barHeights: ["75%", "50%", "90%", "30%", "65%", "80%", "40%", "100%"],
    };
  },
};
</script>

<style scoped>
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.skeleton-line,
.skeleton-bar {
  animation: shimmer 2s infinite linear;

  background: linear-gradient(to right, #f6f7f8 8%, #edeef1 20%, #f6f7f8 33%);
  background-size: 1200px 100%;
  border-radius: 4px;
}

.skeleton-title {
  height: 1.25rem;
  width: 50%;
  margin-bottom: 0.75rem;
}

.skeleton-text-1 {
  height: 1rem;
  width: 60%;
  margin-bottom: 0.5rem;
}
.skeleton-text-2 {
  height: 1rem;
  width: 35%;
  margin-bottom: 1.5rem;
}

.chart-skeleton-container {
  display: flex;
  align-items: flex-end;
  height: 300px;
  border-left: 2px solid #e9ecef;
  border-bottom: 2px solid #e9ecef;
  padding: 1rem;
  justify-content: space-around;
}

.skeleton-bar {
  width: 8%;
  border-radius: 4px 4px 0 0;
}

.skeleton-label {
  height: 0.75rem;
  width: 8%;
}
</style>
