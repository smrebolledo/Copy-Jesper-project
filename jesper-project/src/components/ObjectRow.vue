<template>
<tr>
	<td class="obj-name" @click="openObject"><strong>
        {{ name }}
    </strong></td>
    <td>{{ type }}</td>
    <td>{{ model }}</td>
    <td>{{ code }}</td>
    <td>{{ serialNumber }}</td>
    <td>{{ originCompany }}</td>
    <td class="center-column">
		<button class="open-btn" @click="openObject">
			Ver
			<img src="@/assets/icons/RightCaret-White.svg" class="small-logo" alt="icono" />
		</button>
        <img class="action" src="@/assets/icons/Trash.svg" @click="deleteObject"/>
	</td>
    <!-- <td><button class="more-btn">...</button></td> -->
</tr>
</template>

<script>
import { deleteObject } from '@/api/api';

export default {
    props: {
		'objectId': Number,
        'name': String,
        'type': String,
        'model': String,
        'code': String,
        'serialNumber': String,
        'originCompany': String
    },
    data() {
        return {
            token: sessionStorage.getItem('authToken'),
            info: 'something',
        }
    },
	methods: {
		openObject() {
			this.$emit('open-object', this.objectId);
        },
        deleteObject() {
            this.$emit('delete-object', this.objectId);
        },
        async delete() {
            try {
                const response = await deleteObject(this.token, this.objectId);
                console.log("delete object", response.data);
            } catch (error) {
                console.error("Error deleting object:", error);
            }
        },
	}
}
</script>

<style scoped>
tr {
	background-color: white;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
tr:hover .obj-name {
    color: #372F9D;
    cursor: pointer;
}
td {
	padding: 15px;
	text-align: left;
	vertical-align: center;
	font-size: small;
}
.action {
    display: block;
    margin: auto;
    cursor: pointer;
}
.date {
	color: #879099;
	font-size: small;
}
.small-text {
	font-size: small;
}
.status-pill {
    padding: 3px 5px;
    color: #000000;
    border-radius: 6px;
}
.complete {
	color: #ffffff;
    background-color: #372F9D;
}
.pending {
	color: #000000;
	background-color: #ffe966;
}
.expired {
	color: #000000;
	background-color: #879099;
}
.incomplete {
	color: #000000;
    background-color: #36cd94;
}
.small-logo {
	padding: 0px 0px 0px 0px;
  	max-width: 15px;	
}
.center-column {
    display: flex;
	text-align: center;
    gap: 0px;
    margin-right: 0;
}
.open-btn {
    display: flex;
    align-items: center;
	background-color: #372F9D;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 5px;
    cursor: pointer;
}
.more-btn {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #888;
}
</style>