export function renderHeader() {
  return `
    <h1>
      User Module CRUD
      <span>(JSONPlaceholder + Async/Await)</span>
    </h1>

    <div class="toolbar">
      <div class="status">
        Trạng thái tải dữ liệu: <span id="statusText">Đang tải...</span>
      </div>
      <div style="display:flex; align-items:center; gap:12px;">
        <button class="btn-primary" id="openFormBtn">
          <span class="btn-icon">➕</span>
          Thêm user
        </button>
        <div class="badge">
          <span class="badge-dot"></span>
          Fake API: jsonplaceholder.typicode.com
        </div>
      </div>
    </div>
  `;
}
