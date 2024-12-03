<template>
<tr>
	<td class="obj-name" @click="openObject"><strong>
        {{ name }}
    </strong></td>
    <td>{{ type }}</td>
    <td>{{ model }}</td>
    <td>{{ code }}</td>
    <td>{{ serialNumber }}</td>
    <td>{{ company }}</td>
    <td class="center-column">
		<button class="open-btn" @click="openObject">
			Ver
			<img src="@/assets/icons/RightCaret-White.svg" class="small-logo" alt="icono" />
		</button>
	</td>
    <!-- <td><button class="more-btn">...</button></td> -->
</tr>
</template>

<script>
export default {
    props: {
		'objectId': Number,
        'name': String,
        'type': String,
        'model': String,
        'code': String,
        'serialNumber': String,
        'company': String
    },
    data() {
        return {
            info: 'something',
        }
    },
	methods: {
		openObject() {
			this.$emit('open-object', this.objectId);
        }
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
	text-align: center;
}
.open-btn {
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