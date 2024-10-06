<template>
    <div :class="['question-container', { 'expanded': clickedConfig }]">
      <div class="top-section">
        <img class="dots-nine-icon" src="@/assets/icons/DotsNine-Dark.svg" />
        <div class="question-actions">
          <label class="dropdown">Si/No <img src="@/assets/icons/DownCaret.svg" /></label>
          <img :src="isChecked ? coloredGearIcon : gearIcon" @click="openOptionalQuestion" />
          <img src="@/assets/icons/Copy.svg" />
          <img src="@/assets/icons/Trash.svg" />
        </div>
      </div>
      <div class="question-section">
        <div class="question-number">{{ index + 1 }}</div>
        <div class="question-content">
          <label>{{ question.label }}</label>
        </div>
      </div>
      <div class="optional-question" v-if="clickedConfig">
        <label class="custom-checkbox">
            <input type="checkbox" :checked="isChecked" @change="toggleCheckbox" />
          <span class="checkmark"></span>
          Pregunta opcional
        </label>
      </div>
    </div>
  </template>
  
  <script>
  import gearIcon from '@/assets/icons/Gear.svg';
  import coloredGearIcon from '@/assets/icons/ColoredGear.svg';
  
  export default {
    props: {
      question: Object,
      index: Number,
      sectionIndex: Number,
    },
    data() {
      return {
        clickedConfig: false,
        isChecked: false,
      };
    },
    computed: {
      gearIcon() {
        return gearIcon;
      },
      coloredGearIcon() {
        return coloredGearIcon;
      },
    },
    methods: {
      openOptionalQuestion() {
        this.clickedConfig = !this.clickedConfig;
        this.$emit('toggle-config', this.clickedConfig, this.sectionIndex);
      },
      toggleCheckbox(event) {
        this.isChecked = event.target.checked;
      },
    },
  };
  </script>
  
  <style scoped>
  .question-container {
    width: 948.11px;
    height: 105px;
    padding: 2px;
    border-radius: 5px;
    box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
    transition: height 0.3s;
  }
  
  .question-container.expanded {
    height: 147px;
  }
  
  .question-actions {
    height: 100px;
    width: 202.03px;
    padding: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    font-weight: 600;
    color: #372F9D;
  }
  
  .question-section {
    height: 44px;
    margin-top: 2px;
    display: flex;
    align-items: flex-start;
  }
  
  .question-number {
    display: flex;
    justify-content: center;
    font-size: 20px;
    height: 100%;
    width: 34.2px;
  }
  
  .question-content {
    height: 100%;
    width: 898.49px;
    padding: 10px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 400;
    border: 1px solid #D0D5DD;
  }
  
  .optional-question {
    height: 42px;
    display: flex;
    justify-content: flex-end;
    padding: 14px 20px 0;
    font-size: 13px;
  }
  
  .custom-checkbox {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
  }
  
  .custom-checkbox input {
    display: none;
  }
  
  .checkmark {
    width: 15px;
    height: 15px;
    border: 1.5px solid #372F9D; /* Border color */
    border-radius: 1px; /* Optional: to make it square */
    margin-right: 8px;
    position: relative;
    background-color: #FFF; /* Background color of unchecked state */
    transition: background-color 0.1s, border-color 0.3s;
  }
  
  .custom-checkbox input:checked + .checkmark {
    background-color: #372F9D; /* Background color when checked */
    border-color: #372F9D; /* Border color when checked */
  }
  
  .custom-checkbox input:checked + .checkmark::after {
    content: '';
    position: absolute;
    top: 0.5px; /* Adjusted for centering */
    left: 4px; /* Adjusted for centering */
    width: 4px; /* Thinner checkmark */
    height: 8px; /* Adjusted height */
    border: solid white;
    border-width: 0 1.5px 1.5px 0;
    transform: rotate(45deg);
  }
  </style>
  