// PromptForge — simple prompt manager (plain JavaScript, easy to edit)
// Prompts are stored in the browser with localStorage.

const STORAGE_KEY = "promptforge_prompts_v1";

// Sample prompts shown only the first time. They are labelled "Sample"
// so it is clear they are examples, not real user data.
const SAMPLE_PROMPTS = [
  {
    id: "sample-1",
    title: "Sample: Website idea for a small shop",
    category: "Sample · Business",
    text: "I run a small shop. Give me 5 simple website ideas that can bring me more customers, and explain each idea in easy words."
  },
  {
    id: "sample-2",
    title: "Sample: Explain code in easy words",
    category: "Sample · Coding",
    text: "Explain this code step by step in very easy English, like I am a beginner. Then give one small example: [paste code here]"
  },
  {
    id: "sample-3",
    title: "Sample: Study notes maker",
    category: "Sample · Study",
    text: "Turn these notes into short bullet points with one example for each point, so I can revise quickly: [paste notes here]"
  }
];

let prompts = loadPrompts();
let editingId = null; // null = adding a new prompt

const form = document.getElementById("promptForm");
const titleInput = document.getElementById("titleInput");
const categoryInput = document.getElementById("categoryInput");
const textInput = document.getElementById("textInput");
const searchInput = document.getElementById("searchInput");
const listEl = document.getElementById("list");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");
const formTitle = document.getElementById("formTitle");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

function loadPrompts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_PROMPTS));
      return SAMPLE_PROMPTS.slice();
    }
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function savePrompts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
}

// Escape user text so it is shown safely (no HTML injection).
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = prompts.filter(function (p) {
    return !query ||
      p.title.toLowerCase().includes(query) ||
      (p.category || "").toLowerCase().includes(query) ||
      p.text.toLowerCase().includes(query);
  });

  countEl.textContent = prompts.length;
  emptyEl.classList.toggle("hidden", visible.length > 0);

  listEl.innerHTML = visible.map(function (p) {
    return '<article class="prompt">' +
      '<div class="cat">' + escapeHtml(p.category || "General") + "</div>" +
      "<h3>" + escapeHtml(p.title) + "</h3>" +
      "<p>" + escapeHtml(p.text) + "</p>" +
      '<div class="row">' +
        '<button class="btn small" data-action="copy" data-id="' + p.id + '">Copy</button>' +
        '<button class="btn small" data-action="edit" data-id="' + p.id + '">Edit</button>' +
        '<button class="btn small danger" data-action="delete" data-id="' + p.id + '">Delete</button>' +
      "</div></article>";
  }).join("");
}

// Add or update a prompt
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const data = {
    title: titleInput.value.trim(),
    category: categoryInput.value.trim() || "General",
    text: textInput.value.trim()
  };
  if (!data.title || !data.text) return;

  if (editingId) {
    const item = prompts.find(function (p) { return p.id === editingId; });
    if (item) Object.assign(item, data);
  } else {
    prompts.unshift(Object.assign({ id: "p-" + Date.now() }, data));
  }
  savePrompts();
  stopEditing();
  render();
});

function stopEditing() {
  editingId = null;
  form.reset();
  formTitle.textContent = "Add a prompt";
  saveBtn.textContent = "Save prompt";
  cancelBtn.classList.add("hidden");
}
cancelBtn.addEventListener("click", stopEditing);
searchInput.addEventListener("input", render);

// Copy / Edit / Delete buttons (one listener for the whole list)
listEl.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;
  const item = prompts.find(function (p) { return p.id === btn.dataset.id; });
  if (!item) return;

  if (btn.dataset.action === "copy") {
    navigator.clipboard.writeText(item.text).then(function () {
      btn.textContent = "Copied!";
      setTimeout(function () { btn.textContent = "Copy"; }, 1500);
    }).catch(function () { alert("Copy failed — select the text and copy manually."); });
  }
  if (btn.dataset.action === "edit") {
    editingId = item.id;
    titleInput.value = item.title;
    categoryInput.value = item.category || "";
    textInput.value = item.text;
    formTitle.textContent = "Edit prompt";
    saveBtn.textContent = "Update prompt";
    cancelBtn.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (btn.dataset.action === "delete") {
    if (confirm('Delete "' + item.title + '"?')) {
      prompts = prompts.filter(function (p) { return p.id !== item.id; });
      savePrompts();
      render();
    }
  }
});

render();
