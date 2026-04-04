// Utils
import { generateId } from './data';

export const getFilteredTodos = (todos, currentFilter) => {
  switch (currentFilter) {
    case 'active':
      return todos.filter((t) => !t.completed);
    case 'completed':
      return todos.filter((t) => t.completed);
    default:
      return todos;
  }
};

export const addTodo = (todoStore) => {
  const text = todoStore.todoInput.value.trim();
  if (!text) return;

  todoStore.todos.unshift({
    id: generateId(),
    text,
    completed: false,
    createdAt: Date.now(),
  });

  todoStore.todoInput.value = '';
  todoStore.saveTodos(todoStore.todos);
  todoStore.renderTodo();
  todoStore.todoInput.focus();
};

export const toggleTodo = (todoStore, id) => {
  const todo = todoStore.todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    todoStore.saveTodos(todoStore.todos);
    todoStore.renderTodo();
  }
};

export const removeTodo = (todoStore, id) => {
  const el = document.querySelector(`[data-id="${id}"]`);
  if (el) {
    el.classList.add('removing');
    el.addEventListener('animationend', () => {
      todoStore.todos = todoStore.todos.filter((t) => t.id !== id);
      todoStore.saveTodos(todoStore.todos);
      todoStore.renderTodo();
    });
  }
};

export const startEdit = (todoStore, id) => todoStore.renderTodo(id);

export const saveEdit = (todoStore, id, newText) => {
  const text = newText.trim();
  if (!text) return;

  const todo = todoStore.todos.find((t) => t.id === id);
  if (todo) {
    todo.text = text;
    todoStore.saveTodos(todoStore.todos);
  }
  todoStore.renderTodo();
};

export const clearCompleted = (todoStore) => {
  todoStore.todos = todoStore.todos.filter((t) => !t.completed);
  todoStore.saveTodos(todoStore.todos);
  todoStore.renderTodo();
};
