<template>
    <div class="workflow-details-container" ref="container">
      <Sidebar ref="sidebarComponent"/>
      <div class="workflow-details-main-content">
        <Header @toggle-sidebar="toggleSidebarInSidebar"></Header>

        <div v-if="loading" class="workflow-details-main">
          <p>Loading...</p>
        </div>

        <div v-if="!loading" class="workflow-details-main">
          <div class="workflow-top-bar">
            <div class="title">
              <h1>Ejecuciones de flujo</h1>
              <ProgressBar percentage=50 state="En progreso" />
            </div>
            <button class="return-button"><img src="@/assets/icons/Back.svg">Volver</button>
          </div>

          <WorkflowCard :name=worfklow.name :description=worfklow.description />
          <div class="workflow-meta">
            <WorkflowDetailCard type="user" title="Realizado por:" description="-"/>
            <WorkflowDetailCard type="time" title="Iniciado el:" description="-"/>
            <WorkflowDetailCard type="time" title="Completado el:" description="-"/>
          </div>

          <hr class="custom-hr"/>

          <div class="workflow-phases">
            <WorkflowPhasesCard :phasesList=phases />
            <div class="phases-answers">
              <AnswersCard v-for="(phase) in phases" type="Checklist" :phase=phase />
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script>
import Header from '@/components/Header.vue';
import ProgressBar from '@/components/ProgressBar.vue';
import Sidebar from '@/components/Sidebar.vue';
import AnswersCard from '@/components/WorfklowDetails/AnswersCard.vue';
import WorkflowDetailCard from '@/components/WorfklowDetails/WorkflowDetailCard.vue';
import WorkflowCard from '@/components/WorfklowDetails/WorkflowOverviewCard.vue';
import WorkflowPhasesCard from '@/components/WorfklowDetails/WorkflowPhasesCard.vue';
import { getWorkflowbyId, getWorkflowChecklists } from '@/api/api'

export default{
    components: {
        Sidebar, Header, WorkflowCard, WorkflowDetailCard, 
        WorkflowPhasesCard, AnswersCard, ProgressBar
    },
    data() {
        return {
            token: sessionStorage.getItem('authToken'),
            worfklow: null,
            phases: null,
            loading: false,
        }
    },
    created() {
      this.loadWorfkow();
      this.loadChecklists();
    },
    methods: {
      async loadWorfkow() {
        getWorkflowbyId(this.token, 1)
          .then((response) => {
            console.log("Workflow", response.data);
            this.worfklow = response.data;
          })
          .catch((error) => {
            console.error("Error fetching flows:", error);
          });
      },
      async loadChecklists() {
        getWorkflowChecklists(this.token, 1)
          .then((response) => {
            console.log("CHECKLISTS", response.data);
            this.phases = response.data;
          })
          .catch((error) => {
            console.error("Error fetching flows:", error);
          });
      },
    }
}

</script>

<style>
.workflow-details-container {
  display: flex;
  min-height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
}

.workflow-details-main-content {
  max-width: 1016px;
  margin: 0 auto;
  width: 100%;
}

.workflow-top-bar{
  display: flex;
  margin-bottom: 8px;
  justify-content: space-between;
}

.workflow-top-bar h1 {
  font-size: 18px;
}

.return-button{
  background-color: #D1D1D1;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 550;
  padding: 12px;
  border: none;
  border-radius: 7px;
}

.workflow-meta {
  margin-top: 8px;
  display: flex;
  gap: 5px;
}

.custom-hr {
  border: none;
  height: 1px;
  background-color: rgba(55, 47, 157, 0.1);
  margin: 15px 0;
  width: 1016px;
}

.workflow-phases{
  display: flex;
  gap: 10px;
}

.phases-answers {
  display: flex;
  flex-direction: column;
}

</style>