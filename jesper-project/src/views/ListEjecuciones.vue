<template>
<div class="app">
    <Sidebar />
    <div class="content">
        <header class="header">
            <div class="exec-head">
                <h2>Ejecuciones</h2>
                <div class="exec-title">
                    <h5 class="exec-num">{{ this.executions.length }}</h5>
                    <h5>ejecuciones registradas</h5>
                </div>
            </div>
            <button class="edit-btn" @click="editarObjeto">
                <img src="@/assets/icons/Plus-White.svg" class="small-logo" alt="icono" />
                Crear Nuevo 
            </button>
        </header>
        <div class="filter-div">
            <div class="search-div">
                <button class="search-btn" @click="buscarEjec">
                    <img src="@/assets/icons/Search-Purple.svg" class="small-logo" alt="icono" />
                </button>
                <input type="text" />
            </div>
            <SearchFilter filterBy="Flow" />
            <SearchFilter filterBy="User" />
            <SearchFilter filterBy="Status" />
        </div>
        <table>
            <thead>
                <tr class="x">
                    <th><h5>
                        Actualizado el
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th><h5>
                        Realizado por
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th class="wide-column"><h5>
                        Flujo de trabajo
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th><h5>
                        Progreso
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th><h5>
                        Estado
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th>⠀⠀⠀⠀</th>
                </tr>
            </thead>
            <tbody>
                    <ExecRow
                    v-for="(execution, index) in executions"
                    :key="index"
                    :updated="execution.updated" 
                    :author="execution.author"
                    :workflow="execution.workflow"
                    :progress="execution.progress"
                    :status="execution.status"
                    />
            </tbody>
        </table>
        <div class="pagination-div">
            <p>
                Viendo 
                <strong>
                    {{ Math.min(5, this.executions.length) }}
                </strong>
                 de 
                <strong>
                    {{ this.executions.length }}
                </strong>
                 registros
            </p>
            <div class="pag-buttons">
                <button class="prev-btn" @click="pagPrev">
				    <img src="@/assets/icons/LeftCaret-White.svg" class="small-logo" alt="icono" />
			    </button>
                <button class="pag-num">
				    {{ 1 }}
			    </button>
                <button class="next-btn" @click="pagNext">
				    <img src="@/assets/icons/RightCaret-White.svg" class="small-logo" alt="icono" />
			    </button>
            </div>

        </div>
    </div>
</div>
</template>
  
<script>
import Sidebar from '@/components/Sidebar.vue';
import SearchFilter from '@/components/SearchFilter.vue';
import ExecRow from '@/components/ExecRow.vue';

export default {
    components: {
    Sidebar,
    SearchFilter,
    ExecRow,
    },
    data() {
        return {
            id: null,
            token: null,
            // n_execs: 10,
            users: ["user1", "user2", "user3"],
            executions: [
                {
                    updated: 'today',
                    author: 'Cristian Urra  ',
                    workflow: 'workflow1',
                    progress: 10,
                    status: 'En progreso'
                },
                {
                    updated: 'today',
                    author: 'u',
                    workflow: 'workflow2',
                    progress: 100,
                    status: 'Completado'
                },
                {
                    updated: 'today',
                    author: 'me',
                    workflow: 'workflow3',
                    progress: 50,
                    status: 'En progreso'
                }
            ]
        };
    },
    async created() {},
    methods: {},
};
</script>
  
<style scoped>
table {
    /* border: none; */
    border-collapse: collapse;
    border-spacing: 5px;
}
thead {
    /* height: 55px; */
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
.small-logo {
    max-width: 15px;
}
.order-by {
    cursor: pointer;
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
.edit-btn {
    background-color: #372F9D;
    color: white;
    border: none;
    padding: 10px 20px;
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
    border-color: #879099;
    border-radius: 5px;
    border-width: 1px;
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
    flex-flow: row nowrap

}
.prev-btn, .next-btn {
    background-color: #879099;
    /* color: #879099; */
    padding: 5px 1px;
    border-radius: 5px;
    cursor: pointer;
    width: auto;
}
.pag-num {
    background-color: #372F9D;
    color: #ffffff;
    padding: 5px 5px;
    border-radius: 5px;
    width: auto;
    /* cursor: pointer; */
}
</style>