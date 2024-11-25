<template>
    <div class="wf-answers-container">
        <div class="wf-type-title">
            <div class="flag"></div>
            <p></p>
        </div>
        <div class="answers">
            <div class="question-answer">
                <p class="wf-question">Question</p>
                <p class="wf-answer">answer</p>
            </div>
        </div>
    </div>
</template>

<style>
.wf-answers-container{
    width: 826px;
}

.wf-type-title{
    background-color: white;
    color: #372f9d;
    height: 34px;
}

.flag{
    background-color: #372f9d;
    height: 100%;
    width: 34px;
}

.answers{
    padding: 10px;
}

.question-answer{
    background-color: white;
    height: 42px;
    display: flex;
    justify-content: space-between;
}

</style>