<template>
  <form @submit.prevent="handleSubmit" class="add-todo-form">
    <input
      v-model="newTodo"
      type="text"
      placeholder="What needs to be done?"
      class="todo-input"
      ref="inputRef"
    />
    <button type="submit" class="add-btn" :disabled="!newTodo.trim()">
      Add Todo
    </button>
  </form>
</template>

<script lang="ts">
import { useTodoStore } from '@/interfaces/store/todoStore'
import { ref, onMounted } from 'vue'

export default {
  setup() {
    const newTodo = ref('')
    const inputRef = ref(null)
    const todoStore = useTodoStore()

    onMounted(() => {
      inputRef.value?.focus()
    })

    const handleSubmit = async () => {
      if (!newTodo.value.trim()) return

      try {
        await todoStore.addTodo(newTodo.value.trim())
        newTodo.value = ''
        inputRef.value?.focus()
      } catch (error) {
        // Error is already handled in the store
        console.error('Failed to add todo:', error)
      }
    }

    return { newTodo, inputRef, handleSubmit }
  }
}
</script>

<style scoped>
.add-todo-form {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.todo-input {
  flex: 1;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  transition: border-color 0.2s;
}

.todo-input:focus {
  outline: none;
  border-color: #667eea;
}

.add-btn {
  padding: 0.875rem 1.5rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.add-btn:hover:not(:disabled) {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.add-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
