// Styles
import '../styles/main.css';

// Utils
import { getElementById, querySelectorAll } from './utils/dom';

const todoInput = getElementById('todoInput');
const addBtn = getElementById('addBtn');
const todoList = getElementById('todoList');
const statsText = getElementById('statsText');
const clearCompletedBtn = getElementById('clearCompleted');
const filterBtns = querySelectorAll('.filter-btn');

let todos = [];
let currentFilter = 'all';
