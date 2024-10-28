<template>
  <div class="checklist-container" :key="$route.params.checklistId">
    <Sidebar ref="sidebarComponent"/>
    <div class="checklist-main-content">
      <Header @toggle-sidebar="toggleSidebarInSidebar"></Header>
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

      <div v-if="loading" class="checklist-main">
        <p>Loading...</p>
      </div>
      
      <main v-else class="checklist-main">
        <Question 
          v-for="(question, idx) in filterQuestions"
          :key="idx"
          :question="question"
          :index="idx"
          @toggle-config="handleToggleConfig"
          @delete-question="handleDeleteQuestion"
          @move-question="handleMoveQuestion"
        />
      </main>

      <div class="checklist-footer">
        <button class="add-section-btn" @click="addSection"><img src="@/assets/icons/Plus.svg"/>Añadir sección</button>
        <button class="add-question-btn" @click="addQuestion"><img src="@/assets/icons/Plus.svg"/>Añadir pregunta</button>
        <button class="save-btn" @click="saveChecklist"><img src="@/assets/icons/Save.svg"/>Guardar</button>
      </div>
    </div>
  </div>
</template>

<script>
import Sidebar from '@/components/Sidebar.vue';
import Section from '@/components/ChecklistSection.vue';
import Header from '@/components/Header.vue';
import { getWorkflowChecklistbyId, getSectionQuestions, updateChecklistChanges } from '@/api/api.js';

export default {
  components: {
    Sidebar,
    Section,
    Header
  },
  data() {
    return {
      workflowId: this.$route.params.workflowId,
      id: this.$route.params.checklistId,
      token: sessionStorage.getItem('authToken'),
      isSidebarOpen: true,
      isSecondSidebarOpen: false,
      name: '',
      description: '',
      loading: true,
      questions: [],
    };
  },
  async created() {
    if (!this.token) {
      console.error("No valid token found. Redirecting to login.");
      this.$router.push({ name: 'Login' });
      return;
    }

    await this.fetchWorkflows();
  },
  watch: {
    '$route.params': {
      immediate: false,
      handler(newParams, oldParams) {
        if (newParams.workflowId !== oldParams.workflowId || 
        newParams.checklistId !== oldParams.checklistId) 
        {
          this.loading = true;
          this.workflowId = newParams.workflowId;
          this.id = newParams.checklistId;
          this.fetchWorkflows(); 
        }
      },
    },
  },
  methods: {
    async fetchWorkflows() {
      try {
        const response = await getWorkflowChecklistbyId(this.token, this.workflowId, this.id);
        console.log("workflow, checklist", this.workflowId, this.id);
        this.name = response.data.name;
        this.description = response.data.description;
        console.log("INFO: ", response.data);
        await this.fetchQuestions();
        this.loading = false;
      } catch (error) {
        console.error("Error fetching checklist:", error);
      }
    },
    async fetchQuestions() {
      try {
        const response = await getSectionQuestions(this.token);
        console.log("QUESTIONS: ", response.data);
      } catch (error) {
        console.error("Error fetching questions:", error);
      }
    },
    async saveCharacterization() {
      try {
        const response = await updateChecklistChanges(this.token, this.id, questions);
        console.log("Updated successfully");
      } catch (error) {
        console.error("Error updating:", error);
      }
    },
    toggleSidebarInSidebar() {
      this.$refs.sidebarComponent.toggleSidebar();
    },
    setFlowViewAsDefault() {
      this.$refs.sidebarComponent.setFlowView();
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

.sidebar-icon {
margin: 0 auto;
padding-top: 10px;
display: flex;
flex-direction: row;
align-items: flex-start;
justify-content: space-between;
height: 68px;
max-width: 1016px;
background-color: var(--background);
cursor: pointer;
}

.sidebar-icon .sidelines {
height: 12px;
}

.sidebar-icon .user {
height: 30px;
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
margin-left: 10px; 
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

.add-section-btn,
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

</style>
