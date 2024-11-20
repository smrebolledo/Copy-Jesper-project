<template>
    <div class="progress-bar-container" :style="{ backgroundColor: backgroundColor }">
      <div class="progress-bar-fill" :style="{ width: `${percentage}%`, backgroundColor: activeColor }">
        <p>{{ state }}</p>
        <p>{{ percentage }}%</p>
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
        if (this.state == "En progeso") {
            return "#1ED08F";
        }
        if (this.state == "Completado") {
            return "#372F9D";
        }
    },
    backgroundColor() {
      const color = this.activeColor;
      return this.hexToRgba(color, 0.5);
    },
  }
}

</script>

<style scoped>
.progress-bar-container {
  width: 191.5px;
  height: 14.5px;
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.progress-bar-fill {
  height: 100%;
  transition: width 0.3s ease-in-out;
}
</style>