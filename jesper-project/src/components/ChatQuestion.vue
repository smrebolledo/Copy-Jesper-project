<template>
<div class="msg-div">
    <p>{{ text }}</p>
    <div class="icon-div">
        <img src="@/assets/icons/User.svg" class="small-logo" alt="icono" />
    </div>
</div>
</template>
    
<script>
export default {
    props: {
        'text': String
    }
}
</script>
    
<style scoped>
p {
    font-size: 0.8em;
}
.msg-div {
    margin-left: 20px;
    display: grid;
    grid-template-columns: 9fr 1fr;
    padding: 10px 0px;
}
.icon-div {
    display: flex;
    flex-flow: column-reverse;
    align-items: center;
}
.small-logo {
  max-width: 25px;
  border-radius: 25px;
  background-color: #d0d0d1;
}
</style>