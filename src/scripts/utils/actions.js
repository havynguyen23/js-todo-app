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

export const addTodo = (ctx) => {
  const text = ctx.todoInput.value.trim();
  if (!text) return;

  ctx.todos.unshift({
    id: generateId(),
    text,
    completed: false,
    createdAt: Date.now(),
  });

  ctx.todoInput.value = '';
  ctx.saveTodos(ctx.todos);
  ctx.renderTodo();
  ctx.todoInput.focus();
};

export const toggleTodo = (ctx, id) => {
  const todo = ctx.todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    ctx.saveTodos(ctx.todos);
    ctx.renderTodo();
  }
};

export const removeTodo = (ctx, id) => {
  const el = document.querySelector(`[data-id="${id}"]`);
  if (el) {
    el.classList.add('removing');
    el.addEventListener('animationend', () => {
      ctx.todos = ctx.todos.filter((t) => t.id !== id);
      ctx.saveTodos(ctx.todos);
      ctx.renderTodo();
    });
  }
};

export const startEdit = (ctx, id) => ctx.renderTodo(id);

export const saveEdit = (ctx, id, newText) => {
  const text = newText.trim();
  if (!text) return;

  const todo = ctx.todos.find((t) => t.id === id);
  if (todo) {
    todo.text = text;
    ctx.saveTodos(ctx.todos);
  }
  ctx.renderTodo();
};

export const clearCompleted = (ctx) => {
  ctx.todos = ctx.todos.filter((t) => !t.completed);
  ctx.saveTodos(ctx.todos);
  ctx.renderTodo();
};
