<!-- referencia: https://www.30secondsofcode.org/css/s/circular-progress-bar/ -->
<template>
<div class="progress-container">
    <svg class="progress-circle" viewBox="0 0 100 100">
        <circle :class="['progress-bg', progressClass]" cx="50" cy="50" r="45"/>
        <circle :class="['progress-bar', progressClass]" cx="50" cy="50" r="45" :style="progressStyle" />
    </svg>
    <div :class="['progress-text', progressClass]">{{ Math.round(progress) }}%</div>
</div>
</template>

<script>
export default {
    props: {
        'progress': Number
    },
    computed: {
        progressStyle() {
            const circumference = 2 * Math.PI * 45; // Circunferencia del círculo (2πr)
            const offset = circumference - (this.progress / 100) * circumference;
            return {
                strokeDasharray: `${circumference}`,
                strokeDashoffset: `${offset}`,
            };
        },
        progressClass() {
            return this.progress === 100 ? 'complete' : 'incomplete';
        },
    },
}
</script>

<style scoped>
.progress-container {
    position: relative;
    width: 40px;
    height: 40px;
}
.progress-circle {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg); /* Gira para empezar desde la parte superior */
}
.progress-bg {
    fill: #e7faf3;
    stroke: #e7faf3;
    stroke-width: 10;
}
.progress-bg.complete {
    fill: #e9e9f4;
    stroke: #e9e9f4;
}
.progress-bg.incomplete {
    fill: #e7faf3;
    stroke: #e7faf3;
}
.progress-bar {
    fill: none;
    stroke: #36cd94; /* Color del progreso */
    stroke-width: 10;
    stroke-linecap: round; /* Bordes redondeados */
    transform-origin: center;
    transition: stroke-dashoffset 0.3s ease-in-out;
}
.progress-bar.complete {
    stroke: #372F9D;
}
.progress-bar.incomplete {
    stroke: #36cd94;
}
.progress-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 0.65em;
    font-weight: bold;
    color: #333;
}
.progress-text.complete {
    color: #372F9D;
    background-color: #e9e9f4;
}
.progress-text.incomplete {
    color: #36cd94;
    background-color: #e7faf3;
}
</style>