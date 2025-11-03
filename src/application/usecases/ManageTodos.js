import { Todo } from '@/domain/models/Todo'

export class ManageTodos {
  constructor(todoRepository) {
    this.todoRepository = todoRepository
  }

  async getAllTodos() {
    try {
      return await this.todoRepository.fetchTodos()
    } catch (error) {
      console.error('Failed to fetch todos:', error)
      throw new Error('Unable to load todos. Please try again.')
    }
  }

  async createTodo(title) {
    if (!title || title.trim().length < 3) {
      throw new Error('Todo must be at least 3 characters long')
    }

    const newTodo = new Todo(Date.now(), title)

    try {
      await this.todoRepository.addTodo(newTodo)
      return newTodo
    } catch (error) {
      console.error('Failed to create todo:', error)
      throw new Error('Unable to create todo. Please try again.')
    }
  }

  async toggleTodoStatus(todo) {
    const updatedTodo = { ...todo, completed: !todo.completed }

    try {
      await this.todoRepository.updateTodo(updatedTodo)
      return updatedTodo
    } catch (error) {
      console.error('Failed to update todo:', error)
      throw new Error('Unable to update todo. Please try again.')
    }
  }

  async removeTodo(todoId) {
    try {
      await this.todoRepository.deleteTodo(todoId)
    } catch (error) {
      console.error('Failed to delete todo:', error)
      throw new Error('Unable to delete todo. Please try again.')
    }
  }
}