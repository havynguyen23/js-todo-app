// Styles
import '../styles/main.css';

// Utils
import { getElementById, querySelectorAll } from './utils/dom';
import { generateId } from './utils/data';
import { loadTodos, saveTodos } from './utils/storage';
import { render } from './utils/render';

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

  const addTodo = () => {
    const text = todoInput.value.trim();
    if (!text) return;

    todos.unshift({
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    });

    todoInput.value = '';
    saveTodos(todos);
    renderTodo();
    todoInput.focus();
  };

  addBtn.addEventListener('click', addTodo);

  todos = loadTodos();
  renderTodo();
});
