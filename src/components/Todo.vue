<template>
  <div>
    <h1>Todo List</h1>
    <input type="text" v-model="newTodo" @keyup.enter="addTodo" placeholder="Add a new todo">
    <TransitionGroup name="todo-list" tag="ul">
      <li v-for="todo in incompleteTodos" :key="todo.id" :class="{ completed: todo.completed }">
        <input type="checkbox" :checked="todo.completed" @change="toggleTodo(todo.id)">
        <label>{{ todo.text }}</label>
        <div style="margin-left: auto;">
          <button @click="startTask(todo.id)">Start</button>
          <button @click="removeTodo(todo.id)">Remove</button>
        </div>
      </li>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useTodoStore } from '../stores/todos'
import { storeToRefs } from 'pinia'
import { toast } from 'vue3-toastify'

const store = useTodoStore()
const { getTodos } = storeToRefs(store)
const { addTodo: addTodoAction, removeTodo: removeTodoAction, toggleTodo, loadTodos, setActiveTaskId } = store

const newTodo = ref('')

const incompleteTodos = computed(() => {
  return getTodos.value.filter(todo => !todo.completed)
})

const addTodo = () => {
  if (newTodo.value.trim()) {
    addTodoAction(newTodo.value)
    toast.success('Task added successfully!')
    newTodo.value = ''
  }
}

const removeTodo = (id) => {
  removeTodoAction(id)
  toast.info('Task removed.')
}

const startTask = (id) => {
  setActiveTaskId(id)
}

onMounted(() => {
  loadTodos()
})
</script>

<style scoped>
.todo-list-enter-active,
.todo-list-leave-active {
  transition: all 0.5s ease;
}

.todo-list-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.todo-list-leave-to {
  opacity: 0;
  transform: translateX(-30px); /* subtle slide out to the left */
}

.todo-list-leave-active {
  position: absolute;
}

ul {
  max-height: 400px; /* Absolute height */
  overflow-y: auto;
}
</style>
