<template>
	<tr>
		<td class="date">
			{{ updated }}
		</td>
		<td class="author">
			{{ author }}
		</td>
		<td>
			<strong>{{ workflow }}</strong>
		</td>
		<td>
			<ProgressCircle :progress="progress"/>
		</td>
		<td class="center-column">
			<h6 :class="['status-pill', progressClass]">{{ status }}</h6>
		</td>
		<td class="center-column">
			<button class="open-btn" @click="openExec">
				Ver
				<img src="@/assets/icons/RightCaret-White.svg" class="small-logo" alt="icono" />
			</button>
		</td>
	</tr>
</template>

<script>
import ProgressCircle from './ProgressCircle.vue';
export default {
	components: {
		ProgressCircle
	},
    props: {
        'updated': String,
        'author': String,
        'workflow': String,
        'progress': Number,
        'status': String
    },
    data() {
        return {
            info: 'something',
        }
    },
	computed: {
        progressClass() {
			if (this.status === "Completado") { return 'complete' }
			else if (this.status === "Expirado") { return 'expired' }
			else if (this.status === "Pendiente") { return 'pending' }
            return 'incomplete';
        },
    },
	methods: {
		openExec(object) {
            this.$router.push({
                name: 'DetalleEjecucion',
            })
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
td {
	padding: 15px;
	text-align: left;
	vertical-align: center;
	font-size: medium;
}
.date {
	color: #879099;
	font-size: small;
}
.author {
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
</style>