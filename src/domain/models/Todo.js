export class Todo {
  constructor(id, title, completed = false) {
    if (!title || title.trim().length === 0) {
      throw new Error('Todo title cannot be empty')
    }

    this.id = id
    this.title = title.trim()
    this.completed = completed
    this.createdAt = new Date().toISOString()
  }

  toggle() {
    return new Todo(this.id, this.title, !this.completed)
  }

  isOverdue(dueDate) {
    if (!dueDate) return false
    return new Date() > new Date(dueDate) && !this.completed
  }
}