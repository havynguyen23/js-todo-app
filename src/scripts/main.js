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
import { trackEvent } from './utils/analytics';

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

  const todoStore = {
    get todos() {
      return todos;
    },
    set todos(newTodos) {
      todos = newTodos;
    },
    todoInput,
    saveTodos,
    renderTodo,
  };

  // Event listeners
  addBtn.addEventListener('click', () => addTodo(todoStore));

  todoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTodo(todoStore);
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderTodo();
      trackEvent('filter_todos', { filter: currentFilter });
    });
  });

  clearCompletedBtn.addEventListener('click', () => clearCompleted(todoStore));

  todoList.addEventListener('change', (e) => {
    const id = e.target.dataset.toggle;
    if (id) toggleTodo(todoStore, id);
  });

  todoList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-edit]');
    if (btn) return startEdit(todoStore, btn.dataset.edit);

    const delBtn = e.target.closest('[data-delete]');
    if (delBtn) return removeTodo(todoStore, delBtn.dataset.delete);
  });

  todoList.addEventListener('dblclick', (e) => {
    const span = e.target.closest('[data-dblclick-edit]');
    if (span) startEdit(todoStore, span.dataset.dblclickEdit);
  });

  todoList.addEventListener(
    'blur',
    (e) => {
      const id = e.target.dataset.saveEdit;
      if (id) saveEdit(todoStore, id, e.target.value);
    },
    true,
  );

  todoList.addEventListener('keydown', (e) => {
    const id = e.target.dataset.saveEdit;
    if (!id) return;
    if (e.key === 'Enter') saveEdit(todoStore, id, e.target.value);
    if (e.key === 'Escape') renderTodo();
  });

  // Init
  todos = loadTodos();
  renderTodo();
});
