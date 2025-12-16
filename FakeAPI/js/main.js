import { renderHeader } from "./components/header.js";
import {
  renderForm,
  attachSubmitHandler,
  fillFormForEdit,
  resetForm,
  setSubmitting,
  showModal,
  hideModal,
  attachModalHandlers,
} from "./components/form.js";
import {
  renderTable,
  renderUsers,
  attachTableHandlers,
} from "./components/table.js";
import { fetchUsers as apiFetchUsers, postUser } from "./api.js";
import { showNotification, showConfirm } from "./components/notify.js";

const STORAGE_KEY = "usersCache";

let users = [];

const statusTextSelector = "statusText";

function updateStatus() {
  const statusEl = document.getElementById(statusTextSelector);
  if (!statusEl) return;

  const count = users.length;
  if (count === 0) {
    statusEl.textContent = "Chưa có dữ liệu.";
  } else {
    statusEl.textContent = `Đang dùng dữ liệu từ localStorage (${count} users).`;
  }
}

function saveUsersToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    updateStatus(); // Cập nhật status sau khi lưu
  } catch (e) {
    console.warn("Không thể lưu localStorage:", e);
  }
}

function loadUsersFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch (e) {
    console.warn("Không thể đọc localStorage:", e);
    return null;
  }
}

function mountUI() {
  document.getElementById("app-header").innerHTML = renderHeader();
  document.body.insertAdjacentHTML("beforeend", renderForm());
  document.getElementById("app-table").innerHTML = renderTable();
}

async function loadUsers() {
  document.getElementById(statusTextSelector).textContent = "Đang tải...";

  const cached = loadUsersFromStorage();
  if (cached && cached.length) {
    users = cached;
    renderUsers(users);
    updateStatus();
    return;
  }

  try {
    users = await apiFetchUsers();
    renderUsers(users);
    saveUsersToStorage();
    const statusEl = document.getElementById(statusTextSelector);
    if (statusEl) {
      statusEl.textContent = `Tải dữ liệu từ API lần đầu (${users.length} users).`;
    }
  } catch (err) {
    console.error(err);
    const statusEl = document.getElementById(statusTextSelector);
    if (statusEl) {
      statusEl.textContent = "Lỗi khi tải dữ liệu: " + err.message;
    }
  }
}

async function handleCreate(userData) {
  setSubmitting(true, "Đang gửi...");
  try {
    const created = await postUser(userData);
    const newId =
      created.id ??
      (users.length ? Math.max(...users.map((u) => u.id || 0)) + 1 : 1);
    const newUser = { ...userData, id: newId };
    users.push(newUser);
    renderUsers(users);
    saveUsersToStorage();
    updateStatus();
    resetForm();
    hideModal();
    showNotification(
      "Thêm user thành công! (API fake, lưu ở localStorage)",
      "success"
    );
  } catch (err) {
    console.error(err);
    showNotification("Có lỗi khi thêm user: " + err.message, "error");
  } finally {
    setSubmitting(false, "Thêm user");
  }
}

async function handleUpdate(id, userData) {
  setSubmitting(true, "Đang lưu...");
  await new Promise((resolve) => setTimeout(resolve, 400));
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...userData };
    renderUsers(users);
    saveUsersToStorage();
    updateStatus();
    resetForm();
    hideModal();
    showNotification(
      "Cập nhật user thành công (lưu ở localStorage).",
      "success"
    );
  } else {
    showNotification("Không tìm thấy user để cập nhật.", "error");
  }
  setSubmitting(false, "Thêm user");
}

async function handleDelete(id) {
  const confirmed = await showConfirm(
    "Bạn có chắc muốn xóa user ID " + id + "?\n(Xóa khỏi localStorage)",
    "Xác nhận xóa"
  );
  if (!confirmed) return;
  await new Promise((resolve) => setTimeout(resolve, 300));
  users = users.filter((u) => u.id !== id);
  renderUsers(users);
  saveUsersToStorage();
  updateStatus();
  showNotification("Đã xóa user khỏi localStorage.", "success");
}

function wireEvents() {
  attachTableHandlers({
    onEdit: (id) => {
      const user = users.find((u) => u.id === id);
      if (user) {
        fillFormForEdit(user);
        showModal();
      }
    },
    onDelete: (id) => handleDelete(id),
  });

  const openBtn = document.getElementById("openFormBtn");
  if (openBtn)
    openBtn.addEventListener("click", () => {
      resetForm();
      showModal();
    });

  attachSubmitHandler(async ({ editingId, data }) => {
    if (editingId) {
      await handleUpdate(editingId, data);
    } else {
      await handleCreate(data);
    }
  });

  // modal behaviour
  attachModalHandlers();
}

// initialise
mountUI();
wireEvents();
loadUsers();
