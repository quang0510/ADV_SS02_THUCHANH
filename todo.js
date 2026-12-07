const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadStore() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, todos: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveStore(store) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2) + '\n', 'utf8');
}

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

function parseId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) {
    fail('Số việc phải là số nguyên dương.');
  }
  return Number(raw);
}

function cleanTitle(raw) {
  if (typeof raw !== 'string' || raw.trim() === '') {
    fail('Tên việc không được rỗng.');
  }
  return raw.trim();
}

function parseDue(raw) {
  if (typeof raw !== 'string') fail('Thiếu ngày hạn sau --due.');
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!m) fail('Ngày hạn phải có dạng YYYY-MM-DD.');
  const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() + 1 !== mo || dt.getUTCDate() !== d) {
    fail(`Ngày hạn không có thật: ${raw}.`);
  }
  return raw;
}

const [, , cmd, ...args] = process.argv;

switch (cmd) {
  case 'add': {
    const title = cleanTitle(args[0]);
    let due = null;
    if (args.length > 1) {
      if (args[1] !== '--due' || args.length !== 3) {
        fail('Cú pháp đúng: add "<tên việc>" [--due YYYY-MM-DD]');
      }
      due = parseDue(args[2]);
    }
    const store = loadStore();
    const id = store.nextId;
    store.nextId += 1;
    const todo = { id, title, done: false };
    if (due) todo.due = due;
    store.todos.push(todo);
    saveStore(store);
    console.log(`Đã thêm #${id}: ${title}`);
    break;
  }
  case 'list': {
    const store = loadStore();
    if (store.todos.length === 0) {
      console.log('Chưa có việc nào.');
    } else {
      const sorted = [...store.todos].sort((a, b) => a.id - b.id);
      for (const t of sorted) {
        const suffix = t.due ? ` (hạn ${t.due})` : '';
        console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${suffix}`);
      }
    }
    break;
  }
  case 'done': {
    const id = parseId(args[0]);
    const store = loadStore();
    const todo = store.todos.find(t => t.id === id);
    if (!todo) fail(`Không tìm thấy việc #${id}.`);
    todo.done = true;
    saveStore(store);
    console.log(`Đã xong #${id}: ${todo.title}`);
    break;
  }
  case 'rename': {
    const id = parseId(args[0]);
    const title = cleanTitle(args[1]);
    const store = loadStore();
    const todo = store.todos.find(t => t.id === id);
    if (!todo) fail(`Không tìm thấy việc #${id}.`);
    todo.title = title;
    saveStore(store);
    console.log(`Đã đổi tên #${id}: ${todo.title}`);
    break;
  }
  case 'delete': {
    const id = parseId(args[0]);
    const store = loadStore();
    const index = store.todos.findIndex(t => t.id === id);
    if (index === -1) fail(`Không tìm thấy việc #${id}.`);
    const [removed] = store.todos.splice(index, 1);
    saveStore(store);
    console.log(`Đã xóa #${id}: ${removed.title}`);
    break;
  }
  default:
    fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
