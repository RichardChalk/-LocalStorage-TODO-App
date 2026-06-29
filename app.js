// Hämta HTML-elementen som vi behöver arbeta med i JavaScript.
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");

// Den här nyckeln är namnet vi använder för att spara och läsa to dos i local storage.
const STORAGE_KEY = "beginnerFriendlyTodos";

// Läs in sparade to dos från local storage.
// Om det inte finns några sparade to dos startar vi med en tom array.
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Spara den aktuella todos-arrayen i local storage.
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// Visa alla to dos på sidan.
// Vi kör den här funktionen efter varje skapa, uppdatera eller ta bort-ändring.
function renderTodos() {
  // Töm listan först så att samma saker inte visas flera gånger.
  todoList.innerHTML = "";

  // Visa tomt-meddelandet bara när todos-arrayen inte har några objekt.
  emptyMessage.classList.toggle("show", todos.length === 0);

  todos.forEach(function (todo) {
    // Skapa ett listobjekt för denna to do.
    const li = document.createElement("li");
    li.className = "todo-item";

    // Checkboxen låter användaren markera en to do som klar eller inte klar.
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", function () {
      toggleTodo(todo.id);
    });

    // Detta span-element visar texten för en to do.
    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    // Lägg till en klar-stil om denna to do är ikryssad.
    if (todo.completed) {
      text.classList.add("completed");
    }

    // Edit-knappen låter användaren ändra texten för denna to do.
    const editButton = document.createElement("button");
    editButton.className = "small-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", function () {
      showEditInput(todo.id, li);
    });

    // Delete-knappen tar bort denna to do helt.
    const deleteButton = document.createElement("button");
    deleteButton.className = "small-button delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      deleteTodo(todo.id);
    });

    // Lägg alla delar i listobjektet och lägg sedan ut det på sidan.
    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(editButton);
    li.appendChild(deleteButton);
    todoList.appendChild(li);
  });
}

// Skapa en ny to do och lägg till den i todos-arrayen.
function addTodo(text) {
  const newTodo = {
    // Date.now() ger oss ett enkelt unikt id baserat på aktuell tid.
    id: Date.now(),
    text: text,
    completed: false
  };

  // Lägg till den nya to don, spara arrayen och uppdatera listan på sidan.
  todos.push(newTodo);
  saveTodos();
  renderTodos();
}

// Ändra en to do från inte klar till klar, eller från klar till inte klar.
function toggleTodo(id) {
  todos = todos.map(function (todo) {
    if (todo.id === id) {
      return {
        id: todo.id,
        text: todo.text,
        completed: !todo.completed
      };
    }

    return todo;
  });

  saveTodos();
  renderTodos();
}

// Ta bort en to do från arrayen.
function deleteTodo(id) {
  todos = todos.filter(function (todo) {
    return todo.id !== id;
  });

  saveTodos();
  renderTodos();
}

// Uppdatera texten för en to do som redan finns.
function updateTodo(id, newText) {
  todos = todos.map(function (todo) {
    if (todo.id === id) {
      return {
        id: todo.id,
        text: newText,
        completed: todo.completed
      };
    }

    return todo;
  });

  saveTodos();
  renderTodos();
}

// Byt ut den vanliga to do-raden mot ett inputfält och save/cancel-knappar.
function showEditInput(id, listItem) {
  const todo = todos.find(function (item) {
    return item.id === id;
  });

  // Töm detta listobjekt så att vi kan visa redigeringskontroller i det.
  listItem.innerHTML = "";

  const editInput = document.createElement("input");
  editInput.className = "edit-input";
  editInput.type = "text";
  editInput.value = todo.text;

  const saveButton = document.createElement("button");
  saveButton.className = "small-button";
  saveButton.textContent = "Save";

  const cancelButton = document.createElement("button");
  cancelButton.className = "small-button delete-button";
  cancelButton.textContent = "Cancel";

  saveButton.addEventListener("click", function () {
    // trim() tar bort extra mellanslag från början och slutet.
    const newText = editInput.value.trim();

    // Spara bara om användaren har skrivit något.
    if (newText !== "") {
      updateTodo(id, newText);
    }
  });

  // Cancel sparar inga ändringar. Den ritar bara om den vanliga listan.
  cancelButton.addEventListener("click", renderTodos);

  listItem.appendChild(editInput);
  listItem.appendChild(saveButton);
  listItem.appendChild(cancelButton);
  editInput.focus();
}

// Lyssna efter att formuläret skickas när användaren klickar Add eller trycker Enter.
todoForm.addEventListener("submit", function (event) {
  // Hindra formuläret från att ladda om sidan.
  event.preventDefault();

  const text = todoInput.value.trim();

  // Lägg bara till en to do om inputfältet inte är tomt.
  if (text !== "") {
    addTodo(text);
    todoInput.value = "";
    todoInput.focus();
  }
});

// Visa sparade to dos så fort sidan laddas.
renderTodos();
