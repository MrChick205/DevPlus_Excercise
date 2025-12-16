export function renderTable() {
  return `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Họ tên</th>
          <th>Username</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Website</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody id="userTableBody"></tbody>
    </table>
  `;
}

export function renderUsers(users) {
  const userTableBody = document.getElementById("userTableBody");
  userTableBody.innerHTML = "";

  if (!users.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 7;
    td.textContent = "Không có user.";
    td.style.textAlign = "center";
    td.style.color = "#6b7280";
    tr.appendChild(td);
    userTableBody.appendChild(tr);
    return;
  }

  users.forEach((user) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${user.id ?? "-"}</td>
      <td>${user.name ?? ""}</td>
      <td>${user.username ?? ""}</td>
      <td>${user.email ?? ""}</td>
      <td>${user.phone ?? ""}</td>
      <td>${user.website ?? ""}</td>
      <td>
        <div class="table-actions">
          <button class="btn-sm edit" data-id="${user.id}">✏️ Sửa</button>
          <button class="btn-sm delete" data-id="${user.id}">🗑 Xóa</button>
        </div>
      </td>
    `;

    userTableBody.appendChild(tr);
  });
}

export function attachTableHandlers({ onEdit, onDelete }) {
  const userTableBody = document.getElementById("userTableBody");
  userTableBody.addEventListener("click", (event) => {
    const target = event.target;
    if (target.matches(".btn-sm.edit")) {
      const id = Number(target.getAttribute("data-id"));
      onEdit && onEdit(id);
    }

    if (target.matches(".btn-sm.delete")) {
      const id = Number(target.getAttribute("data-id"));
      onDelete && onDelete(id);
    }
  });
}
