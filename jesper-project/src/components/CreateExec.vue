<template>
<div id="myModal" :class="['modal', popup]">
    <!-- Modal content -->
    <div class="modal-content">
        <div class="modal-header">
            <span class="close" @click="close">&times;</span>
            <h2>Nueva ejecución</h2>
        </div>
        <div class="modal-body">
            <h4>Asignar usuario a workflow existentes</h4>
            <div class="dropdown-div">
                <select v-model="selectedUser">
                    <option value="">-- Seleccionar usuario --</option>
                    <option v-for="(usr, index) in company_users"
                    :key="index" :value="usr.id">{{ usr.userName }}</option>
                </select>
                <select v-model="selectedWorkflow">
                    <option value="">-- Seleccionar workflow --</option>
                    <option v-for="(flow, index) in company_workflows"
                    :key="index" :value="flow.id">{{ flow.name }}</option>
                </select>
            </div>
            <div class="butt-div">
                <button class="create-btn" @click="createExec">Crear Nuevo</button>
                <button class="cancel-btn" @click="close">Cancelar</button>
            </div>
        </div>
        <div class="modal-footer">
            <h3></h3>
        </div>
    </div>
</div>
</template>

<script>
import { getCompanyUsers, getUserData, getWorkflows, postExec } from '@/api/api.js';
export default {
    props: {
        isOpen: {
            type: Boolean,
            default: false,
        },
    },
    data() {
        return {
            token: null,
            selectedUser: '',
            my_company_id: null,
            company_users: [],
            selectedWorkflow: '',
            company_workflows: [],
            selectedDate: '',
            window_status: 'closed',
        }
    },
    async created() {
        this.token = sessionStorage.getItem('authToken');
        this.loadWorkflows();
        this.getCompanyId();
    },
    watch: {
        isOpen(newVal) {
            if (newVal) {
                this.open();
            }
        },
    },
    computed: {
        popup() {
            if (this.window_status === 'closed') { return 'closed' }
            else if (this.window_status === 'open') { return 'open' }
        }
    },
	methods: {
        open() {
            this.window_status = 'open';
        },
        close() {
            this.window_status = 'closed';
            this.selectedUser = '';
            this.selectedWorkflow = '';
            this.$emit('close-modal');
        },
        createExec() {
            if (this.selectedUser==='' || this.selectedWorkflow==='') { return }
            console.log(this.selectedUser, this.selectedWorkflow)
            postExec(this.token, this.selectedUser, this.selectedWorkflow) // agregar fecha como argumento
                .then((response) => {
                    const resp = response.data;
                    console.log(resp.id);
                    this.close();
                })
                .catch((error) => {
                    console.error("Error fetching objects:", error);
                });
        },
        loadWorkflows() {
            getWorkflows(this.token)
                .then((response) => {
                    this.company_workflows = response.data;
                    console.log('COMPANY WORKFLOWS: ', response.data);
                })
                .catch((error) => {
                    console.error("Error fetching objects:", error);
                });
        },
        getCompanyId() {
            getUserData(this.token)
                .then((response) => {
                    this.my_company_id = response.data.companyId;
                    console.log('USER DATA: ', response.data);
                    this.loadUsers();
                })
                .catch((error) => {
                    console.error("Error fetching user data:", error);
                });
        },
        loadUsers() {
            getCompanyUsers(this.token, this.my_company_id)
                .then((response) => {
                    this.company_users = response.data;
                    console.log('COMPANY USERS: ', response.data);
                })
                .catch((error) => {
                    console.error("Error fetching company data:", error);
                });
        },
	}
}
</script>

<style scoped>
.open {
    display: block;
}
.closed {
    display: none;
}
.modal {
    position: fixed;
    z-index: 1;
    padding-top: 100px;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    overflow: auto;
    background-color: rgb(0,0,0);
    background-color: rgba(0,0,0,0.4);
}
.modal-content {
  position: relative;
  background-color: #fefefe;
  margin: 5px auto 0px;
  padding: 0;
  border: 2px solid #453da4;
  border-radius: 3px;
  width: 65%;
  height: auto;
  box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2),0 6px 20px 0 rgba(0,0,0,0.19);
  -webkit-animation-name: animatetop;
  -webkit-animation-duration: 0.4s;
  animation-name: animatetop;
  animation-duration: 0.4s
}
@-webkit-keyframes animatetop {
  from {top:-300px; opacity:0} 
  to {top:0; opacity:1}
}

@keyframes animatetop {
  from {top:-300px; opacity:0}
  to {top:0; opacity:1}
}
.close {
  color: white;
  float: right;
  font-size: 28px;
  font-weight: bold;
}
.close:hover, .close:focus {
  color: #000;
  text-decoration: none;
  cursor: pointer;
}
.modal-header {
  padding: 2px 16px;
  background-color: #453da4;
  color: white;
}
.modal-body {
    padding: 2px 16px;
    display: flex;
    flex-flow: column nowrap;
    align-items: center;
    justify-content: space-between;
}
.modal-footer {
  padding: 2px 16px;
  background-color: #453da4;
  color: white;
}
.modal-body h4 {
    margin: 10px 0;
}
.dropdown-div {
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    width: 90%;
    margin: 10px 0 20px 0;
}
select {
    padding: 10px;
    border: 2px solid #453da4;
    border-radius: 5px;
    width: 45%;
}
.butt-div {
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    width: 90%;
}
.butt-div button {
    padding: 10px 10px;
    border-radius: 5px;
    cursor: pointer;
    width: auto;
}
.create-btn {
    background-color: #453da4;
    color: #fff;
}
.cancel-btn {
    background-color: #E9E9ED;
    color: #000;
}
</style>