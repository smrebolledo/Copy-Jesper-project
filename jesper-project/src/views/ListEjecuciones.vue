<template>
<div class="app">
    <Sidebar />
    <div class="content">
        <header class="header">
            <div class="exec-head">
                <h2>Ejecuciones</h2>
                <div class="exec-title">
                    <h5 class="exec-num">{{ n_execs }}</h5>
                    <h5>ejecuciones registradas</h5>
                </div>
            </div>
            <button class="create-btn" @click="createExec">
                <img src="@/assets/icons/Plus-White.svg" class="small-logo" alt="icono" />
                Crear Nuevo 
            </button>
        </header>
        <div class="filter-div">
            <div class="search-div">
                <button class="search-btn" @click="searchObjects">
                    <img src="@/assets/icons/Search-Purple.svg" class="small-logo" alt="icono" />
                </button>
                <input type="text" v-model="searchQuery" placeholder="Buscar ejecuciones..." />
            </div>
            <SearchFilter filterType="Flow" @set-filter="setFilter" :filterOptions="this.filterOptions[0]" />
            <SearchFilter filterType="User" @set-filter="setFilter" :filterOptions="this.filterOptions[1]" />
            <SearchFilter filterType="Status" @set-filter="setFilter" :filterOptions="this.filterOptions[2]" />
            <button class="clear-filter-btn" @click="clearFilters">
                Limpiar Filtros
            </button>
        </div>
        <table>
            <thead>
                <tr class="clickToSort">
                    <th><h5 @click="sortBy('date')">
                        Actualizado el
                        <img src="../icons/ArrowsDownUp.png" class="small-logo" alt="icono" />
                    </h5></th>
                    <th><h5 @click="sortBy('author')">
                        Realizado por
                        <img src="../icons/ArrowsDownUp.png" class="small-logo" alt="icono" />
                    </h5></th>
                    <th class="wide-column"><h5 @click="sortBy('workflow')">
                        Flujo de trabajo
                        <img src="../icons/ArrowsDownUp.png" class="small-logo" alt="icono" />
                    </h5></th>
                    <th><h5 @click="sortBy('progress')">
                        Progreso
                        <img src="../icons/ArrowsDownUp.png" class="small-logo" alt="icono" />
                    </h5></th>
                    <th><h5 @click="sortBy('state')">
                        Estado
                        <img src="../icons/ArrowsDownUp.png" class="small-logo" alt="icono" />
                    </h5></th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                    <ExecRow
                    v-for="(execution, index) in paginatedExecutions"
                    :key="index"
                    :workflowId="execution.workflow.id"
                    :updated="execution.workflow.modifiedDate" 
                    :author="execution.user.userName"
                    :workflow="execution.workflow.name"
                    :progress="execution.progress"
                    :status="execution.state"
                    @open-execution="handleOpenExecution"
                    @delete-execution="openRemoveConfirmation"
                    />
            </tbody>
        </table>
        <div class="pagination-div">
            <p>
                Viendo 
                <strong>
                    {{ this.paginatedExecutions.length }}
                </strong>
                 de 
                <strong>
                    {{ this.searchResultExecutions.length }}
                </strong>
                 registros
            </p>
            <div class="pag-buttons">
                <button class="prev-btn" @click="pagPrev">
				    <img src="@/assets/icons/LeftCaret-White.svg" class="small-logo" alt="icono" />
			    </button>
                <button 
                    v-for="page in Math.ceil(this.searchResultExecutions.length / itemsPerPage)" 
                    :key="page" 
                    :class="['pag-num', currentPage === page ? 'active' : 'inactive']" 
                    @click="currentPage = page; updatePagination()">
                    {{ page }}
                </button>
                <button class="next-btn" @click="pagNext">
				    <img src="@/assets/icons/RightCaret-White.svg" class="small-logo" alt="icono" />
			    </button>
            </div>
        </div>
        <CreateExec :is-open="this.isCreateExecOpen" @close-modal="closeCreateExec" />
        <DeleteConfirmation ref="deleteConfirmation" view="esta ejecución" @confirm="removeExecution"/>
    </div>
</div>
</template>
  
<script>
import Sidebar from '@/components/Sidebar.vue';
import Header from '@/components/Header.vue';
import SearchFilter from '@/components/SearchFilter.vue';
import ExecRow from '@/components/ExecRow.vue';
import CreateExec from '@/components/CreateExec.vue';
import { getCompanyAssignments, deleteAssignment } from '@/api/api.js';
import { provide, ref } from 'vue';
import DeleteConfirmation from '@/components/Checklists/DeleteConfirmation.vue';

export default {
    components: {
    Sidebar,
    Header,
    SearchFilter,
    ExecRow,
    CreateExec,
    DeleteConfirmation
    },
    data() {
        return {
            token: null,
            id: null,
            executions: [],
            n_execs: 0,
            filters: ["Todos", "Todos", "Todos"],
            filterOptions: [
                [],
                [],
                []
            ],
            currentPage: 1,
            itemsPerPage: 4,
            paginatedExecutions: [],
            searchQuery: '',
            searchResultExecutions: [],
            sortColumn: null,
            sortAscending: true,
            isCreateExecOpen: false,
            deleteObjectId: null,
        };
    },
    async created() {
        this.token = sessionStorage.getItem('authToken');
        this.loadObjects();
    },
    watch: {
        searchQuery() {
            this.searchObjects();
        }
    },
    setup() {
        const resetFilters = ref(false);
        const triggerReset = () => {
            resetFilters.value = !resetFilters.value;
        };
        provide("resetFilters", resetFilters);
        return {
            triggerReset,
        };
    },
    methods: {
        loadObjects() {
            getCompanyAssignments(this.token, this.filters)
                .then((response) => {
                    this.executions = response.data;
                    this.searchObjects();
                    this.loadFilterOptions();
                    this.n_execs = this.executions.length;
                })
                .catch((error) => {
                    console.error("Error fetching objects:", error)
                });
        },
        removeExecution() {
            deleteAssignment(this.token, this.deleteObjectId)
                .then((response) => {
                    this.loadObjects();
                })
                .catch((error) => {
                    console.error("Error:", error)
                });
        },
        createExec() {
            this.isCreateExecOpen = !this.isCreateExecOpen;
        },
        closeCreateExec() {
            this.isCreateExecOpen = !this.isCreateExecOpen;
            this.loadObjects();
        },
        formatDate(raw_date) {
            const date = new Date(raw_date);
            return date.toLocaleDateString("es-ES", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            });
        },
        filterObjects() {
            getCompanyAssignments(this.token, this.filters)
                .then((response) => {
                    this.executions = response.data;
                    this.searchObjects();
                })
                .catch((error) => {
                    console.error("Error fetching objects:", error)
                });
        },
        loadFilterOptions() {
            for (const exec of this.executions) {
                if (!this.filterOptions[0].includes(exec.workflow.name)) {
                    this.filterOptions[0].push(exec.workflow.name)
                }
                if (!this.filterOptions[1].includes(exec.user.userName)) {
                    this.filterOptions[1].push(exec.user.userName)
                }
                if (!this.filterOptions[2].includes(exec.state)) {
                    this.filterOptions[2].push(exec.state)
                }
            }
        },
        setFilter(data) {
            this.filters[data.id] = data.filterBy;
            this.filterObjects();
        },
        clearFilters() {
            this.filters = ["Todos", "Todos", "Todos"];
            this.searchQuery = ''
            this.filterObjects();
            this.searchObjects();
            this.triggerReset();
        },
        updatePagination() {
            const totalPages = Math.ceil(this.searchResultExecutions.length / this.itemsPerPage);
            if (this.currentPage > totalPages) {
                this.currentPage = 1;
            }
            const start = (this.currentPage - 1) * this.itemsPerPage;
            const end = start + this.itemsPerPage;
            this.paginatedExecutions = this.searchResultExecutions.slice(start, end);
        },
        pagPrev() {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.updatePagination();
            }
        },
        pagNext() {
            const totalPages = Math.ceil(this.searchResultExecutions.length / this.itemsPerPage);
            if (this.currentPage < totalPages) {
                this.currentPage++;
                this.updatePagination();
            }
        },
        sortBy(column) {
            if (this.sortColumn === column) {
                this.sortAscending = !this.sortAscending;
            } else {
                this.sortColumn = column;
                this.sortAscending = true;
            }
            this.executions.sort((a, b) => {
                let valA, valB;
                switch (column) {
                    case 'date':
                        valA = new Date(a.workflow.modifiedDate);
                        valB = new Date(b.workflow.modifiedDate);
                        break;
                    case 'author':
                        valA = a.user.userName.toLowerCase();
                        valB = b.user.userName.toLowerCase();
                        break;
                    case 'workflow':
                        valA = a.workflow.name.toLowerCase();
                        valB = b.workflow.name.toLowerCase();
                        break;
                    case 'progress':
                        valA = a.progress;
                        valB = b.progress;
                        break;
                    case 'state':
                        valA = a.state.toLowerCase();
                        valB = b.state.toLowerCase();
                        break;
                    default:
                        return 0;
                }
                if (valA < valB) return this.sortAscending ? -1 : 1;
                if (valA > valB) return this.sortAscending ? 1 : -1;
                return 0;
            });
            this.updatePagination();
        },
        searchObjects() {
            if (this.searchQuery === '') {
                this.searchResultExecutions = this.executions;
                this.updatePagination();
                return;
            }
            const lowerCaseQuery = this.searchQuery.toLowerCase();
            const filteredExecutions = this.executions.filter(exec => 
                this.formatDate(exec.workflow.modifiedDate).toLowerCase().includes(lowerCaseQuery) ||
                exec.user.userName.toLowerCase().includes(lowerCaseQuery) ||
                exec.workflow.name.toLowerCase().includes(lowerCaseQuery) ||
                exec.progress.toString().includes(lowerCaseQuery) ||
                exec.state.toLowerCase().includes(lowerCaseQuery)
            );
            this.searchResultExecutions = filteredExecutions;
            this.updatePagination();
        },
        handleOpenExecution(workflowId) {
            const execution = this.executions.find(exec => exec.workflow.id === workflowId);
            this.$router.push({
                name: 'DetalleEjecucion',
                query: { executionId: execution.id }
            });
        },
        openRemoveConfirmation(workflowId)
        {
          const execution = this.executions.find(exec => exec.workflow.id === workflowId);
          this.deleteObjectId = execution.id;
          this.$refs.deleteConfirmation.showPopup();
        },
    },
};
</script>
  
<style scoped>
table {
    border-collapse: collapse;
    border-spacing: 5px;
}
thead {
    background-color: #f5f5f5;
}
td, th {
    padding: 15px;
    text-align: left;
    vertical-align: center;
}
tbody {
    background-color: #f5f5f5;
}
.wide-column {
    width: 30%;
}
h5 {
    color: #86848f;
}
.clickToSort h5 {
    cursor: pointer;
}
.clickToSort h5:hover {
    color:#000000
}
.small-logo {
    max-width: 15px;
}
.content {
    display: flex;
    flex-direction: column;
    gap: 20px;
    flex-grow: 1;
    padding: 40px;
    background-color: #f5f5f5;
}    
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.exec-head {
    display: flex;
    flex-flow: column nowrap;
}
.exec-title {
    padding: 5px 0px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
}
.exec-num {
    padding: 0px 7px;
    margin-right: 3px;
    color: #000000;
    background-color: #8affd4;
    border-radius: 6px;
}
.create-btn {
    background-color: #372F9D;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}
.clear-filter-btn {
    background-color: #372F9D;
    color: white;
    border: none;
    padding: 10px 10px;
    border-radius: 5px;
    cursor: pointer;
}
.filter-div {
    display: flex;
    flex-flow: row wrap;
    align-items: center;
    justify-content: flex-start;
}
.search-div {
    padding: 1px;
    display: flex;
    border-style: solid;
    border-color: #372F9D;
    border-radius: 5px;
    border-width: 2px;
}
.search-btn {
    padding: 5px 5px;
    border: none;
    border-color: #f5f5f5;
    background-color: #f5f5f5;
    border-radius: 0px;
    cursor: pointer;
}
input[type=text] {
    padding: 0px 5px;
    background-color: white;
    border: none;
    border-radius: 0px;
}
.pagination-div {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: space-between;
}
.pagination-div p {
    font-size: 0.8em;
}
.pag-buttons {
  display: flex;
  gap: 2px;
  flex-flow: row nowrap;
}
.prev-btn, .next-btn {
  background-color: #bcbcbc;
  border: none;
  padding: 4px;
  border-radius: 4px;
  cursor: pointer;
}
.pag-num {
  background-color: #372F9D;
  border: none;
  font-size: 10px;
  color: #ffffff;
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
}
.pag-num.active {
    background-color: #372F9D;
    color: #ffffff;
}
.pag-num.inactive {
    background-color: #879099;
    color: #ffffff;
}
</style>