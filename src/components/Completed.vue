<template>
  <div>
    <h1>Completed Tasks</h1>
    <ul>
      <li v-for="todo in completedTodos" :key="todo.id">
        {{ todo.text }}
        <button @click="removeTodo(todo.id)" style="margin-left: auto;">Remove</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useTodoStore } from '../stores/todos'
import { storeToRefs } from 'pinia'
import { toast } from 'vue3-toastify'

const store = useTodoStore()
const { completedTodos } = storeToRefs(store)
const { removeTodo: removeTodoAction } = store

const removeTodo = (id) => {
  removeTodoAction(id)
  toast.info('Task removed.')
}
</script>

<style scoped>
div {
  padding: 2rem;
}

h1 {
  margin-bottom: 1.5rem;
  color: var(--nuxt-green);
}

ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li {
  background-color: var(--nuxt-dark-bg);
  padding: 1rem;
  margin-bottom: 0.5rem;
  border-radius: 0.5rem;
  color: var(--nuxt-text-color);
  border: 1px solid var(--nuxt-border-color);
  display: flex;
  align-items: center;
}
</style>
