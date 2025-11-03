import { defineStore } from 'pinia'
import { ManageTodos } from '@/application/usecases/ManageTodos'
import { TodoRepository } from '@/infrastructure/repositories/TodoRepository'

const todoRepository = new TodoRepository()
const manageTodos = new ManageTodos(todoRepository)

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [],
    loading: false,
    error: null,
    filter: 'all' // 'all', 'active', 'completed'
  }),

  getters: {
    filteredTodos: (state) => {
      if (state.filter === 'active') {
        return state.todos.filter(t => !t.completed)
      }
      if (state.filter === 'completed') {
        return state.todos.filter(t => t.completed)
      }
      return state.todos
    },

    completedCount: (state) => {
      return state.todos.filter(t => t.completed).length
    },

    activeCount: (state) => {
      return state.todos.filter(t => !t.completed).length
    }
  },

  actions: {
    async fetchTodos() {
      this.loading = true
      this.error = null

      try {
        this.todos = await manageTodos.getAllTodos()
      } catch (error) {
        this.error = error.message
      } finally {
        this.loading = false
      }
    },

    async addTodo(title) {
      this.error = null

      try {
        const newTodo = await manageTodos.createTodo(title)
        this.todos.push(newTodo)
      } catch (error) {
        this.error = error.message
        throw error
      }
    },

    async toggleTodo(todo) {
      this.error = null

      try {
        const updatedTodo = await manageTodos.toggleTodoStatus(todo)
        const index = this.todos.findIndex(t => t.id === todo.id)
        if (index !== -1) {
          this.todos[index] = updatedTodo
        }
      } catch (error) {
        this.error = error.message
      }
    },

    async deleteTodo(todoId) {
      this.error = null

      try {
        await manageTodos.removeTodo(todoId)
        this.todos = this.todos.filter(t => t.id !== todoId)
      } catch (error) {
        this.error = error.message
      }
    },

    setFilter(filter) {
      this.filter = filter
    }
  }
})