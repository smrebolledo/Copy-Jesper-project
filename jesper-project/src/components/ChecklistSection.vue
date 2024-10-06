<template>
    <section class="section">
      <div class="top-section">
        <div class="section-name"> 
          <img src="@/assets/icons/DotsNine-Dark.svg" />
          <p>{{ section.title }}</p>
        </div>
        <div class="section-actions">
          <img src="@/assets/icons/PlusDown.svg" @click="addQuestion" />
          <img src="@/assets/icons/Copy.svg" />
          <img src="@/assets/icons/Trash.svg" />
        </div>
      </div>
      <div class="bottom-section">
        <aside class="line">
          <img src="@/assets/icons/VerticalLine.svg" />
        </aside>
        <div class="questions">
          <Question 
            v-for="(question, idx) in section.questions"
            :key="idx"
            :question="question"
            :index="idx"
          />
        </div>
      </div>
    </section>
  </template>
  
  <script>
  import Question from './ChecklistQuestion.vue';
  
  export default {
    components: {
      Question
    },
    props: {
      section: {
        type: Object,
        required: true
      },
      index: {
        type: Number,
        required: true
      }
    },
    methods: {
      addQuestion() {
        this.$emit('add-question', this.index);
      }
    }
  };
  </script>

<style>
.section {
  height: 280px;
  background-color: white;
  padding: 0px 10px 0 10px;
  margin-bottom: 20px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  height: 40px;
}

.section-name {
  display: flex;
  align-items: center;
}

.section-name img {
  margin-right: 26px;
}

.section-actions {
  height: 100%;
  width: 120px;
  display: flex;
  justify-content: space-between;
}

.section-actions img {
  cursor: pointer;
  margin: 0;
}

.bottom-section {
  display: flex;
}

.line {
  width: 20px;
  margin-right: 14px;
  display: flex;
  justify-content: flex-end;
}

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
