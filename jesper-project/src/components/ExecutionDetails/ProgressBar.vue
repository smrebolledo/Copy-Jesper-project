<template>
  <div class="progress-bar-container" :style="{ backgroundColor: backgroundColor }">
    <div class="progress-bar-fill" :style="{ width: `${percentage}%`, backgroundColor: activeColor }"></div>
    <div class="progress-bar-labels">
      <p>{{ state }}</p>
      <p>{{ truncatedPercentage }}%</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    percentage: Number,
    state: String,
  },
  computed: {
    activeColor() {
      if (this.state === "En progreso") {
        return "#1ED08F";
      }
      if (this.state === "Completado") {
        return "#372F9D";
      }
      return "#CCCCCC"; 
    },
    backgroundColor() {
      return this.hexToRgba(this.activeColor, 0.5);
    },
    truncatedPercentage() {
      return Math.trunc(this.percentage);
    }
  },
  methods: {
    hexToRgba(hex, alpha) {
      const bigint = parseInt(hex.replace("#", ""), 16);
      const r = (bigint >> 16) & 255;
      const g = (bigint >> 8) & 255;
      const b = bigint & 255;

      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    },
  },
};
</script>

<style scoped>
.progress-bar-container {
  font-size: 10px;
  color: white;
  width: 191.5px;
  height: 14.5px;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.progress-bar-fill {
  height: 100%;
  transition: width 0.3s ease-in-out;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1; 
}

.progress-bar-labels {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0 5px;
  z-index: 2;
}

.progress-bar-labels p {
  margin: 0;
  font-weight: 600;
}
</style>