<template>
  <div class="todo-list">
    <div v-if="loading" class="loading">
      Loading todos...
    </div>

    <div v-else-if="error" class="error">
      {{ error }}
    </div>

    <div v-else-if="filteredTodos.length === 0" class="empty-state">
      <p>No todos yet. Add one above! 👆</p>
    </div>

    <ul v-else class="todos">
      <li 
        v-for="todo in filteredTodos" 
        :key="todo.id"
        :class="{ completed: todo.completed }"
        class="todo-item"
      >
        <label class="todo-label">
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="toggleTodo(todo)"
            class="todo-checkbox"
          />
          <span class="todo-title">{{ todo.title }}</span>
        </label>
        <button 
          @click="deleteTodo(todo.id)"
          class="delete-btn"
          aria-label="Delete todo"
        >
          ✕
        </button>
      </li>
    </ul>

    <div v-if="todos.length > 0" class="todo-stats">
      <div class="filters">
        <button 
          @click="setFilter('all')"
          :class="{ active: filter === 'all' }"
        >
          All ({{ todos.length }})
        </button>
        <button 
          @click="setFilter('active')"
          :class="{ active: filter === 'active' }"
        >
          Active ({{ activeCount }})
        </button>
        <button 
          @click="setFilter('completed')"
          :class="{ active: filter === 'completed' }"
        >
          Completed ({{ completedCount }})
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { useTodoStore } from '@/interfaces/store/todoStore'
import { storeToRefs } from 'pinia'

export default {
  setup() {
    const todoStore = useTodoStore()
    const { filteredTodos, loading, error, filter, todos, activeCount, completedCount } = storeToRefs(todoStore)

    const toggleTodo = (todo) => {
      todoStore.toggleTodo(todo)
    }

    const deleteTodo = (todoId) => {
      if (confirm('Are you sure you want to delete this todo?')) {
        todoStore.deleteTodo(todoId)
      }
    }

    const setFilter = (newFilter) => {
      todoStore.setFilter(newFilter)
    }

    return { 
      filteredTodos, 
      loading, 
      error, 
      filter,
      todos,
      activeCount,
      completedCount,
      toggleTodo,
      deleteTodo,
      setFilter
    }
  }
}
</script>

<style scoped>
.todo-list {
  width: 100%;
}

.loading, .error, .empty-state {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.error {
  color: #e74c3c;
  background: #fee;
  border-radius: 8px;
}

.todos {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 1px solid #eee;
  transition: background 0.2s;
}

.todo-item:hover {
  background: #f9f9f9;
}

.todo-item.completed .todo-title {
  text-decoration: line-through;
  color: #999;
}

.todo-label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  cursor: pointer;
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.todo-title {
  font-size: 1rem;
  flex: 1;
}

.delete-btn {
  background: #e74c3c;
  color: white;
  border: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.delete-btn:hover {
  background: #c0392b;
  transform: scale(1.1);
}

.todo-stats {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 2px solid #eee;
}

.filters {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

.filters button {
  padding: 0.5rem 1rem;
  border: 2px solid #ddd;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 0.9rem;
}

.filters button:hover {
  border-color: #667eea;
}

.filters button.active {
  background: #667eea;
  color: white;
  border-color: #667eea;
}
</style>