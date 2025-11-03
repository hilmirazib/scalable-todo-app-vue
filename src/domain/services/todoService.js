export function toggleTodoCompletion(todo) {
  return { ...todo, completed: !todo.completed }
}

export function filterTodosByStatus(todos, status) {
  if (status === 'active') {
    return todos.filter(t => !t.completed)
  }
  if (status === 'completed') {
    return todos.filter(t => t.completed)
  }
  return todos
}

export function sortTodosByDate(todos, ascending = false) {
  return [...todos].sort((a, b) => {
    const dateA = new Date(a.createdAt)
    const dateB = new Date(b.createdAt)
    return ascending ? dateA - dateB : dateB - dateA
  })
}