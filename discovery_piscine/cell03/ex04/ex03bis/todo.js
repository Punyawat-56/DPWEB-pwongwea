$(function () {
  const $listContainer = $("#ft_list");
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
    const items = $listContainer
      .children("div")
      .map(function () {
        return $(this).text();
      })
      .get();
    saveTodosToCookie(items);
  }

  function createTodoElement(text) {
    const $todoEl = $("<div>").text(text);
    $todoEl.on("click", function () {
      const confirmed = confirm(`Remove "${text}"?`);
      if (confirmed) {
        $(this).remove();
        syncCookieFromDOM();
      }
    });
    return $todoEl;
  }

  function addTodoToTop(text, shouldSave = true) {
    const trimmed = String(text).trim();
    if (!trimmed) return;
    $listContainer.prepend(createTodoElement(trimmed));
    if (shouldSave) {
      syncCookieFromDOM();
    }
  }

  $("#new-btn").on("click", function () {
    const input = prompt("Enter a new TO DO:");
    if (input !== null && input.trim() !== "") {
      addTodoToTop(input, true);
    }
  });

  const savedTodos = getTodosFromCookie();
  for (let i = savedTodos.length - 1; i >= 0; i--) {
    addTodoToTop(savedTodos[i], false);
  }
});
