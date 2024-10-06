<template>
    <div class="question-container">
      <div class="top-section">
        <img class="dots-nine-icon" src="@/assets/icons/DotsNine-Dark.svg"/>
        <div class="question-actions">
          <label class="dropdown">Si/No <img src="@/assets/icons/DownCaret.svg"/></label>
          <img src="@/assets/icons/Gear.svg"/>
          <img src="@/assets/icons/Copy.svg"/>
          <img src="@/assets/icons/Trash.svg"/>
        </div>
      </div>
      <div class="question-section">
        <div class="question-number">{{ index + 1 }}</div>
        <div class="question-content">
          <label>{{ question.label }}</label>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    props: {
        question: Object,
        index: Number,
        sectionIndex: Number
    },
  }
  </script>
  
  <style scoped>
  .question-container {
    width: 948.11px;
    height: 105px;
    padding: 2px;
    border-radius: 5px;
    box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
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
  </style>
  