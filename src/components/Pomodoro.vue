<template>
  <div class="pomodoro-container">
    <h1>Pomodoro Timer</h1>
    <div class="pomodoro-timer" :class="{ 'work-mode': isWorkTime, 'rest-mode': !isWorkTime }">{{ formatTime }}</div>
    <div class="pomodoro-buttons">
      <button @click="startTimer" v-if="!isRunning">Start</button>
      <button @click="stopTimer" v-if="isRunning">Stop</button>
      <button @click="resetTimer()">Reset</button>
      <button @click="toggleMode">{{ isWorkTime ? 'Switch to Rest' : 'Switch to Work' }}</button>
    </div>
    <div v-if="activeTask" class="active-task-display">
      <p>Working on: {{ activeTask.text }}</p>
      <button @click="completeActiveTask">Complete Task</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted, watch } from 'vue'
import { useTodoStore } from '../stores/todos'
import { storeToRefs } from 'pinia'
import { toast } from 'vue3-toastify'

const store = useTodoStore()
const { activeTaskId, todos } = storeToRefs(store)
const { toggleTodo, setActiveTaskId } = store

const workTime = 25 * 60 // 25 minutes
const breakTime = 5 * 60 // 5 minutes

const time = ref(workTime)
const isRunning = ref(false)
const isWorkTime = ref(true)
let timer = null

const formatTime = computed(() => {
  const minutes = Math.floor(time.value / 60)
  const seconds = time.value % 60
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

const activeTask = computed(() => {
  return todos.value.find(todo => todo.id === activeTaskId.value)
})

const startTimer = () => {
  isRunning.value = true
  timer = setInterval(() => {
    if (time.value > 0) {
      time.value--
    } else {
      if (isWorkTime.value) {
        toggleTodo(activeTaskId.value)
        setActiveTaskId(null)
        toast.success('Task completed!')
      }
      isWorkTime.value = !isWorkTime.value
      time.value = isWorkTime.value ? workTime : breakTime
    }
  }, 1000)
}

const stopTimer = () => {
  isRunning.value = false
  clearInterval(timer)
}

const resetTimer = (mode = null) => {
  stopTimer()
  if (mode === 'work') {
    isWorkTime.value = true
    time.value = workTime
  } else if (mode === 'break') {
    isWorkTime.value = false
    time.value = breakTime
  } else {
    isWorkTime.value = true
    time.value = workTime
  }
}

const toggleMode = () => {
  stopTimer()
  isWorkTime.value = !isWorkTime.value
  time.value = isWorkTime.value ? workTime : breakTime
}

const completeActiveTask = () => {
  if (activeTaskId.value) {
    toggleTodo(activeTaskId.value)
    setActiveTaskId(null)
    resetTimer()
    toast.success('Task completed manually!')
  }
}

watch(activeTaskId, (newVal) => {
  if (newVal) {
    resetTimer()
    startTimer()
  }
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>
