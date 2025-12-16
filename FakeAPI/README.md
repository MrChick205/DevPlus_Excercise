Project: Users CRUD - JSONPlaceholder Demo

Cấu trúc thư mục hiện tại:

- index.html # HTML chính (thực thể UI được render bằng JS modules)
- css/
  - style.css # Base CSS (global)
  - header.css # Header / toolbar styles
  - form.css # Form styles
  - table.css # Table styles
- js/
  - main.js # Entry module (mounts components, orchestrates)
  - api.js # API helpers (fetch/post)
  - components/
    - header.js # Header markup renderer (includes "Thêm user" button)
    - form.js # Form markup (now modal) + validation + handlers (show/hide)
    - table.js # Table rendering + handlers
- css/modal.css # Modal styles + open/close animations
- README.md # Hướng dẫn nhanh

Ghi chú:

- Giao diện đã tách thành components (JS modules) và CSS theo component.
- `index.html` dùng placeholders (`#app-header`, `#app-form`, `#app-table`) và tải `js/main.js` (ES module).

Bước tiếp theo mình đang làm: kiểm tra hoạt động trên trình duyệt và sửa lỗi DOM/import (nếu có). Nếu bạn muốn, mình có thể:

- Thêm tách nhỏ hơn (ví dụ `ui/` + `services/`) ✅
- Thêm linting / formatter (ESLint + Prettier) ✅
- Thiết lập live-server / npm script ✅

Bạn muốn ưu tiên nào?
