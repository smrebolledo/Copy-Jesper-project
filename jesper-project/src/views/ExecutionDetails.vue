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
            <WorkflowDetailCard type="user" title="Realizado por:" :description="execution.user.userName" />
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
import ProgressBar from '@/components/WorfklowDetails/ProgressBar.vue';
import Sidebar from '@/components/Sidebar.vue';
import AnswersCard from '@/components/WorfklowDetails/AnswersCard.vue';
import WorkflowDetailCard from '@/components/WorfklowDetails/WorkflowDetailCard.vue';
import WorkflowCard from '@/components/WorfklowDetails/WorkflowOverviewCard.vue';
import WorkflowPhasesCard from '@/components/WorfklowDetails/WorkflowPhasesCard.vue';
import { getCompanyAssignmentById, getWorkflowChecklists } from '@/api/api'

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
            execution: null,
            executionId: this.$route.query.executionId,
        }
    },
    async created() {
      console.log("executionId", this.executionId);
      await this.loadAssignment();
      this.loading = false;
    },
    methods: {
      async loadAssignment() {
        getCompanyAssignmentById(this.token, this.executionId)
          .then((response) => {
            console.log("Assignment", response.data);
            this.execution = response.data;
            this.worfklow = response.data.workflow;
            this.worfklowId = response.data.workflow.id;
            this.loadChecklists(response.data.workflow.id);
          })
          .catch((error) => {
            console.error("Error fetching assignment:", error);
          });
      },
      async loadChecklists(worfklowId) {
        getWorkflowChecklists(this.token, worfklowId)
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