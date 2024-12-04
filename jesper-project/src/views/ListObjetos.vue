<template>
<div class="app">      
    <Sidebar />
    <div class="content">
        <header class="header">
          	<div class="obj-head">
                <h2>Objetos</h2>
                <div class="obj-title">
                    <h5 class="obj-num">{{ n_objects }}</h5>
                    <h5>objetos registrados</h5>
                </div>
            </div>
          	<!-- <button class="create-btn" @click="crearNuevoObjeto">
          	<router-link class="btn-link" :to="{name: 'EnProceso'}"> + Crear nuevo </router-link></button> -->
          	<button class="create-btn" @click="navigateToCreate">
				<img src="@/assets/icons/Plus-White.svg" class="small-logo" alt="icono" />
				Crear nuevo
          	</button>
        </header>
  
        <div class="filter-div">
			<div class="search-div">
                <button class="search-btn" @click="searchObjects">
                    <img src="@/assets/icons/Search-Purple.svg" class="small-logo" alt="icono" />
                </button>
                <input type="text" v-model="searchQuery" placeholder="Buscar objetos..." />
            </div>
          	<select v-model="selectedEstado">
          	  	<option value="">Todos</option>
          	  	<option value="Disponible">Disponible</option>
          	</select>
        </div>
  
        <table>
			<thead>
                <tr class="clickToSort">
                    <th><h5 @click="sortBy('name')">
                        Nombre
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th><h5 @click="sortBy('type')">
                        Tipo
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
					<th><h5 @click="sortBy('model')">
                        Modelo
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th><h5 @click="sortBy('code')">
                        Código
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th><h5 @click="sortBy('serialn')">
                        N° de Serie
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th><h5 @click="sortBy('originCompany')">
                        Compañía
                        <img src="../icons/ArrowsDownUp.png" class="small-logo order-by" alt="icono" />
                    </h5></th>
                    <th></th>
                </tr>
            </thead>
          	<tbody>
				<ObjectRow
				v-for="(obj, index) in paginatedObjects"
				:key="index" :object-id="obj.id"
				:name="obj.name" :type="obj.type" :model="obj.model"
				:code="obj.code" :serial-number="obj.serialNumber"
				:originCompany="obj.originCompany" @open-object="handleOpenObject" @delete-object="removeObject"/>
          	</tbody>
        </table>
		<div class="pagination-div">
            <p>
                Viendo 
                <strong>
                    {{ this.paginatedObjects.length }}
                </strong>
                 de 
                <strong>
                    {{ this.searchResultObjects.length }}
                </strong>
                 registros
            </p>
            <div class="pag-buttons">
                <button class="prev-btn" @click="pagPrev">
				    <img src="@/assets/icons/LeftCaret-White.svg" class="small-logo" alt="icono" />
			    </button>
                <button 
                    v-for="page in Math.ceil(this.searchResultObjects.length / itemsPerPage)" 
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
      </div>
    </div>
</template>

<script>
import Sidebar from '@/components/Sidebar.vue';
import Header from '@/components/Header.vue';
import ObjectRow from '@/components/ObjectRow.vue';
import { getObjects, deleteObject } from '@/api/api.js';

export default {
	components: {
  	Sidebar,
    Header,
		ObjectRow,
  	},
  	data() {
  	  	return {
  	  		token: null,
  	  		search: '',
  	  		selectedEstado: '',
			    n_objects: 0,
  	  		objects: [],
			    newObject: null,
			    currentPage: 1,
          itemsPerPage: 4,
			    paginatedObjects: [],
          searchQuery: '',
			    searchResultObjects: [],
			    sortColumn: null,
          sortAscending: true,
  	  	}
  	},
  	created() {
  		this.token = sessionStorage.getItem('authToken');
  		this.loadObjects();
  	},
  	watch: {
		searchQuery() {
      	    this.searchObjects();
      	},
		    '$route.query.newObject': {
  	  	  	immediate: true,
  	  	  	handler(newValue) {
  	  	  	  	if (newValue) {
  	  	  	  	  	const newObject = JSON.parse(newValue);
  	  	  	  	  	this.addObjectToList();
  	  	  	  	}
  	  	  	},
  	  	},
  	},
  	computed: {
  	  	filteredObjetos() {
  	  	  	return this.objects.filter(objeto => {
  	  	  	  	const searchMatch = objeto.nombre.toLowerCase().includes(this.search.toLowerCase());
  	  	  	  	const estadoMatch = this.selectedEstado ? objeto.estado === this.selectedEstado : true;
  	  	  	  	return searchMatch && estadoMatch;
  	  	  	});
  	  	}
  	},
  	methods: {
  	  	async addObjectToList() {
  	  	  	this.loadObjects();
  	  	},
  	  	loadObjects() {
  	  	  	getObjects(this.token)
  	  	  	    .then((response) => {
  	  	  	    	this.objects = response.data;
  	  	  	    	// console.log("OBJECTS", response.data);
					this.searchObjects();
					this.n_objects = this.objects.length;
  	  	  	    })
  	  	  	    .catch((error) => {
  	  	  	    	console.error("Error fetching objects:", error);
  	  	  	    });
  	  	  	},
  	  	navigateToObject(object) {
  	  	  	this.$router.push({
  	  	  		name: 'DetalleObjeto',
  	  	  		params: { objetoId: object.id },
  	  	  	});
  	  	},
  	  	navigateToCreate() {
  	  	  	this.$router.push({ name: 'CreateObjectForm' });
  	  	},
  	  	crearNuevoObjeto(objeto) {
  	  	    this.objetos.add(objeto)
  	  	},
		handleOpenObject(objectId) {
            const this_object = this.objects.find(obj => obj.id === objectId);
            this.$router.push({
                name: 'DetalleObjeto',
				params: { objectId: this_object.id },
            });
        },
		updatePagination() {
            const totalPages = Math.ceil(this.searchResultObjects.length / this.itemsPerPage);
            if (this.currentPage > totalPages) {
                this.currentPage = 1;
            }
            const start = (this.currentPage - 1) * this.itemsPerPage;
            const end = start + this.itemsPerPage;
            this.paginatedObjects = this.searchResultObjects.slice(start, end);
        },
		pagPrev() {
            if (this.currentPage > 1) {
                this.currentPage--;
                this.updatePagination();
            }
        },
        pagNext() {
            const totalPages = Math.ceil(this.searchResultObjects.length / this.itemsPerPage);
            if (this.currentPage < totalPages) {
                this.currentPage++;
                this.updatePagination();
            }
        },
		searchObjects() {
            if (this.searchQuery === '') {
                this.searchResultObjects = this.objects;
                this.updatePagination();
                return;
            }
            const lowerCaseQuery = this.searchQuery.toLowerCase();
            const filteredObjects = this.objects.filter(obj =>
                obj.name.toLowerCase().includes(lowerCaseQuery) ||
                obj.type.toLowerCase().includes(lowerCaseQuery) ||
				obj.model.toLowerCase().includes(lowerCaseQuery) ||
                obj.code.toLowerCase().includes(lowerCaseQuery) ||
                obj.serialNumber.toLowerCase().includes(lowerCaseQuery) ||
				obj.originCompany.toLowerCase().includes(lowerCaseQuery)
            );
            // this.searchResultObjects = filteredObjects.slice(0, this.itemsPerPage);
			this.searchResultObjects = filteredObjects;
            this.updatePagination();
        },
		sortBy(column) {
            if (this.sortColumn === column) {
                this.sortAscending = !this.sortAscending;
            } else {
                this.sortColumn = column;
                this.sortAscending = true;
            }
            this.objects.sort((a, b) => {
                let valA, valB;
                switch (column) {
                    case 'name':
                        valA = a.name.toLowerCase();
                        valB = b.name.toLowerCase();
                        break;
                    case 'type':
                        valA = a.type.toLowerCase();
                        valB = b.type.toLowerCase();
                        break;
					case 'model':
                        valA = a.model.toLowerCase();
                        valB = b.model.toLowerCase();
                        break;
					case 'code':
                        valA = a.code.toLowerCase();
                        valB = b.code.toLowerCase();
                        break;
                    case 'serialn':
                        valA = a.serialNumber.toLowerCase();
                        valB = b.serialNumber.toLowerCase();
                        break;
					case 'originCompany':
                        valA = a.originCompany.toLowerCase();
                        valB = b.originCompany.toLowerCase();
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
        async removeObject(objectId) {
          try {
            const response = await deleteObject(this.token, objectId);
            this.loadObjects();
          } catch (error) {
              console.error("Error deleting object:", error);
          }
        },
  	}
}
</script>


<style scoped>
.create-btn {
    background-color: #372F9D;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
	cursor: pointer;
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
.count {
    color: grey;
}
.obj-head {
    display: flex;
    flex-flow: column nowrap;
}
.obj-title {
    padding: 5px 0px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
}
.obj-num {
    padding: 0px 7px;
    margin-right: 3px;
    color: #000000;
    background-color: #8affd4;
    border-radius: 6px;
}  
.filter-div {
    margin: 20px 0;
	display: flex;
    flex-flow: row wrap;
    align-items: center;
    justify-content: space-between;
}
.filter-div select {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
}
table {
	width: 100%;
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
.status {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 5px;
}
.status.disponible {
    background-color: #5cb85c;
}
/* .more-btn {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #888;
} */
.search-div {
	width: 60%;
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
	width: 100%;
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
	margin: 25px 0;
    font-size: 0.8em;
}
.pag-buttons {
    display: flex;
    flex-flow: row nowrap

}
.prev-btn, .next-btn {
    background-color: #879099;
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
