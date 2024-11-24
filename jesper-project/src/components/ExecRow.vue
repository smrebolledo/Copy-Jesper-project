<template>
	<tr>
		<td>
			{{ updated }}
		</td>
		<td>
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
        // 'title': String,
        'updated': String,
        'author': String,
        'workflow': String,
        'progress': String,
        'status': String
    },
    data() {
        return {
            info: 'something',
        }
    },
	computed: {
        progressClass() {
            return this.progress === 100 ? 'complete' : 'incomplete';
        },
    },
}
</script>

<style scoped>
tr {
	background-color: white;
    /* padding: 15px; */
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
	/* margin-bottom: 10px; */
}
td {
	/* border: none; */
	padding: 15px;
	text-align: left;
	vertical-align: center;
	/* margin: 5px 5px; */
	font-size: medium;
}
.status-pill {
    padding: 3px 5px;
    /* margin-right: 3px; */
    color: #000000;
    /* background-color: #8affd4; */
    border-radius: 6px;
}
.complete {
	color: #ffffff;
    background-color: #372F9D;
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
    padding: 10px 15px;
    border-radius: 5px;
    cursor: pointer;
}
</style>