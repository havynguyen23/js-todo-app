// Utils
import { generateId } from './data';
import { trackEvent } from './analytics';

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
  trackEvent('add_todo');
};

export const toggleTodo = (todoStore, id) => {
  const todo = todoStore.todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    todoStore.saveTodos(todoStore.todos);
    todoStore.renderTodo();
    trackEvent('toggle_todo', { completed: todo.completed });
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
    trackEvent('remove_todo');
  }
};

export const startEdit = (todoStore, id) => {
  todoStore.renderTodo(id);
  trackEvent('start_edit_todo');
};

export const saveEdit = (todoStore, id, newText) => {
  const text = newText.trim();
  if (!text) return;

  const todo = todoStore.todos.find((t) => t.id === id);
  if (todo) {
    todo.text = text;
    todoStore.saveTodos(todoStore.todos);
    trackEvent('save_edit_todo');
  }
  todoStore.renderTodo();
};

export const clearCompleted = (todoStore) => {
  const count = todoStore.todos.filter((t) => t.completed).length;
  todoStore.todos = todoStore.todos.filter((t) => !t.completed);
  todoStore.saveTodos(todoStore.todos);
  todoStore.renderTodo();
  trackEvent('clear_completed', { count });
};
