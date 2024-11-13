<template>
<div class="info-item">
    <h6 >{{ title }}</h6>
    <span>{{ info }}</span>
</div>
</template>

<script>
export default {
    props: {
        'title': String,
        'info': String
    }
}
</script>

<style scoped>
h6 {
    color: #615b78;
}
.info-item {
    display: flex column;
    background-color: white;
    padding: 15px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
</style>