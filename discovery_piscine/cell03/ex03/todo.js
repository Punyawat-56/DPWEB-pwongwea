const listContainer = document.getElementById("ft_list");
const newButton = document.getElementById("new-btn");
const COOKIE_NAME = "ft_todo_list";

function getTodosFromCookie() {
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  for (const item of cookies) {
    const eqIndex = item.indexOf("=");
    if (eqIndex === -1) continue;
    const name = item.slice(0, eqIndex);
    if (name === COOKIE_NAME) {
      const rawVal = decodeURIComponent(item.slice(eqIndex + 1));
      try {
        const parsed = JSON.parse(rawVal);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
  }
  return [];
}

function saveTodosToCookie(todos) {
  const encoded = encodeURIComponent(JSON.stringify(todos));
  const maxAge = 60 * 60 * 24 * 30;
  document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

function syncCookieFromDOM() {
  const items = Array.from(listContainer.children).map((el) => el.textContent);
  saveTodosToCookie(items);
}

function createTodoElement(text) {
  const todoEl = document.createElement("div");
  todoEl.textContent = text;
  todoEl.addEventListener("click", () => {
    const confirmed = confirm(`Remove "${text}"?`);
    if (confirmed) {
      todoEl.remove();
      syncCookieFromDOM();
    }
  });
  return todoEl;
}

function addTodoToTop(text, shouldSave = true) {
  const trimmed = text.trim();
  if (!trimmed) return;
  const element = createTodoElement(trimmed);
  listContainer.prepend(element);
  if (shouldSave) {
    syncCookieFromDOM();
  }
}

newButton.addEventListener("click", () => {
  const input = prompt("Enter a new TO DO:");
  if (input !== null && input.trim() !== "") {
    addTodoToTop(input, true);
  }
});

// โหลดรายการจาก cookie เมื่อเปิดหน้าเว็บ (รายการแรกใน array อยู่บนสุด)
const savedTodos = getTodosFromCookie();
for (let i = savedTodos.length - 1; i >= 0; i--) {
  addTodoToTop(savedTodos[i], false);
}
