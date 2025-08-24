<template>
  <div class="main-page-container">
    <div class="todo-container">
      <Todo />
    </div>
    <div class="pomodoro-container">
      <Pomodoro />
    </div>
  </div>
</template>

<script setup>
import Todo from './Todo.vue'
import Pomodoro from './Pomodoro.vue'
</script>