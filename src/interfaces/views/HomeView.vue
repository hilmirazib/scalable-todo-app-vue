<template>
  <div class="home-view">
    <header class="app-header">
      <h1 class="app-title">📝 My Todo App</h1>
      <p class="app-subtitle">Built with Clean Architecture</p>
    </header>

    <main class="app-main">
      <div class="todo-container">
        <AddTodo />
        <TodoList />
      </div>
    </main>
  </div>
</template>

<script lang="ts">
import AddTodo from '@/interfaces/components/AddTodo.vue'
import TodoList from '@/interfaces/components/TodoList.vue'
import { useTodoStore } from '@/interfaces/store/todoStore'
import { onMounted } from 'vue'

export default {
  components: { AddTodo, TodoList },
  
  setup() {
    const todoStore = useTodoStore()
    
    onMounted(() => {
      todoStore.fetchTodos()
    })

    return {}
  }
}
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.app-header {
  text-align: center;
  color: white;
  margin-bottom: 2rem;
}

.app-title {
  font-size: 2.5rem;
  margin: 0 0 0.5rem 0;
  font-weight: 800;
}

.app-subtitle {
  font-size: 1.1rem;
  margin: 0;
  opacity: 0.9;
}

.app-main {
  display: flex;
  justify-content: center;
}

.todo-container {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  width: 100%;
  max-width: 600px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}
</style>