import { fakeApi } from '@/infrastructure/api/fakeApi'

export class TodoRepository {
  async fetchTodos() {
    return await fakeApi.fetchTodos()
  }

  async addTodo(todo) {
    return await fakeApi.addTodo(todo)
  }

  async updateTodo(todo) {
    return await fakeApi.updateTodo(todo)
  }

  async deleteTodo(todoId) {
    return await fakeApi.deleteTodo(todoId)
  }
}

// Want to switch to a real API? Just change the implementation:
// import axios from 'axios'
//
// export class TodoRepository {
//   async fetchTodos() {
//     const response = await axios.get('/api/todos')
//     return response.data
//   }
//   // ... rest of the methods
// }