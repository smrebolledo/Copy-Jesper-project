<template>
<div class="msg-div">
    <div class="icon-div">
        <img src="@/assets/icons/Sparkle.svg" class="small-logo" alt="icono" />
    </div>
    <p>{{ text }}</p>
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
    margin-right: 20px;
    display: grid;
    grid-template-columns: 1fr 9fr;
    padding: 10px 0px;
}
.icon-div {
    display: flex;
    flex-flow: column-reverse;
}
.small-logo {
  max-width: 25px;
  border-radius: 25px;
  background-color: #8affd4;
  /* border-color: #8affd4;
  border-width: 10px; */
}
</style>