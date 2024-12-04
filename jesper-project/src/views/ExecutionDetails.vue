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
              <ProgressBar :percentage="execution.progress" :state="execution.state" />
            </div>
            <button class="return-button" @click="returnToEjecuciones"><img src="@/assets/icons/Back.svg">Volver</button>
          </div>

          <WorkflowCard :name=worfklow.name :description=worfklow.description />
          <div class="workflow-meta">
            <WorkflowDetailCard type="user" title="Realizado por:" :description="user" />
            <WorkflowDetailCard type="time" title="Iniciado el:" :description="worfklow.startedDate"/>
            <WorkflowDetailCard type="time" title="Completado el:" :description="worfklow.completedDate"/>
          </div>

          <hr class="custom-hr"/>

          <div class="workflow-phases">
            <WorkflowPhasesCard :phasesList=phases />
            <div class="phases-answers">
              <AnswersCard v-for="(phase) in phases" :type="phase.type" :phase=phase />
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script>
import Header from '@/components/Header.vue';
import ProgressBar from '@/components/ExecutionDetails/ProgressBar.vue';
import Sidebar from '@/components/Sidebar.vue';
import AnswersCard from '@/components/ExecutionDetails/AnswersCard.vue';
import WorkflowDetailCard from '@/components/ExecutionDetails/WorkflowDetailCard.vue';
import WorkflowCard from '@/components/ExecutionDetails/WorkflowOverviewCard.vue';
import WorkflowPhasesCard from '@/components/ExecutionDetails/WorkflowPhasesCard.vue';
import { getCompanyAssignmentById, getWorkflowbyId, getWorkflowChecklists, getUser } from '@/api/api'

export default{
    components: {
        Sidebar, Header, WorkflowCard, WorkflowDetailCard, 
        WorkflowPhasesCard, AnswersCard, ProgressBar
    },
    data() {
        return {
            token: sessionStorage.getItem('authToken'),
            user: null,
            worfklow: null,
            worfklowId: null,
            phases: null,
            loading: true,
            execution: JSON.parse(this.$route.query.execution),
        }
    },
    async created() {
      this.worfklowId = this.execution.workflow.id;
      await this.loadWorfkow();
      await this.loadChecklists();
      await this.getUser();
      this.loading = false;
    },
    methods: {
      async loadAssignment() {
        getCompanyAssignmentById(this.token, this.worfklowId)
          .then((response) => {
            console.log("Assignment", response.data);
            //this.worfklow = response.data;
          })
          .catch((error) => {
            console.error("Error fetching assignment:", error);
          });
      },
      async loadWorfkow() {
        getWorkflowbyId(this.token, this.worfklowId)
          .then((response) => {
            console.log("Workflow", response.data);
            this.worfklow = response.data;
          })
          .catch((error) => {
            console.error("Error fetching flows:", error);
          });
      },
      async loadChecklists() {
        getWorkflowChecklists(this.token, this.worfklowId)
          .then((response) => {
            console.log("CHECKLISTS", response.data);
            this.phases = response.data;
            this.loadingChildren = this.phases ? this.phases.length : 0;
            if (this.loadingChildren === 0) {
              this.loading = false;
            }
          })
          .catch((error) => {
            console.error("Error fetching flows:", error);
          });
      },
      async getUser() {
        getUser(this.token, this.worfklowId)
          .then((response) => {
            console.log("user", response.data[0].user.userName);
            this.user = response.data[0].user.userName;
          })
          .catch((error) => {
              console.error("Error fetching flows:", error);
          });
      },
      returnToEjecuciones() {
        this.$router.push('/ejecuciones');
      }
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
  cursor: pointer;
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
  gap: 10px;
  flex-direction: column;
}

</style>