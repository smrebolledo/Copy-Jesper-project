<template>
    <div class="checklist-container">
      <Sidebar ref="sidebarComponent"/>
      <div class="checklist-main-content">
        <div class="sidebar-icon" @click="toggleSidebarInSidebar">
          <img src="@/assets/icons/SideLines.svg" alt="Sidebar Toggle Icon" />
        </div>
        <div class="flow-header">
            <div class="flow-icon">
                <img src="@/assets/icons/Flow.svg"/>
            </div>
            <div class="new-flow">
                <h1>Nuevo flujo de trabajo con IA</h1>
                <p>Descripción</p>
            </div>
        </div>

        <div class="top">
          <img class="header-line" src="@/assets/icons/HeaderLine.svg"/>
          <div class="tags">
              <div class="tag"><p>Caracterización</p></div>
              <div class="tag-sparkle"><p><img src="@/assets/icons/Sparkle.svg"/>IA</p></div>
          </div>
          <h1>{{this.name}}</h1>
          <p>{{this.description}}</p>
        </div>
  
        <main class="checklist-main">
          <Question 
            v-for="(question, idx) in questions"
            :key="idx"
            :question="question"
            :index="idx"
            @toggle-config="handleToggleConfig"
            @delete-question="handleDeleteQuestion"
            @move-question="handleMoveQuestion"
          />
        </main>
  
        <div class="checklist-footer">
          <button class="add-question-btn" @click="addQuestion"><img src="@/assets/icons/Plus.svg"/>Añadir pregunta</button>
          <button class="save-btn" @click="saveCaracterization"><img src="@/assets/icons/Save.svg"/>Guardar</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import Sidebar from '@/components/Sidebar.vue';
  import Question from '@/components/ChecklistQuestion.vue';
  import { getWorkflowChecklistbyId, getChecklistSections, getSectionQuestions, updateChecklistChanges } from '@/api/api.js';

  export default {
    components: {
      Sidebar,
      Question
    },
    data() {
      return {
        token: null,
        isSidebarOpen: true,
        isSecondSidebarOpen: false,
        id: null,
        name: 'Nombre',
        description: 'Descripción',
        questions: [
            {
                id: 0, description: 'this is a question', order: 1, done: false
            }
        ],
      };
    },
    created() {
      this.token = sessionStorage.getItem('token');
      this.id = this.$route.params.id;
      //this.fetchChecklist();
    },
    watch: {
      '$route'(to, from) {
        this.fetchCaracterization();
      }
    },
    methods: {
      async fetchCaracterization() {
        try {
          console.log("hello");
          //const response = await getCaracterizationbyId(this.id);
          //this.name = response.data.name;
          //this.description = response.data.description;
          //this.fetchSteps(this.id);
        } catch (error) {
          console.error("Error fetching caracterization:", error);
        }
      },
      async fetchSteps() {
        const check_id = this.$route.params.id;
        try {
          const response = await getStepbyCaracterizationId(check_id);
          this.sections[0].questions = response.data;
          //this.recalculateHeights();
          console.log("STEPS: ", response.data);
        } catch (error) {
          console.error("Error fetching checklist:", error);
        }
      },
      async saveCaracterization() {
        try {
          const response = await updateChecklistChanges(this.id, steps);
          console.log("steps updated successfully");
        } catch (error) {
          console.error("Error fetching checklist:", error);
        }
      },
      toggleSidebarInSidebar() {
        this.$refs.sidebarComponent.toggleSidebar();
      },
      setFlowViewAsDefault() {
        this.$refs.sidebarComponent.setFlowView();
      },
      recalculateHeights() {
        this.$nextTick(() => {
          this.sections.forEach((_, index) => {
            const sectionComponent = this.$refs.sectionComponent[index];
            sectionComponent.bottomSectionHeight = sectionComponent.calculateHeight();
          });
        });
      },
    },
  };
  </script>

<style>
:root {
  --purple: #372f9d;
  --mint: #8affd4;
  --background: #f5f5f7;
  --save-button: #1ed08f;
}

body {
  margin: 0;
  font-family: 'DM';
  background-color: var(--background);
}

.checklist-container {
  display: flex;
  min-height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
}

.checklist-main-content {
  width: 100%;
}

.flow-header {
  display: flex;
  align-items: center;
  max-width: 1016px;
  height: 68px;
  margin: 0 auto;
  background-color: white;
  border-radius: 5px;
  box-shadow: 0px 8px 10px -3px rgba(81, 75, 163, 0.15);
}

.flow-header .flow-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    margin: 0;
    height: 100%;
    width: 56px;
    background-color: #372F9D;
}

.flow-header .flow-icon img{
    height: 20px;
}

.flow-header .new-flow {
  display: flex;
  flex-direction: column;
  margin-left: 10px; /* Add space between icon and text */
}

.flow-header .new-flow h1 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.flow-header .new-flow p {
  font-size: 14px;
  font-weight: 400;
  margin: 0;
}

.top {
    max-width: 1016px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
}

.top .header-line {
  margin: 25px 0px;
}

.top h1 {
  font-size: 28px;
  font-weight: 600;
  margin: 16px 0px;
}

.top p {
  font-size: 14px;
}

.tags {
    display: flex;
    font-size: 13px;
    font-weight: 700;
    flex-direction: row;
    max-width: 1016px;
    gap: 10px;
}

.tag, .tag-sparkle {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 20px;
    padding: 0 10px;
    border-radius: 24px;
    box-shadow: 0px 1px 4px 0px rgba(16, 24, 40, 0.04);
}

.tag {
    width: 83px;
    background-color: #372F9D;
    color: white;
}

.tag-sparkle {
    width: 62px;
    display: flex;
    flex-direction: row;
    gap: 10px;
    background-color: var(--mint);
    color: #372F9D;
}

.tag-sparkle img {
    height: 20px;
}


.checklist-main {
  background-color: #FAFAFB;
  max-width: 1016px;
  padding: 8px;
  margin: 29px auto 0;
  border-radius: 5px;
}

.checklist-footer {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 20px;
  gap: 6px;
  border-top: 1px solid rgba(55, 47, 157, 0.1);
  background-color: #FAFAFB;
}

.checklist-footer img {
  margin-right: 8px;
}

.add-question-btn,
.save-btn {
  height: 44px;
  display: flex;
  align-items: center;
  border: none;
  border-radius: 8px;
  background-color: #FAFAFB;
  color: #1D143D;
  padding: 7px 20px;
  cursor: pointer;
}

.save-btn {
  background-color: var(--save-button);
}

.sidebar-icon {
  margin-top: 19px;
  margin-left: 32px;
  width: 100%;
  height: 64px;
  background-color: var(--background);
  cursor: pointer;
}

</style>
