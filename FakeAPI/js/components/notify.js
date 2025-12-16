// Modal notification & confirm - Anime style

let notificationModal = null;
let confirmModal = null;

function createNotificationModal() {
  if (notificationModal) return notificationModal;

  const overlay = document.createElement("div");
  overlay.className = "notification-overlay";
  overlay.innerHTML = `
    <div class="notification-modal">
      <div class="notification-icon"></div>
      <div class="notification-title"></div>
      <div class="notification-message"></div>
      <button class="notification-close-btn">Đóng</button>
    </div>
  `;

  document.body.appendChild(overlay);
  notificationModal = overlay;

  // Close handlers
  const closeBtn = overlay.querySelector(".notification-close-btn");
  closeBtn.addEventListener("click", () => hideNotification());

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) hideNotification();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) {
      hideNotification();
    }
  });

  return overlay;
}

export function showNotification(message, type = "success", title = null) {
  const modal = createNotificationModal();
  const iconEl = modal.querySelector(".notification-icon");
  const titleEl = modal.querySelector(".notification-title");
  const messageEl = modal.querySelector(".notification-message");

  // Set icon and colors
  if (type === "success") {
    iconEl.textContent = "✨";
    iconEl.className = "notification-icon success";
    titleEl.textContent = title || "Thành công!";
  } else {
    iconEl.textContent = "⚠️";
    iconEl.className = "notification-icon error";
    titleEl.textContent = title || "Có lỗi xảy ra";
  }

  messageEl.textContent = message;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

export function hideNotification() {
  if (!notificationModal) return;
  notificationModal.classList.remove("open");
  document.body.style.overflow = "";
}

// Confirm Modal
function createConfirmModal() {
  if (confirmModal) return confirmModal;

  const overlay = document.createElement("div");
  overlay.className = "confirm-overlay";
  overlay.innerHTML = `
    <div class="confirm-modal">
      <div class="confirm-icon">⚠️</div>
      <div class="confirm-title">Xác nhận</div>
      <div class="confirm-message"></div>
      <div class="confirm-actions">
        <button class="confirm-btn confirm-cancel">Hủy</button>
        <button class="confirm-btn confirm-ok">Xác nhận</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  confirmModal = overlay;

  return overlay;
}

export function showConfirm(message, title = "Xác nhận") {
  return new Promise((resolve) => {
    const modal = createConfirmModal();
    const messageEl = modal.querySelector(".confirm-message");
    const titleEl = modal.querySelector(".confirm-title");
    const cancelBtn = modal.querySelector(".confirm-cancel");
    const okBtn = modal.querySelector(".confirm-ok");

    titleEl.textContent = title;
    messageEl.textContent = message;

    const cleanup = () => {
      modal.classList.remove("open");
      document.body.style.overflow = "";
      cancelBtn.removeEventListener("click", onCancel);
      okBtn.removeEventListener("click", onOk);
      window.removeEventListener("keydown", onKeyDown);
    };

    const onCancel = () => {
      cleanup();
      resolve(false);
    };

    const onOk = () => {
      cleanup();
      resolve(true);
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") onCancel();
    };

    cancelBtn.addEventListener("click", onCancel);
    okBtn.addEventListener("click", onOk);
    window.addEventListener("keydown", onKeyDown);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) onCancel();
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  });
}
