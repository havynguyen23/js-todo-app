// Styles
import '../styles/main.css';

// Utils
import { getElementById, querySelectorAll } from './utils/dom';
import { generateId } from './utils/data';
import { saveTodos } from './utils/storage';
import { getFilteredTodos } from './utils/actions';

document.addEventListener('DOMContentLoaded', () => {
  const todoInput = getElementById('todoInput');
  const addBtn = getElementById('addBtn');
  const todoList = getElementById('todoList');
  const statsText = getElementById('statsText');
  const clearCompletedBtn = getElementById('clearCompleted');
  const filterBtns = querySelectorAll('.filter-btn');

  let todos = [];
  let currentFilter = 'all';

  const escapeHtml = (str) => {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  };

  const render = (editingId = null) => {
    const filtered = getFilteredTodos(todos, currentFilter);
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;

    // Update stats
    statsText.textContent = `${active} active, ${completed} done`;
    clearCompletedBtn.style.display = completed > 0 ? 'inline' : 'none';

    // Render items
    if (filtered.length === 0) {
      const messages = {
        all: 'No todos yet. Add one above!',
        active: 'No active todos. Nice work!',
        completed: 'No completed todos yet.',
      };
      todoList.innerHTML = `
        <div class="empty-state">
          <div class="icon">${currentFilter === 'active' ? '\u{1F389}' : currentFilter === 'completed' ? '\u{1F4CB}' : '\u{270F}\uFE0F'}</div>
          <p>${messages[currentFilter]}</p>
        </div>`;
      return;
    }

    todoList.innerHTML = filtered
      .map((todo) => {
        const isEditing = editingId === todo.id;

        return `
        <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
          <label class="checkbox">
            <input type="checkbox" ${todo.completed ? 'checked' : ''} data-toggle="${todo.id}" />
            <span class="checkmark"></span>
          </label>
          ${
            isEditing
              ? `<input class="edit-input" id="editInput" value="${todo.text.replace(/"/g, '&quot;')}"
                   data-save-edit="${todo.id}" />`
              : `<span class="todo-text" data-dblclick-edit="${todo.id}">${escapeHtml(todo.text)}</span>`
          }
          <div class="actions">
            ${
              isEditing
                ? ''
                : `
              <button class="btn-icon btn-edit" data-edit="${todo.id}" title="Edit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </button>
              <button class="btn-icon btn-delete" data-delete="${todo.id}" title="Delete">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                  <path d="M10 11v6"/><path d="M14 11v6"/>
                  <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                </svg>
              </button>`
            }
          </div>
        </div>`;
      })
      .join('');

    // Focus edit input if editing
    if (editingId) {
      const input = getElementById('editInput');
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }
  };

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
    render();
    todoInput.focus();
  };

  addBtn.addEventListener('click', addTodo);

  render();
});
