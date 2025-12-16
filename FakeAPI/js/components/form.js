export function renderForm() {
  return `
    <div class="modal-overlay" id="userModal" aria-hidden="true">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="formTitle">
        <button class="modal-close" id="modalCloseBtn" aria-label="Đóng">✖</button>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title" id="formTitle">Thêm user mới</div>
              <div class="card-subtitle" id="formSubtitle">POST tới API & cập nhật bảng bên dưới (API không lưu thật).</div>
            </div>
            <div class="chip">
              <span class="chip-dot"></span>
              Dùng async/await + validate
            </div>
          </div>

          <form id="userForm">
            <input type="hidden" id="editingId" value="" />

            <div class="form-group">
              <label for="name">Họ tên *</label>
              <input id="name" name="name" type="text" placeholder="VD: Le Van A" />
              <div class="error-message" id="error-name"></div>
            </div>

            <div class="form-group">
              <label for="username">Username *</label>
              <input id="username" name="username" type="text" placeholder="VD: levana" />
              <div class="error-message" id="error-username"></div>
            </div>

            <div class="form-group">
              <label for="email">Email *</label>
              <input id="email" name="email" type="email" placeholder="VD: email@example.com" />
              <div class="error-message" id="error-email"></div>
            </div>

            <div class="form-group">
              <label for="phone">Số điện thoại *</label>
              <input id="phone" name="phone" type="text" placeholder="VD: 0901234567" />
              <div class="error-message" id="error-phone"></div>
            </div>

            <div class="form-group">
              <label for="website">Website</label>
              <input id="website" name="website" type="text" placeholder="VD: example.com hoặc https://example.com" />
              <div class="error-message" id="error-website"></div>
            </div>

            <div class="form-group">
              <button type="submit" class="btn-primary" id="submitBtn">
                <span class="btn-icon">➕</span>
                <span id="submitText">Thêm user</span>
              </button>
              <div class="helper">Các trường có dấu * là bắt buộc. Sau khi POST, JSONPlaceholder chỉ giả lập kết quả (không lưu DB).</div>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

const fields = ["name", "username", "email", "phone", "website"];

export function getFieldEl(name) {
  return document.getElementById(name);
}
export function getErrorEl(name) {
  return document.getElementById("error-" + name);
}

export function clearErrors() {
  fields.forEach((field) => {
    const input = getFieldEl(field);
    const err = getErrorEl(field);
    if (input) input.classList.remove("error");
    if (err) err.textContent = "";
  });
}

export function validateForm() {
  clearErrors();
  let isValid = true;

  const name = getFieldEl("name").value.trim();
  const username = getFieldEl("username").value.trim();
  const email = getFieldEl("email").value.trim();
  const phone = getFieldEl("phone").value.trim();
  const website = getFieldEl("website").value.trim();

  if (!name) {
    isValid = false;
    getFieldEl("name").classList.add("error");
    getErrorEl("name").textContent = "Họ tên không được để trống.";
  }

  if (!username) {
    isValid = false;
    getFieldEl("username").classList.add("error");
    getErrorEl("username").textContent = "Username không được để trống.";
  } else if (!/^[a-zA-Z0-9_.-]{3,20}$/.test(username)) {
    isValid = false;
    getFieldEl("username").classList.add("error");
    getErrorEl("username").textContent =
      "Username chỉ gồm chữ, số, dấu . _ - và dài 3-20 ký tự.";
  }

    if (!email) {
    isValid = false;
    getFieldEl("email").classList.add("error");
    getErrorEl("email").textContent = "Email không được để trống.";
    } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        isValid = false;
        getFieldEl("email").classList.add("error");
        getErrorEl("email").textContent = "Email không đúng định dạng.";
    }
    }

  if (!phone) {
    isValid = false;
    getFieldEl("phone").classList.add("error");
    getErrorEl("phone").textContent = "Số điện thoại không được để trống.";
  } else if (!/^[0-9+\\-\\s]{8,20}$/.test(phone)) {
    isValid = false;
    getFieldEl("phone").classList.add("error");
    getErrorEl("phone").textContent =
      "Số điện thoại chỉ chứa số, +, -, khoảng trắng (8-20 ký tự).";
  }

  if (website) {
    // Regex JS chuẩn: chỉ cần escape 1 lần trong literal
    const websiteRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
    if (!websiteRegex.test(website)) {
      isValid = false;
      getFieldEl("website").classList.add("error");
      getErrorEl("website").textContent = "Website không đúng định dạng.";
    }
  }

  return {
    isValid,
    data: { name, username, email, phone, website },
  };
}

export function fillFormForEdit(user) {
  getFieldEl("name").value = user.name || "";
  getFieldEl("username").value = user.username || "";
  getFieldEl("email").value = user.email || "";
  getFieldEl("phone").value = user.phone || "";
  getFieldEl("website").value = user.website || "";

  document.getElementById("editingId").value = user.id;

  document.getElementById("formTitle").textContent = "Chỉnh sửa user";
  document.getElementById("formSubtitle").textContent =
    "Thay đổi chỉ lưu trên frontend (API fake, không có PUT thật).";
  document.getElementById("submitText").textContent = "Lưu thay đổi";
  document.querySelector("#submitBtn .btn-icon").textContent = "💾";
}

export function resetForm() {
  document.getElementById("userForm").reset();
  document.getElementById("editingId").value = "";
  clearErrors();
  document.getElementById("formTitle").textContent = "Thêm user mới";
  document.getElementById("formSubtitle").textContent =
    "POST tới API & cập nhật bảng bên dưới (API không lưu thật).";
  document.getElementById("submitText").textContent = "Thêm user";
  document.querySelector("#submitBtn .btn-icon").textContent = "➕";
}

export function attachSubmitHandler(callback) {
  const formEl = document.getElementById("userForm");
  formEl.addEventListener("submit", async (event) => {
    event.preventDefault();
    const { isValid, data } = validateForm();
    if (!isValid) return;

    const editingId = document.getElementById("editingId").value
      ? Number(document.getElementById("editingId").value)
      : null;

    await callback({ isValid, data, editingId });
  });
}

// Modal helpers
export function showModal() {
  const overlay = document.getElementById("userModal");
  if (!overlay) return;
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  // focus first input for accessibility
  const first = document.getElementById("name");
  if (first) first.focus();
}

export function hideModal() {
  const overlay = document.getElementById("userModal");
  if (!overlay) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

export function attachModalHandlers() {
  const overlay = document.getElementById("userModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (closeBtn) closeBtn.addEventListener("click", hideModal);
  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) hideModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      document.getElementById("userModal")?.classList.contains("open")
    ) {
      hideModal();
    }
  });
}

export function setSubmitting(isSubmitting, text) {
  const btn = document.getElementById("submitBtn");
  const txt = document.getElementById("submitText");
  if (!btn || !txt) return;
  btn.disabled = isSubmitting;
  if (typeof text === "string") txt.textContent = text;
}
