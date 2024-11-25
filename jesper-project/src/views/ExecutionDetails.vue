<template>
    <div class="workflow-details-container" ref="container">
      <Sidebar ref="sidebarComponent"/>
      <div class="workflow-details-main-content">
        <Header @toggle-sidebar="toggleSidebarInSidebar"></Header>

        <div v-if="loading" class="workflow-details-main">
          <p>Loading...</p>
        </div>

        <div class="workflow-top-bar">
          <div class="title">
            <h1>Ejecuciones de flujo</h1>
            <ProgressBar percentage="100" state="Completado" />
          </div>
          <button class="return-button">Volver</button>
        </div>

        <WorkflowCard name="" description="" />
        <div class="workflow-meta">
          <WorkflowDetailCard type="" title="Realizado por:" description="-"/>
          <WorkflowDetailCard type="" title="Iniciado el:" description="-"/>
          <WorkflowDetailCard type="" title="Completado el:" description="-"/>
        </div>
        <hr class="custom-hr"/>

        <div class="workflow-phases">
          <WorkflowPhasesCard phasesList=[] />
          <div class="phases-answers">
            <AnswersCard />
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

export default{
    components: {
        Sidebar, Header, WorkflowCard, WorkflowDetailCard, WorkflowPhasesCard, AnswersCard
    },
    data() {
        return {
            token: sessionStorage.getItem('authToken'),
            worfklow: null,
            loading: true,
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
}

.workflow-meta {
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
</style>