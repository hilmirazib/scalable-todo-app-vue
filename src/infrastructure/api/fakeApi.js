// Simulating a backend API with localStorage
const STORAGE_KEY = 'todos_clean_arch'

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

let todos = [
  { id: 1, title: 'Learn Vue.js fundamentals', completed: true, createdAt: new Date('2025-01-01').toISOString() },
  { id: 2, title: 'Master Clean Architecture', completed: false, createdAt: new Date('2025-01-02').toISOString() },
  { id: 3, title: 'Build a production app', completed: false, createdAt: new Date('2025-01-03').toISOString() }
]

// Load from localStorage on init
const stored = localStorage.getItem(STORAGE_KEY)
if (stored) {
  todos = JSON.parse(stored)
}

const saveTodos = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export const fakeApi = {
  async fetchTodos() {
    await delay(300) // Simulate network delay
    return [...todos]
  },

  async addTodo(todo) {
    await delay(200)
    todos.push(todo)
    saveTodos()
    return todo
  },

  async updateTodo(updatedTodo) {
    await delay(200)
    const index = todos.findIndex(t => t.id === updatedTodo.id)
    if (index === -1) {
      throw new Error('Todo not found')
    }
    todos[index] = updatedTodo
    saveTodos()
    return updatedTodo
  },

  async deleteTodo(todoId) {
    await delay(200)
    const index = todos.findIndex(t => t.id === todoId)
    if (index === -1) {
      throw new Error('Todo not found')
    }
    todos.splice(index, 1)
    saveTodos()
  }
}