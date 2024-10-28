<template>
    <div class="loading-container">
      <svg v-html="svgContent" class="loading-svg"></svg>
    </div>
  </template>
  
  <script>
  import { ref, onMounted } from 'vue';
  import svgContent from '@/assets/icons/loading.svg?raw'; 
  
  export default {
    setup() {
      const svgData = ref('');
  
      onMounted(() => {
        svgData.value = svgContent;
      });
  
      return {
        svgContent: svgData,
      };
    },
  };
  </script>
  
  <style>
  .loading-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
  }
  
  .loading-svg {
    width: 100px;
    height: 100px;
    animation: rotate 2s linear infinite;
  }
  
  @keyframes rotate {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
  </style>
  