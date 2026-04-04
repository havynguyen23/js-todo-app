// Styles
import '../styles/main.css';

// Utils
import { getElementById, querySelectorAll } from './utils/dom';
import { loadTodos, saveTodos } from './utils/storage';
import { render } from './utils/render';

// Actions
import {
  addTodo,
  toggleTodo,
  removeTodo,
  startEdit,
  saveEdit,
  clearCompleted,
} from './utils/actions';

document.addEventListener('DOMContentLoaded', () => {
  const todoInput = getElementById('todoInput');
  const addBtn = getElementById('addBtn');
  const todoList = getElementById('todoList');
  const statsText = getElementById('statsText');
  const clearCompletedBtn = getElementById('clearCompleted');
  const filterBtns = querySelectorAll('.filter-btn');

  let todos = [];
  let currentFilter = 'all';

  const state = () => ({
    todos,
    currentFilter,
    todoList,
    statsText,
    clearCompletedBtn,
  });
  const renderTodo = (editingId) => render(state(), editingId);

  const ctx = {
    get todos() {
      return todos;
    },
    set todos(v) {
      todos = v;
    },
    todoInput,
    saveTodos,
    renderTodo,
  };

  // Event listeners
  addBtn.addEventListener('click', () => addTodo(ctx));

  todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTodo(ctx);
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTodo();
    });
  });

  clearCompletedBtn.addEventListener('click', () => clearCompleted(ctx));

  todoList.addEventListener('change', (e) => {
    const id = e.target.dataset.toggle;
    if (id) toggleTodo(ctx, id);
  });

  todoList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-edit]');
    if (btn) return startEdit(ctx, btn.dataset.edit);

    const delBtn = e.target.closest('[data-delete]');
    if (delBtn) return removeTodo(ctx, delBtn.dataset.delete);
  });

  todoList.addEventListener('dblclick', (e) => {
    const span = e.target.closest('[data-dblclick-edit]');
    if (span) startEdit(ctx, span.dataset.dblclickEdit);
  });

  todoList.addEventListener(
    'blur',
    (e) => {
      const id = e.target.dataset.saveEdit;
      if (id) saveEdit(ctx, id, e.target.value);
    },
    true,
  );

  todoList.addEventListener('keydown', (e) => {
    const id = e.target.dataset.saveEdit;
    if (!id) return;
    if (e.key === 'Enter') saveEdit(ctx, id, e.target.value);
    if (e.key === 'Escape') renderTodo();
  });

  // Init
  todos = loadTodos();
  renderTodo();
});
