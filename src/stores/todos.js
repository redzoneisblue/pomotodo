import { defineStore } from 'pinia'



export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [],
    activeTaskId: null,
  }),
  getters: {
    getTodos() {
      return this.todos
    },
    completedTodos() {
      return this.todos.filter(todo => todo.completed)
    }
  },
  actions: {
    addTodo(text) {
      this.todos.push({ text, completed: false, id: Date.now() })
      this.saveTodos()
    },
    removeTodo(id) {
      this.todos = this.todos.filter((todo) => todo.id !== id)
      this.saveTodos()
    },
    toggleTodo(id) {
      const todo = this.todos.find((todo) => todo.id === id)
      if (todo) {
        todo.completed = !todo.completed
        this.saveTodos()
      }
    },
    setActiveTaskId(id) {
      this.activeTaskId = id
    },
    loadTodos() {
      if (typeof window === 'undefined') {
        // Node.js environment
        const fs = require('fs');
        const path = require('path');
        const downloadsFolderPath = path.join(require('os').homedir(), 'Downloads');
        const todosFilePath = path.join(downloadsFolderPath, 'todos.json');

        if (!fs.existsSync(downloadsFolderPath)) {
          fs.mkdirSync(downloadsFolderPath, { recursive: true });
        }

        if (fs.existsSync(todosFilePath)) {
          const todosJson = fs.readFileSync(todosFilePath, 'utf-8');
          this.todos = JSON.parse(todosJson);
        }
      } else {
        // Browser environment
        const storedTodos = localStorage.getItem('todos');
        if (storedTodos) {
          this.todos = JSON.parse(storedTodos);
        }
      }
    },
    saveTodos() {
      if (typeof window === 'undefined') {
        // Node.js environment
        const fs = require('fs');
        const path = require('path');
        const downloadsFolderPath = path.join(require('os').homedir(), 'Downloads');
        const todosFilePath = path.join(downloadsFolderPath, 'todos.json');

        if (!fs.existsSync(downloadsFolderPath)) {
          fs.mkdirSync(downloadsFolderPath, { recursive: true });
        }

        const todosJson = JSON.stringify(this.todos, null, 2);
        fs.writeFileSync(todosFilePath, todosJson, 'utf-8');
      } else {
        // Browser environment
        localStorage.setItem('todos', JSON.stringify(this.todos));
      }
    },
  },
})
