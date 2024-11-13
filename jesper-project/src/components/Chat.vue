<template>
<div class="show-chat-box">
    <button id="chat-btn" class="show-chat-btn" @click="showChat">Chat AI</button>
</div>
<div ref="chatWindow" id="chat-window">
    <div class="chat-content">
        <p><strong>Este objeto usa tornillos en su parte superior, ¿cuáles son las medidas de esos tornillos? ¿Cuántos hay?</strong></p>
        <div class="ai-response">
            <p>Según el manual, son tornillos M2×12 y necesitas 2 unidades.</p>
        </div>
    </div>
    <div class="ai-input">
        <input type="text" placeholder="¿En qué puedo ayudarte?" />
        <button class="chat-btn">Enviar</button>
    </div>
</div>    
</template>
  
    
<script>
    export default {
        data() {
            return {
                chatVisible: false,
            };
        },
        methods: {
            showChat() {
                var chat = document.getElementById("chat-window")
                if (this.chatVisible) {
                    chat.style.display= "none";
                    this.chatVisible = false;
                } else {
                    chat.style.display = "grid";
                    this.chatVisible = true;
                }
            }
        }
    }
</script>
    
<style scoped>
.show-chat-box {
    position: absolute;
    bottom: 10px;
    right: 10px;
    
}
.show-chat-btn {
    background-color: #8affd4;
    position: relative;
    bottom: 0%;
    color: #372f9d;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
}   
#chat-window {
    display: none;
    grid-template-rows: 5fr 1fr;
    position: absolute;
    bottom: 10px;
    right: 100px;
    z-index: 1;
    width: 400px;
    height: 200px;
    background-color: #fff;
    padding: 10px 10px 5px 10px;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.chat-content {
    overflow: auto;
}
    
.chat-ai p {
    margin-bottom: 10px;
}
    
.ai-response {
    margin-bottom: 20px;
}
    
.ai-input {
    display: flex;
}
    
.ai-input input {
    flex-grow: 1;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
}
  
.chat-btn {
    background-color: #372F9D;
    color: white;
    border: none;
    padding: 10px;
    border-radius: 5px;
    margin-left: 10px;
}
</style>