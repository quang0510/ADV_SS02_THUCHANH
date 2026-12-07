const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, items: [] };
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function parseId(raw) {
  if (!raw || !/^[1-9]\d*$/.test(raw)) {
    fail('Số việc không hợp lệ.');
  }
  return Number(raw);
}

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const title = args[0];
  if (typeof title !== 'string' || title.trim() === '') {
    fail('Tên việc không được rỗng.');
  }
  const data = loadData();
  const id = data.nextId;
  data.nextId += 1;
  data.items.push({ id, title: title.trim(), done: false });
  saveData(data);
  console.log(`Đã thêm #${id}: ${title.trim()}`);
} else if (command === 'list') {
  const data = loadData();
  if (data.items.length === 0) {
    console.log('Chưa có việc nào.');
  } else {
    const sorted = [...data.items].sort((a, b) => a.id - b.id);
    for (const item of sorted) {
      const mark = item.done ? 'x' : ' ';
      console.log(`#${item.id} [${mark}] ${item.title}`);
    }
  }
} else if (command === 'done') {
  const id = parseId(args[0]);
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.done = true;
  saveData(data);
  console.log(`Đã xong #${id}: ${item.title}`);
} else if (command === 'rename') {
  const id = parseId(args[0]);
  const newTitle = args[1];
  if (typeof newTitle !== 'string' || newTitle.trim() === '') {
    fail('Tên việc mới không được rỗng.');
  }
  const data = loadData();
  const item = data.items.find((t) => t.id === id);
  if (!item) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  item.title = newTitle.trim();
  saveData(data);
  console.log(`Đã đổi tên #${id}: ${item.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename> [tham số]');
}
