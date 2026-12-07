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

function validateDue(raw) {
  if (typeof raw !== 'string') {
    fail('Thiếu ngày hạn sau --due.');
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!match) {
    fail('Ngày hạn phải có dạng YYYY-MM-DD.');
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() + 1 !== month ||
    dt.getUTCDate() !== day
  ) {
    fail(`Ngày hạn không tồn tại: ${raw}.`);
  }
  return raw;
}

const [, , command, ...args] = process.argv;

if (command === 'add') {
  const title = args[0];
  if (typeof title !== 'string' || title.trim() === '') {
    fail('Tên việc không được rỗng.');
  }
  let due = null;
  if (args.length > 1) {
    if (args[1] === '--due') {
      if (args.length !== 3) {
        fail('Thiếu ngày hạn sau --due.');
      }
      due = validateDue(args[2]);
    } else {
      fail(`Tham số không hợp lệ: ${args[1]}.`);
    }
  }
  const data = loadData();
  const id = data.nextId;
  data.nextId += 1;
  const item = { id, title: title.trim(), done: false };
  if (due) item.due = due;
  data.items.push(item);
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
      const duePart = item.due ? ` (hạn ${item.due})` : '';
      console.log(`#${item.id} [${mark}] ${item.title}${duePart}`);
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
} else if (command === 'delete') {
  const id = parseId(args[0]);
  const data = loadData();
  const index = data.items.findIndex((t) => t.id === id);
  if (index === -1) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.items.splice(index, 1);
  saveData(data);
  console.log(`Đã xóa #${id}: ${removed.title}`);
} else {
  fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');
}
