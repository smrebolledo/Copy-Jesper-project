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
            <ProgressBar percentage=100 state="Completado" />
          </div>
          <button class="return-button"></button>
        </div>

        <WorkflowCard name="" description="" />
        <div class="workflow-meta">
          <WorkflowDetailCard/>
        </div>

        <div class="workflow-phases">
          <WorkflowPhasesCard phases=[] />
          <div class="phases-answers"></div>
        </div>

      </div>
    </div>
</template>

<script>
import ProgressBar from '@/components/ProgressBar.vue';
import CharactAnswersCard from '@/components/WorfklowDetails/CharactAnswersCard.vue';
import ChecklistAnswersCard from '@/components/WorfklowDetails/ChecklistAnswersCard.vue';
import WorkflowDetailCard from '@/components/WorfklowDetails/WorkflowDetailCard.vue';
import WorkflowCard from '@/components/WorfklowDetails/WorkflowOverviewCard.vue';
import WorkflowPhasesCard from '@/components/WorfklowDetails/WorkflowPhasesCard.vue';

export default{
    components: {
        WorkflowCard, WorkflowPhasesCard, WorkflowDetailCard, 
        ProgressBar, CharactAnswersCard, ChecklistAnswersCard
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