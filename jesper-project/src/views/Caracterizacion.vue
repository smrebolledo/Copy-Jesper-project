<template>
  <div class="charact-container" :key="$route.params.caracterizacionId">
    <Sidebar ref="sidebarComponent"/>
    <div class="charact-main-content">
      <Header @toggle-sidebar="toggleSidebarInSidebar"></Header>
      <WorkflowCard :name=workflowName :description=workflowDescription 
          @update:name="workflowName = $event"
          @update:description="workflowDescription = $event" />

      <div class="top">
        <img class="header-line" src="@/assets/icons/HeaderLine.svg"/>
        <div class="checklist-tags">
            <div class="checklist-tag"><p>Caracterización</p></div>
            <div class="tag-sparkle"><p><img src="@/assets/icons/Sparkle.svg"/>IA</p></div>
        </div>
        <h1 contenteditable="true" @input="updateCharacttName">{{this.name}}</h1>
        <p contenteditable="true" @input="updateCharactDescription">{{this.description}}</p>
      </div>

      <div v-if="loading" class="charact-main">
        <p>Loading...</p>
      </div>
      
      <main v-else class="charact-main">
        <Question
          v-for="(question, idx) in (section[0]?.questions || [])"
          :key="idx"
          :question="question"
          :index="idx"
          selectedDropdown="Texto"
          @toggle-config="handleToggleConfig"
          @delete-question="handleDeleteQuestion"
          @move-question="handleMoveQuestion"
        />
      </main>

      <div class="charact-footer">
        <button class="add-question-btn" @click="addQuestion"><img src="@/assets/icons/Plus.svg"/>Añadir pregunta</button>
        <button class="save-btn" @click="saveCharacterization"><img src="@/assets/icons/Save.svg"/>Guardar</button>
        <button class="delete-btn" @click="$refs.deleteConfirmation.showPopup()"><img src="@/assets/icons/Trash.svg"/>Borrar</button>
      </div>

      <SuccessPopup ref="successPopup" view="Checklist"/>
      <DeleteConfirmation ref="deleteConfirmation" view="la Caracterización" @confirm="removeChecklist"/>
  </div>
  </div>
</template>

<script>
import Sidebar from '@/components/Sidebar.vue';
import Question from '@/components/Checklists/ChecklistQuestion.vue';
import Header from '@/components/Header.vue';
import WorkflowCard from '@/components/ExecutionDetails/WorkflowOverviewCard.vue';
import SuccessPopup from '@/components/Checklists/SuccessPopUp.vue';
import DeleteConfirmation from "@/components/Checklists/DeleteConfirmation.vue";
import { getWorkflowbyId, getWorkflowChecklistbyId, getChecklistSections, getSectionQuestions, updateChecklistChanges, deleteChecklist, updateWorkflow } from '@/api/api.js';

export default {
  components: {
    Sidebar,
    Question,
    Header,
    WorkflowCard,
    SuccessPopup,
    DeleteConfirmation
  },
  data() {
    return {
      workflowId: this.$route.params.workflowId,
      id: this.$route.params.caracterizacionId,
      token: sessionStorage.getItem('authToken'),
      workflowName: sessionStorage.getItem('workflowName'),
      workflowDescription: sessionStorage.getItem('workflowDescription') || '',

      editableCharactName: '',
      editableCharactDescription: '',
      name: '',
      description: '',

      isSidebarOpen: true,
      isSecondSidebarOpen: false,
      loading: true,
      section: [],
    };
  },
  async created() {
    if (!this.token) {
      console.error("No valid token found. Redirecting to login.");
      this.$router.push({ name: 'Login' });
      return;
    }

    await this.fetchCharact();
    await this.fetchWorkflow();
  },
  watch: {
    '$route.params': {
      immediate: false,
      handler(newParams, oldParams) {
        if (newParams.workflowId !== oldParams.workflowId || 
        newParams.caracterizacionId !== oldParams.caracterizacionId) 
        {
          this.loading = true;
          this.workflowId = newParams.workflowId;
          this.id = newParams.caracterizacionId;
          this.fetchCharact(); 
        }
      },
    },
  },
  methods: {
    async fetchWorkflow() {
      try {
        const response = await getWorkflowbyId(this.token, this.workflowId);
        this.workflowName = response.data.name;
        this.workflowDescription = response.data.description;
      } catch (error) {
        console.error("Error fetching workflow:", error);
      }
    },

    async fetchCharact() {
      try {
        const response = await getWorkflowChecklistbyId(this.token, this.workflowId, this.id);
        this.name = response.data.name;
        this.description = response.data.description;
        await this.fetchSections();
      } catch (error) {
        console.error("Error fetching charact:", error);
      }
    },

    async fetchSections() {
      try {
        const response = await getChecklistSections(this.token, this.id);
        this.section = response.data;
        console.log("SECTIONS: ", this.section);

        if (this.section.length > 0) {
          await this.fetchQuestions(this.section[0].id);
        }
        this.loading = false;

      } catch (error) {
        console.error("Error fetching sections:", error);
      }
    },

    async fetchQuestions(sectionId) {
      try {
        const response = await getSectionQuestions(this.token, sectionId);
        this.section[0].questions = response.data;
        console.log("QUESTIONS: ", response.data);
      } catch (error) {
        console.error("Error fetching questions:", error);
      }
    },

    async saveCharacterization() {
      try {
        const newSections = this.section.map(section => {
            const { id, progress, order, ...sectionData } = section;
            sectionData.questions = sectionData.questions.map(question => {
              const { id, order, answer, action, done, ...questionData } = question;
              return questionData;
            });
            return sectionData;
          });
        const response = await updateChecklistChanges(this.token, this.workflowId, this.id, newSections);
        await this.changeWorkflow();
        this.$refs.successPopup.showPopup();

      } catch (error) {
        console.error("Error updating:", error);
      }
    },

    async changeWorkflow() {
      try {
        const response = await updateWorkflow(this.token, this.workflowId, this.workflowName, this.workflowDescription);
      } catch (error) {
        console.error("Error updating workflow:", error);
      }
    },

    async removeChecklist() {
      try {
        const response = await deleteChecklist(this.token, this.workflowId, this.id);
        this.$router.push('/objetos');
      } catch (error) {
          console.error("Error deleting checklist:", error);
      }
    },

    toggleSidebarInSidebar() {
      this.$refs.sidebarComponent.toggleSidebar();
    },

    setFlowViewAsDefault() {
      this.$refs.sidebarComponent.setFlowView();
    },

    addQuestion() {
      if (this.section.length > 0) {
        this.section[0].questions.push({ name: "Pregunta nueva", type: "text" });
      }
      else {
        this.section.push({
          name: "Nueva sección",
          questions: [{ name: "Pregunta nueva", type: "text" }]
        });
      }
    },

    handleDeleteQuestion(questionIndex) {
      this.section[0].questions.splice(questionIndex, 1);
    },

    updateCharacttName(event) {
      this.editableCharactName = event.target.innerText;
      this.name = this.editableCharactName;
    },
    
    updateCharactDescription(event) {
      this.editableCharactDescription = event.target.innerText;
      this.description = this.editableCharactDescription;
    },
  }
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

.charact-container {
display: flex;
min-height: 100vh;
overflow-y: auto;
overflow-x: hidden;
}

.charact-main-content {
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

.checklist-tags {
  display: flex;
  font-size: 13px;
  font-weight: 700;
  flex-direction: row;
  max-width: 1016px;
  gap: 10px;
}

.checklist-tag, .tag-sparkle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 10px;
  border-radius: 24px;
  box-shadow: 0px 1px 4px 0px rgba(16, 24, 40, 0.04);
}

.checklist-tag {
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
  height: 100%;
}


.charact-main {
background-color: #FAFAFB;
max-width: 1016px;
padding: 8px;
margin: 29px auto 0;
border-radius: 5px;
}

.charact-footer {
width: 100%;
display: flex;
align-items: center;
justify-content: flex-end;
padding: 20px;
gap: 6px;
border-top: 1px solid rgba(55, 47, 157, 0.1);
background-color: #FAFAFB;
}

.charact-footer img {
margin-right: 8px;
}

.add-section-btn,
.add-question-btn,
.save-btn,
.delete-btn {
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

.delete-btn:hover {
  background-color: #ff4d4f;
  color: #ffffff; 
}

.delete-btn:hover img {
  filter: brightness(0) invert(1);
}

.delete-btn img {
  transition: filter 0.3s ease;
}

.save-btn {
background-color: var(--save-button);
}

</style>
