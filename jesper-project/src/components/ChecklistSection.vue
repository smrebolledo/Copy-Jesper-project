<template>
    <section class="section">
      <div class="top-section">
        <div class="section-name"> 
          <div class="dots-nine-icon"><img src="@/assets/icons/DotsNine-Dark.svg" /></div>
          <p>{{ section.name }}</p>
        </div>
        <div class="section-actions">
          <div class="action" @click="addQuestion"><img src="@/assets/icons/PlusDown.svg"></div>
          <div class="action"><img src="@/assets/icons/Copy.svg" /></div>
          <div class="action" @click="deleteSection"><img src="@/assets/icons/Trash.svg" /></div>
        </div>
      </div>
      <div class="bottom-section" :style="{ height: `${bottomSectionHeight}px` }">
        <aside class="line">
          <img src="@/assets/icons/VerticalLine.svg" />
        </aside>
        <div class="questions">
          <Question 
            v-for="(question, idx) in filterQuestions"
            :key="idx"
            :question="question"
            :index="idx"
            @toggle-config="handleToggleConfig"
            @delete-question="handleDeleteQuestion"
            @move-question="handleMoveQuestion"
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
      },
    },
    computed: {
      filterQuestions() {
        if (!Array.isArray(this.section.questions)) {
          return []
        }
      
        this.section.questions.forEach(question => {
            if (!question.action) {
            question.action = ''; 
            }
        });
        return this.section.questions.filter(question => question.action !== 'delete');
      },
    },
    data() {
      return {
        bottomSectionHeight: 30,
      };
    },
    created() {
        this.bottomSectionHeight = this.calculateHeight();
        console.log("HEIGHT", this.bottomSectionHeight);
    },
    methods: {
      calculateHeight() {
        const baseHeight = 30;
        const questionHeight = 105;
        const numberOfQuestions = this.filterQuestions.length; 
        return baseHeight + (numberOfQuestions * questionHeight);
        
      },

      getBottomSectionHeight() {
        const currentHeight = getComputedStyle(document.documentElement).getPropertyValue('--bottom-section-height').trim();
        return parseInt(currentHeight, 10);
        },

      updateBottomSectionHeight(newHeight) {
        document.documentElement.style.setProperty('--bottom-section-height', `${newHeight}px`);
      },

      handleToggleConfig(clickedConfig) {
        const adjustment = clickedConfig ? 42 : -42;
        this.bottomSectionHeight += adjustment;
      },

      handleDeleteQuestion(questionIndex) {
        //this.section.questions.splice(questionIndex, 1);
        this.bottomSectionHeight = this.calculateHeight();
      },

      addQuestion() {
        const lastQuestion = this.section.questions[this.section.questions.length - 1];
        const newId = lastQuestion ? lastQuestion.id + 1 : 0;
        const order = this.section.questions.length + 1;

        const newQuestion = {
            name: '',
            description: 'Nueva pregunta',
            action: 'create',
            order: order,
        };
        this.section.questions.push(newQuestion);
        console.log("new questions", this.section.questions);
        this.bottomSectionHeight = this.calculateHeight();
      },

      deleteSection() {
        this.$emit('delete-section', this.section.title);
      },

      handleMoveQuestion({ from, to }) {
        const questionToMove = this.section.questions.splice(from, 1)[0];
        const questionMoved = this.section.questions[to];
        this.section.questions.splice(to, 0, questionToMove);
        questionToMove.order = to + 1;
        questionMoved.order = from + 1;
        console.log("new questions", this.section.questions);
        this.bottomSectionHeight = this.calculateHeight();
      },
    }
  };
  </script>

<style>
:root {
  --bottom-section-height: 240px;
}

.section {
  background-color: white;
  padding: 0px 2.7px 0 2.7px;
  margin-bottom: 10px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 40px;
}

.section-name {
  padding: 10px;
  display: flex;
  align-items: center;
}

.section-name .dots-nine-icon {
    padding: 2.5px;
    margin-right: 26px;
}

.section-actions {
  height: 100%;
  width: 120px;
  display: flex;
  align-items: center;
}

.section-actions .action {
  height: 100%;
  width: 40px;
  padding: 10px;
  cursor: pointer;
  margin: 0;
}

.bottom-section {
  display: flex;
}

.line {
  width: 24px;
  margin-right: 12px;
  margin-bottom: 10px;
  display: flex;
  justify-content: flex-end;
}

.line img {
  width: 5px;
  height: 100%;
  object-fit: cover;
}

.questions {
  display: flex;
  margin-bottom: 20px;
  flex-direction: column;
  gap: 8px;
}

</style>