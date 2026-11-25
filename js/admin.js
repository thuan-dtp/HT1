/**
 * BỘ ĐIỀU KHIỂN TRANG QUẢN TRỊ DỄ DÙNG CHO BÀ CON — GIA PHẢ HỌ TRẦN VIỆT NAM
 * 1. Đăng nhập bằng SĐT / Tên đăng nhập + Mật khẩu (Tổng Quản Trị: 0977181611 hoặc TranVanThuan / T101981)
 * 2. Người phụ trách Chi đăng nhập tự động khóa cứng đúng Chi được giao (chỉ xem/thêm/sửa/xóa trong Chi đó)
 * 3. Tổng Quản Trị có riêng mục Cấp quyền / Thu hồi quyền & Nhật ký giám sát toàn bộ thay đổi trên localStorage
 * 4. Tự động đồng bộ thành viên mới/sửa sang trang chính và giữ nút tải tệp data_gia_pha.js để sao lưu
 */

(function () {
    "use strict";

    const ALL_BRANCH_OPTIONS = [
        "Chi Họ Trần Làng Nam",
        "Chi Cụ Chí Hòa",
        "Chi Cụ Chí Hòa - Nhánh ông Long",
        "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        "Trục Chính Thống",
        "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        "Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương)"
    ];

    function toast(msg, type = "success") {
        const el = document.getElementById("admin-toast");
        if (!el) return;
        const icon = type === "error" ? "❌" : (type === "info" ? "ℹ️" : "✅");
        el.innerHTML = `${icon} ${msg}`;
        el.style.display = "block";
        clearTimeout(el._t);
        el._t = setTimeout(() => { el.style.display = "none"; }, 4200);
    }

    function escapeHtml(str) {
        return String(str === null || str === undefined ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function showSection(loggedIn) {
        document.getElementById("admin-login-section").style.display = loggedIn ? "none" : "block";
        document.getElementById("admin-dashboard-section").style.display = loggedIn ? "block" : "none";
    }

    function getScopedMembers() {
        const session = window.authManager.getCurrentSession();
        const all = window.familyDataManager.getAllMembers();
        if (!session || window.authManager.isTongQuan() || session.scope_branch === "Tất cả") {
            return all;
        }
        return all.filter(m => window.authManager.canManageMember(m));
    }

    /**
     * Đổ danh sách Chi/Nhánh vào ô chọn (nếu là Người phụ trách Chi thì chỉ hiện & khóa đúng Chi được giao)
     */
    function populateBranchSelect(selectedBranch = "") {
        const sel = document.getElementById("m-chi-nhanh");
        if (!sel) return;
        const session = window.authManager.getCurrentSession();
        const isTQ = window.authManager.isTongQuan();

        let allowedBranches = [];
        if (isTQ || !session || session.scope_branch === "Tất cả") {
            allowedBranches = [...ALL_BRANCH_OPTIONS];
            // Bổ sung các chi nhánh tùy chỉnh nếu có trong dữ liệu
            window.familyDataManager.getAllMembers().forEach(m => {
                if (m.chi_nhanh && !allowedBranches.includes(m.chi_nhanh)) {
                    allowedBranches.push(m.chi_nhanh);
                }
            });
            sel.disabled = false;
        } else {
            const scope = session.scope_branch;
            allowedBranches = ALL_BRANCH_OPTIONS.filter(b => window.authManager.canManageBranch(b));
            if (!allowedBranches.includes(scope)) allowedBranches.unshift(scope);
            // Nếu người phụ trách chỉ phụ trách 1 nhánh cụ thể -> khóa cứng 100% không thể chọn sang nhánh khác
            sel.disabled = allowedBranches.length <= 1;
        }

        const targetVal = selectedBranch && allowedBranches.includes(selectedBranch)
            ? selectedBranch
            : allowedBranches[0];

        sel.innerHTML = allowedBranches
            .map(b => `<option value="${escapeHtml(b)}" ${b === targetVal ? "selected" : ""}>${escapeHtml(b)}</option>`)
            .join("");
    }

    /**
     * Đổ danh sách Cha/Mẹ trực hệ (lọc gọn theo Chi phụ trách để bà con dễ chọn không nhầm)
     */
    function populateParentSelect(selectedParentId = "", excludeId = "") {
        const sel = document.getElementById("m-parent-id");
        if (!sel) return;
        const isTQ = window.authManager.isTongQuan();
        const session = window.authManager.getCurrentSession();

        let candidates = window.familyDataManager.getAllMembers().filter(m => m.id !== excludeId);
        if (!isTQ && session && session.scope_branch !== "Tất cả") {
            // Lấy các thành viên trong Chi phụ trách + vị Tổ trực tiếp nối lên trên để con cháu đầu Chi vẫn giữ đúng gốc
            const scoped = getScopedMembers();
            const parentIds = new Set(scoped.map(m => m.id));
            scoped.forEach(m => {
                if (m.parent_id) parentIds.add(m.parent_id);
            });
            candidates = candidates.filter(m => parentIds.has(m.id));
        }

        const topOption = isTQ
            ? `<option value="">— Không có (Thủy Tổ Đời 1) —</option>`
            : `<option value="">— Chọn Cha hoặc Mẹ trong Chi —</option>`;

        sel.innerHTML = topOption + candidates
            .map(m => `<option value="${escapeHtml(m.id)}" ${m.id === selectedParentId ? "selected" : ""}>Đời ${m.doi_thu} — ${escapeHtml(m.ho_ten)} (${escapeHtml(m.chi_nhanh)})</option>`)
            .join("");
    }

    function renderScopeBanner() {
        const banner = document.getElementById("admin-scope-banner");
        const isTQ = window.authManager.isTongQuan();
        const session = window.authManager.getCurrentSession();
        if (!banner || !session) return;

        if (isTQ) {
            banner.innerHTML = `
                👑 <strong>Quyền Tổng Quản Trị Toàn Họ:</strong> Bác/Anh đang đăng nhập tài khoản <strong>${escapeHtml(session.holder)}</strong>.
                Có toàn quyền xem, thêm, sửa, xóa ở <strong>tất cả các Chi</strong>, cấp hoặc thu hồi quyền cho người phụ trách từng Chi và giám sát toàn bộ lịch sử thay đổi bên dưới.
            `;
        } else {
            banner.innerHTML = `
                🌿 <strong>Đã khóa an toàn tại Chi phụ trách: <span style="color:#B91C1C;">${escapeHtml(session.scope_branch)}</span></strong><br>
                Bác/Anh/Chị <strong>${escapeHtml(session.holder)}</strong> (SĐT: <strong>${escapeHtml(session.username)}</strong>) chỉ xem, thêm, sửa, xóa các thành viên thuộc <strong>${escapeHtml(session.scope_branch)}</strong> — yên tâm thao tác không lo ảnh hưởng sang Chi khác!
            `;
        }
    }

    function renderStats() {
        const list = getScopedMembers();
        const all = window.familyDataManager.getAllMembers();
        const linksCount = list.filter(m => m.parent_id && all.some(p => p.id === m.parent_id)).length;
        const maxGen = list.length ? Math.max(...list.map(m => Number(m.doi_thu) || 1)) : 0;
        const aliveCount = list.filter(m => m.con_song).length;

        document.getElementById("stat-total").textContent = list.length;
        document.getElementById("stat-total-label").textContent = window.authManager.isTongQuan()
            ? "Tổng thành viên toàn họ"
            : "Thành viên trong Chi";
        document.getElementById("stat-gens").textContent = maxGen;
        document.getElementById("stat-links").textContent = linksCount;
        document.getElementById("stat-alive").textContent = aliveCount;
    }

    function renderMembersTable() {
        const tbody = document.getElementById("admin-members-tbody");
        if (!tbody) return;
        const q = (document.getElementById("admin-filter-input")?.value || "").trim();
        const baseList = getScopedMembers();
        const list = q
            ? window.familyDataManager.searchMembers(q, false).filter(m => baseList.some(b => b.id === m.id))
            : baseList;

        if (!list.length) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--text-muted);">Không tìm thấy thành viên nào khớp từ khóa.</td></tr>`;
            return;
        }

        tbody.innerHTML = list.map(m => {
            const parent = m.parent_id ? window.familyDataManager.getMemberById(m.parent_id) : null;
            return `
                <tr>
                    <td><strong>Đời ${m.doi_thu}</strong></td>
                    <td>
                        <strong style="font-size:1.05rem; color:var(--lacquer-primary);">${escapeHtml(m.ho_ten)}</strong>
                        ${m.truc_chinh ? '<span class="badge-pill badge-mainline" style="margin-left:4px;">★ Trục Chính</span>' : ""}
                        ${m.ten_hieu ? `<div style="font-size:0.86rem; color:var(--text-muted);">${escapeHtml(m.ten_hieu)}</div>` : ""}
                        ${m.vo_chong ? `<div style="font-size:0.86rem; color:var(--gold-bronze);">💍 Vợ/Chồng: ${escapeHtml(m.vo_chong)}</div>` : ""}
                    </td>
                    <td>${escapeHtml(m.gioi_tinh)}</td>
                    <td>${parent ? escapeHtml(parent.ho_ten) : "<em>Thủy Tổ</em>"}</td>
                    <td><strong>${escapeHtml(m.chi_nhanh)}</strong></td>
                    <td>${m.con_song ? "🟢 Còn sống" : `🕊️ Đã mất ${m.ngay_mat_am ? "(" + escapeHtml(m.ngay_mat_am) + " ÂL)" : ""}`}</td>
                    <td>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <button type="button" class="btn-row-action" style="background:#FEF3C7; color:#78350F;" onclick="window.adminEditMember('${escapeHtml(m.id)}')">✏️ Sửa</button>
                            <button type="button" class="btn-row-action" style="background:#FEE2E2; color:#991B1B; border-color:#FCA5A5;" onclick="window.adminDeleteMember('${escapeHtml(m.id)}')">🗑️ Xóa</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");
    }

    /**
     * Hiển thị danh sách các tài khoản người phụ trách Chi (Chỉ Tổng Quản Trị mới thấy)
     */
    async function renderBranchAccountsTable() {
        const section = document.getElementById("tong-quan-permission-section");
        const tbody = document.getElementById("branch-accounts-tbody");
        if (!section || !tbody) return;

        if (!window.authManager.isTongQuan()) {
            section.style.display = "none";
            return;
        }
        section.style.display = "block";

        const accounts = await window.authManager.getAllAccounts();
        const branchAccounts = accounts.filter(a => a.id !== "admin_tong_quan");

        if (!branchAccounts.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align:center; padding:22px; color:var(--text-muted);">
                        Chưa cấp quyền cho người phụ trách Chi nào. Tổng Quản Trị có thể điền biểu mẫu bên trái để cấp quyền ngay!
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = branchAccounts.map(acc => {
            const isRevoked = acc.status === "revoked";
            return `
                <tr>
                    <td>
                        <strong style="font-size:1.02rem; color:var(--lacquer-primary);">${escapeHtml(acc.holder)}</strong>
                        <div style="font-size:0.9rem;">📱 SĐT đăng nhập: <strong>${escapeHtml(acc.username)}</strong></div>
                        ${acc.password_hint ? `<div style="font-size:0.85rem; color:var(--text-muted);">🔑 Mật khẩu đã cấp: <code>${escapeHtml(acc.password_hint)}</code></div>` : ""}
                    </td>
                    <td><strong>${escapeHtml(acc.scope_branch)}</strong></td>
                    <td>
                        ${isRevoked
                            ? '<span class="action-tag tag-del">🔴 Đã thu hồi</span>'
                            : '<span class="action-tag tag-add">🟢 Đang hoạt động</span>'}
                    </td>
                    <td>
                        <div style="display:flex; gap:6px; flex-wrap:wrap;">
                            <button type="button" class="btn-row-action" style="background:${isRevoked ? "#DCFCE7" : "#FEF3C7"}; color:${isRevoked ? "#166534" : "#92400E"};" onclick="window.adminToggleAccount('${escapeHtml(acc.id)}')">
                                ${isRevoked ? "✅ Mở lại quyền" : "🚫 Thu hồi quyền"}
                            </button>
                            <button type="button" class="btn-row-action" style="background:#DBEAFE; color:#1E40AF; border-color:#93C5FD;" onclick="window.adminResetAccountPw('${escapeHtml(acc.id)}', '${escapeHtml(acc.holder)}')">
                                🔑 Đổi MK
                            </button>
                            <button type="button" class="btn-row-action" style="background:#FEE2E2; color:#991B1B; border-color:#FCA5A5;" onclick="window.adminRemoveAccount('${escapeHtml(acc.id)}', '${escapeHtml(acc.holder)}')">
                                🗑️ Xóa
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join("");
    }

    /**
     * Hiển thị Nhật ký giám sát toàn bộ thay đổi từ localStorage (Chỉ Tổng Quản Trị mới xem được hết)
     */
    async function renderAuditLogs() {
        const section = document.getElementById("tong-quan-audit-section");
        const tbody = document.getElementById("admin-audit-tbody");
        if (!section || !tbody) return;

        if (!window.authManager.isTongQuan()) {
            section.style.display = "none";
            return;
        }
        section.style.display = "block";

        const allLogs = await window.authManager.getAuditLogs();
        const filterVal = document.getElementById("audit-action-filter")?.value || "ALL";

        const filtered = allLogs.filter(l => {
            if (filterVal === "ALL") return true;
            if (filterVal === "QUYEN") {
                return ["Cấp quyền", "Thu hồi quyền", "Mở lại quyền", "Xóa tài khoản", "Cấp lại mật khẩu"].includes(l.action);
            }
            return l.action === filterVal;
        });

        if (!filtered.length) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--text-muted);">Chưa có lịch sử thay đổi nào trong mục này.</td></tr>`;
            return;
        }

        const getActionBadge = (act) => {
            if (act === "Thêm") return `<span class="action-tag tag-add">➕ Thêm</span>`;
            if (act === "Sửa") return `<span class="action-tag tag-edit">✏️ Sửa</span>`;
            if (act === "Xóa") return `<span class="action-tag tag-del">🗑️ Xóa</span>`;
            return `<span class="action-tag tag-perm">${escapeHtml(act)}</span>`;
        };

        tbody.innerHTML = filtered.slice(0, 200).map(l => {
            const timeStr = l.timestamp ? new Date(l.timestamp).toLocaleString("vi-VN") : "—";
            return `
                <tr>
                    <td style="white-space:nowrap; font-size:0.9rem;">${escapeHtml(timeStr)}</td>
                    <td><strong>${escapeHtml(l.actor || "Hệ thống")}</strong></td>
                    <td>${getActionBadge(l.action)}</td>
                    <td><strong>${escapeHtml(l.branch || "Tất cả")}</strong></td>
                    <td><strong style="color:var(--lacquer-primary);">${escapeHtml(l.target || "—")}</strong></td>
                    <td style="font-size:0.92rem;">${escapeHtml(l.details || "")}</td>
                </tr>
            `;
        }).join("");
    }

    async function renderContributions() {
        const box = document.getElementById("admin-contrib-list");
        if (!box) return;
        const items = await window.IDBStorage.getAllContributions();
        if (!items.length) {
            box.innerHTML = `<div style="color:var(--text-muted); font-size:0.95rem;">Chưa có phiếu đóng góp sử liệu nào từ bà con.</div>`;
            return;
        }
        box.innerHTML = items.map(c => `
            <div class="guestbook-item" style="font-size:0.95rem;">
                <strong>✍️ ${escapeHtml(c.sender_name)}</strong> (${escapeHtml(c.sender_phone || "Không kèm SĐT")})
                <div style="font-size:0.85rem; color:var(--gold-bronze);">Mã thành viên: ${escapeHtml(c.member_id || "Chung toàn họ")}</div>
                <div style="margin-top:4px;">${escapeHtml(c.content)}</div>
            </div>
        `).join("");
    }

    function resetForm() {
        const form = document.getElementById("member-form");
        if (form) form.reset();
        document.getElementById("m-id").value = "";
        document.getElementById("m-doi-thu").value = "24";
        document.getElementById("m-thu-tu").value = "1";
        document.getElementById("m-con-song").value = "true";
        document.getElementById("form-mode-title").textContent = "➕ THÊM NGƯỜI MỚI VÀO GIA PHẢ";
        const session = window.authManager.getCurrentSession();
        populateBranchSelect(session && !window.authManager.isTongQuan() ? session.scope_branch : "Chi Họ Trần Làng Nam");
        populateParentSelect("", "");
    }

    window.adminEditMember = function (id) {
        const m = window.familyDataManager.getMemberById(id);
        if (!m) return;
        if (!window.authManager.canManageMember(m)) {
            toast("Tài khoản của Bác/Anh/Chị chỉ được sửa thành viên trong Chi mình phụ trách!", "error");
            return;
        }

        document.getElementById("m-id").value = m.id;
        document.getElementById("m-ho-ten").value = m.ho_ten || "";
        document.getElementById("m-ten-hieu").value = m.ten_hieu || "";
        document.getElementById("m-gioi-tinh").value = m.gioi_tinh || "Nam";
        document.getElementById("m-doi-thu").value = m.doi_thu || 1;
        document.getElementById("m-thu-tu").value = m.thu_tu || 1;
        populateBranchSelect(m.chi_nhanh || "Chi Họ Trần Làng Nam");
        document.getElementById("m-truc-chinh").checked = !!m.truc_chinh;
        document.getElementById("m-con-song").value = m.con_song ? "true" : "false";
        document.getElementById("m-ngay-sinh").value = m.ngay_sinh || "";
        document.getElementById("m-ngay-mat-am").value = m.ngay_mat_am || "";
        document.getElementById("m-vo-chong").value = m.vo_chong || "";
        document.getElementById("m-mo-phan").value = m.mo_phan || "";
        document.getElementById("m-danh-hieu").value = m.danh_hieu || "";
        document.getElementById("m-tieu-su").value = m.tieu_su || "";
        document.getElementById("m-cong-duc").value = m.cong_duc || "";
        populateParentSelect(m.parent_id || "", m.id);

        document.getElementById("form-mode-title").textContent = `✏️ ĐANG SỬA THÔNG TIN: ${m.ho_ten} (Đời ${m.doi_thu})`;
        document.getElementById("member-form-card").scrollIntoView({ behavior: "smooth" });
    };

    window.adminDeleteMember = async function (id) {
        const m = window.familyDataManager.getMemberById(id);
        if (!m) return;
        if (!window.authManager.canManageMember(m)) {
            toast("Tài khoản của Bác/Anh/Chị không có quyền xóa thành viên ngoài Chi phụ trách!", "error");
            return;
        }
        if (!confirm(`Bác/Anh/Chị có chắc chắn muốn xóa "${m.ho_ten}" (Đời ${m.doi_thu} — ${m.chi_nhanh}) khỏi gia phả không?`)) return;

        try {
            await window.familyDataManager.deleteMember(id);
            await window.authManager.logAudit({
                action: "Xóa",
                branch: m.chi_nhanh,
                target: `${m.ho_ten} (Đời ${m.doi_thu})`,
                details: `Xóa thành viên ${m.ho_ten} (Mã: ${id}) thuộc ${m.chi_nhanh}`
            });
            await refreshDashboard();
            toast(`Đã xóa "${m.ho_ten}" và tự động đồng bộ sang trang Gia Phả chính!`);
        } catch (err) {
            toast(err.message, "error");
        }
    };

    window.adminToggleAccount = async function (accId) {
        const res = await window.authManager.toggleAccountStatus(accId);
        if (!res.success) {
            toast(res.message, "error");
            return;
        }
        await renderBranchAccountsTable();
        await renderAuditLogs();
        toast(res.message);
    };

    window.adminRemoveAccount = async function (accId, holderName) {
        if (!confirm(`Xóa hẳn tài khoản phụ trách Chi của "${holderName}"?`)) return;
        const res = await window.authManager.deleteBranchAccount(accId);
        if (!res.success) {
            toast(res.message, "error");
            return;
        }
        await renderBranchAccountsTable();
        await renderAuditLogs();
        toast(res.message);
    };

    window.adminResetAccountPw = async function (accId, holderName) {
        const newPw = prompt(`Nhập mật khẩu mới dễ nhớ để cấp lại cho "${holderName}":`);
        if (newPw === null) return;
        const res = await window.authManager.resetBranchPassword(accId, newPw);
        if (!res.success) {
            toast(res.message, "error");
            return;
        }
        await renderBranchAccountsTable();
        await renderAuditLogs();
        toast(res.message);
    };

    async function refreshDashboard() {
        const session = window.authManager.getCurrentSession();
        const isTQ = window.authManager.isTongQuan();

        if (session) {
            document.getElementById("admin-session-name").textContent = session.role_title;
        }

        // Chỉ Tổng Quản Trị mới thấy nút Nhập Excel đè toàn bộ, Khôi phục gốc toàn bộ & Checkbox Trục Chính Thống
        const wrapImport = document.getElementById("wrap-import-excel");
        const btnResetDefault = document.getElementById("btn-reset-default");
        const wrapTrucChinh = document.getElementById("wrap-truc-chinh");
        if (wrapImport) wrapImport.style.display = isTQ ? "inline-flex" : "none";
        if (btnResetDefault) btnResetDefault.style.display = isTQ ? "inline-flex" : "none";
        if (wrapTrucChinh) wrapTrucChinh.style.display = isTQ ? "block" : "none";

        renderScopeBanner();
        renderStats();
        populateBranchSelect(session && !isTQ ? session.scope_branch : "Chi Họ Trần Làng Nam");
        populateParentSelect(document.getElementById("m-parent-id")?.value || "", document.getElementById("m-id")?.value || "");
        renderMembersTable();
        await renderBranchAccountsTable();
        await renderAuditLogs();
        await renderContributions();
    }

    document.addEventListener("DOMContentLoaded", async () => {
        await window.familyDataManager.init();
        await window.authManager.init();

        // Nút Hiện / Ẩn chữ mật khẩu trên màn hình đăng nhập để bà con dễ nhìn
        document.getElementById("btn-toggle-login-pw")?.addEventListener("click", (e) => {
            const inp = document.getElementById("input-admin-password");
            if (!inp) return;
            const isPw = inp.type === "password";
            inp.type = isPw ? "text" : "password";
            e.currentTarget.textContent = isPw ? "🙈 Ẩn chữ" : "👁️ Hiện chữ";
        });

        // Kiểm tra nếu đã đăng nhập sẵn
        if (window.authManager.isLoggedIn()) {
            showSection(true);
            resetForm();
            await refreshDashboard();
            const params = new URLSearchParams(location.search);
            if (params.get("edit")) window.adminEditMember(params.get("edit"));
        } else {
            showSection(false);
        }

        // Xử lý Đăng nhập bằng Số điện thoại / Tên đăng nhập + Mật khẩu
        document.getElementById("form-admin-login")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const username = document.getElementById("input-admin-username").value;
            const pw = document.getElementById("input-admin-password").value;
            const res = await window.authManager.login(username, pw);
            if (!res.success) {
                toast(res.message, "error");
                return;
            }
            document.getElementById("input-admin-password").value = "";
            showSection(true);
            resetForm();
            await refreshDashboard();
            toast(`Xin chào ${res.account.holder}! Đã vào trang Quản Trị.`);
            const params = new URLSearchParams(location.search);
            if (params.get("edit")) window.adminEditMember(params.get("edit"));
        });

        // Tự động điền Đời thứ = Đời Cha/Mẹ + 1 & Chi nhánh khi chọn Cha/Mẹ (giúp bà con không sợ nhầm số đời!)
        document.getElementById("m-parent-id")?.addEventListener("change", (e) => {
            const parentId = e.target.value;
            if (!parentId) return;
            const p = window.familyDataManager.getMemberById(parentId);
            if (!p) return;
            document.getElementById("m-doi-thu").value = (Number(p.doi_thu) || 1) + 1;
            const existingChildren = window.familyDataManager.getChildren(parentId);
            if (!document.getElementById("m-id").value) {
                document.getElementById("m-thu-tu").value = existingChildren.length + 1;
            }
            if (window.authManager.canManageBranch(p.chi_nhanh)) {
                populateBranchSelect(p.chi_nhanh);
            }
        });

        // Đóng các cửa sổ Modal
        document.querySelectorAll(".modal-close-btn").forEach(b => {
            b.addEventListener("click", () => {
                document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("active"));
            });
        });

        // Đăng xuất
        document.getElementById("btn-admin-logout")?.addEventListener("click", () => {
            window.authManager.logout();
            showSection(false);
            toast("Đã đăng xuất an toàn.", "info");
        });

        // Lưu Thêm / Sửa thành viên (kèm kiểm tra khóa Chi & ghi Nhật ký localStorage)
        document.getElementById("member-form")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const session = window.authManager.getCurrentSession();
            if (!session) {
                toast("Vui lòng đăng nhập lại!", "error");
                return;
            }

            const existingId = document.getElementById("m-id").value.trim();
            const existingMember = existingId ? window.familyDataManager.getMemberById(existingId) : null;
            if (existingMember && !window.authManager.canManageMember(existingMember)) {
                toast("Không thể sửa thành viên thuộc Chi khác!", "error");
                return;
            }

            const chosenBranch = window.authManager.isTongQuan()
                ? (document.getElementById("m-chi-nhanh").value || "Chi Họ Trần Làng Nam")
                : (window.authManager.canManageBranch(document.getElementById("m-chi-nhanh").value)
                    ? document.getElementById("m-chi-nhanh").value
                    : session.scope_branch);

            const id = existingId || ("TR_" + Date.now().toString(36).toUpperCase());
            const payload = {
                id,
                parent_id: document.getElementById("m-parent-id").value || null,
                ho_ten: document.getElementById("m-ho-ten").value.trim(),
                ten_hieu: document.getElementById("m-ten-hieu").value.trim(),
                gioi_tinh: document.getElementById("m-gioi-tinh").value,
                doi_thu: parseInt(document.getElementById("m-doi-thu").value, 10) || 1,
                thu_tu: parseInt(document.getElementById("m-thu-tu").value, 10) || 1,
                chi_nhanh: chosenBranch,
                truc_chinh: window.authManager.isTongQuan()
                    ? document.getElementById("m-truc-chinh").checked
                    : (existingMember ? !!existingMember.truc_chinh : false),
                con_song: document.getElementById("m-con-song").value === "true",
                ngay_sinh: document.getElementById("m-ngay-sinh").value.trim(),
                ngay_mat_am: document.getElementById("m-ngay-mat-am").value.trim(),
                vo_chong: document.getElementById("m-vo-chong").value.trim(),
                mo_phan: document.getElementById("m-mo-phan").value.trim(),
                danh_hieu: document.getElementById("m-danh-hieu").value.trim(),
                tieu_su: document.getElementById("m-tieu-su").value.trim(),
                cong_duc: document.getElementById("m-cong-duc").value.trim(),
                so_vang: existingMember ? !!existingMember.so_vang : document.getElementById("m-truc-chinh").checked
            };

            await window.familyDataManager.saveMember(payload);
            await window.authManager.logAudit({
                action: existingId ? "Sửa" : "Thêm",
                branch: payload.chi_nhanh,
                target: `${payload.ho_ten} (Đời ${payload.doi_thu})`,
                details: `${existingId ? "Cập nhật thông tin" : "Thêm mới thành viên"} ${payload.ho_ten} — Đời ${payload.doi_thu} (${payload.chi_nhanh})`
            });

            resetForm();
            await refreshDashboard();
            toast(`Đã ${existingId ? "cập nhật" : "thêm mới"} "${payload.ho_ten}" và tự động đồng bộ sang Gia Phả chính!`);
        });

        document.getElementById("btn-reset-form")?.addEventListener("click", resetForm);
        document.getElementById("admin-filter-input")?.addEventListener("input", renderMembersTable);
        document.getElementById("audit-action-filter")?.addEventListener("change", renderAuditLogs);

        // Cấp quyền mới cho người phụ trách Chi (Chỉ Tổng Quản Trị)
        document.getElementById("form-branch-acc")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const holder = document.getElementById("ba-holder").value;
            const phone = document.getElementById("ba-phone").value;
            const password = document.getElementById("ba-pw").value;
            const scopeBranch = document.getElementById("ba-branch").value;

            const res = await window.authManager.addBranchAccount({ holder, phone, password, scopeBranch });
            if (!res.success) {
                toast(res.message, "error");
                return;
            }
            e.target.reset();
            await renderBranchAccountsTable();
            await renderAuditLogs();
            toast(`Đã cấp quyền phụ trách [${scopeBranch}] cho ${holder} (SĐT: ${res.account.username})!`);
        });

        // Đổi mật khẩu cá nhân
        document.getElementById("btn-open-change-pw")?.addEventListener("click", () => {
            document.getElementById("modal-change-pw")?.classList.add("active");
        });
        document.getElementById("form-change-pw")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const oldPw = document.getElementById("pw-old").value;
            const newPw = document.getElementById("pw-new").value;
            const confirmPw = document.getElementById("pw-confirm").value;
            if (newPw !== confirmPw) {
                toast("Mật khẩu nhập lại chưa khớp!", "error");
                return;
            }
            const res = await window.authManager.changePassword(oldPw, newPw);
            if (!res.success) {
                toast(res.message, "error");
                return;
            }
            e.target.reset();
            document.getElementById("modal-change-pw")?.classList.remove("active");
            await renderAuditLogs();
            toast(res.message);
        });

        // Nút tải tệp data_gia_pha.js để sao lưu vĩnh viễn
        const downloadDataGiaPhaJs = async () => {
            const jsSource = window.familyDataManager.generateDataGiaPhaJsSource();
            const blob = new Blob([jsSource], { type: "application/javascript;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "data_gia_pha.js";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            await window.authManager.logAudit({
                action: "Sao lưu",
                branch: window.authManager.getCurrentSession()?.scope_branch || "Tất cả",
                target: "data_gia_pha.js",
                details: "Tải tệp sao lưu data_gia_pha.js về thiết bị"
            });
            await renderAuditLogs();
            toast("Đã tải tệp data_gia_pha.js! Hãy lưu đè vào thư mục data/ nếu muốn đồng bộ bằng tệp .bat.");
        };

        document.getElementById("btn-export-data-js")?.addEventListener("click", downloadDataGiaPhaJs);
        document.getElementById("btn-step1-download-js")?.addEventListener("click", downloadDataGiaPhaJs);

        // ================= ĐỒNG BỘ LÊN WEB CHUNG (GITHUB HT1) =================
        const GH_CFG_KEY = "hotran_vn2111_github_sync_cfg_v1";
        const setGhStatus = (html, isError = false) => {
            const box = document.getElementById("gh-sync-status");
            if (!box) return;
            box.style.display = "block";
            box.style.background = isError ? "#FEE2E2" : "#DCFCE7";
            box.style.border = isError ? "1.5px solid #EF4444" : "1.5px solid #22C55E";
            box.style.color = isError ? "#991B1B" : "#166534";
            box.innerHTML = html;
        };

        const utf8ToBase64 = (str) => {
            const bytes = new TextEncoder().encode(str);
            let binary = "";
            const chunkSize = 0x8000;
            for (let i = 0; i < bytes.length; i += chunkSize) {
                binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
            }
            return btoa(binary);
        };

        const base64ToUtf8 = (b64) => {
            const clean = String(b64 || "").replace(/\s+/g, "");
            const binary = atob(clean);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            return new TextDecoder("utf-8").decode(bytes);
        };

        document.getElementById("btn-open-github-sync")?.addEventListener("click", () => {
            try {
                const saved = JSON.parse(localStorage.getItem(GH_CFG_KEY) || "{}");
                if (saved.repo) document.getElementById("gh-repo-slug").value = saved.repo;
                if (saved.branch) document.getElementById("gh-repo-branch").value = saved.branch;
                if (saved.token) document.getElementById("gh-api-token").value = saved.token;
            } catch (e) {}
            const statusBox = document.getElementById("gh-sync-status");
            if (statusBox) statusBox.style.display = "none";
            document.getElementById("modal-github-sync")?.classList.add("active");
        });

        document.getElementById("btn-toggle-gh-token")?.addEventListener("click", (e) => {
            const inp = document.getElementById("gh-api-token");
            if (!inp) return;
            const isPw = inp.type === "password";
            inp.type = isPw ? "text" : "password";
            e.currentTarget.textContent = isPw ? "🙈 Ẩn mã" : "👁️ Hiện mã";
        });

        // Đẩy thẳng tệp data/data_gia_pha.js lên GitHub HT1 qua GitHub REST API
        document.getElementById("btn-push-github-api")?.addEventListener("click", async () => {
            const repoSlug = (document.getElementById("gh-repo-slug")?.value || "thuan-dtp/HT1").trim();
            const branch = (document.getElementById("gh-repo-branch")?.value || "main").trim();
            const token = (document.getElementById("gh-api-token")?.value || "").trim();

            if (!token) {
                setGhStatus("⚠️ Vui lòng dán mã <strong>GitHub Token</strong> vào ô trên (hoặc dùng Cách 1 nhấp đúp tệp <code>DONG_BO_LEN_GITHUB_HT1.bat</code> trên máy tính)!", true);
                return;
            }

            try {
                localStorage.setItem(GH_CFG_KEY, JSON.stringify({ repo: repoSlug, branch, token }));
            } catch (e) {}

            setGhStatus("⏳ Đang kết nối và đẩy dữ liệu trực tiếp lên kho <strong>" + escapeHtml(repoSlug) + "</strong>...");

            try {
                const apiUrl = `https://api.github.com/repos/${repoSlug}/contents/data/data_gia_pha.js`;
                const headers = {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/vnd.github+json"
                };

                // Lấy SHA hiện tại của data/data_gia_pha.js (nếu đã tồn tại)
                let currentSha = undefined;
                const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
                if (getRes.ok) {
                    const meta = await getRes.json();
                    currentSha = meta.sha;
                } else if (getRes.status !== 404) {
                    const errJson = await getRes.json().catch(() => ({}));
                    throw new Error(errJson.message || `Không đọc được kho ${repoSlug} (Mã lỗi ${getRes.status})`);
                }

                const jsSource = window.familyDataManager.generateDataGiaPhaJsSource();
                const actor = window.authManager.getCurrentSession()?.holder || "Quản Trị Viên";
                const putBody = {
                    message: `Đồng bộ Gia Phả Họ Trần HT1 từ Quản Trị (${actor}) - ${new Date().toLocaleString("vi-VN")}`,
                    content: utf8ToBase64(jsSource),
                    branch
                };
                if (currentSha) putBody.sha = currentSha;

                const putRes = await fetch(apiUrl, {
                    method: "PUT",
                    headers: { ...headers, "Content-Type": "application/json" },
                    body: JSON.stringify(putBody)
                });

                if (!putRes.ok) {
                    const errJson = await putRes.json().catch(() => ({}));
                    throw new Error(errJson.message || `Đẩy dữ liệu thất bại (Mã lỗi ${putRes.status})`);
                }

                const owner = repoSlug.split("/")[0] || "thuan-dtp";
                const repoName = repoSlug.split("/")[1] || "HT1";
                const pagesUrl = `https://${owner}.github.io/${repoName}/`;

                await window.authManager.logAudit({
                    action: "Đồng bộ GitHub",
                    branch: window.authManager.getCurrentSession()?.scope_branch || "Tất cả",
                    target: repoSlug,
                    details: `Đẩy trực tiếp data/data_gia_pha.js (${window.familyDataManager.getAllMembers().length} thành viên) lên GitHub ${repoSlug}`
                });
                await renderAuditLogs();

                setGhStatus(`✅ <strong>ĐÃ ĐẨY THÀNH CÔNG LÊN WEB CHUNG GITHUB HT1!</strong><br>🌐 Mở xem sau 30–60 giây tại: <a href="${pagesUrl}" target="_blank" rel="noopener noreferrer" style="color:#166534; text-decoration:underline;">${pagesUrl}</a>`);
                toast("Đã đồng bộ dữ liệu trực tiếp lên GitHub HT1 thành công!");
            } catch (err) {
                setGhStatus("❌ Lỗi đồng bộ GitHub API: " + escapeHtml(err.message), true);
                toast("Lỗi đẩy lên GitHub: " + err.message, "error");
            }
        });

        // Tải dữ liệu mới nhất từ GitHub HT1 về trình duyệt (đồng bộ 2 chiều)
        document.getElementById("btn-pull-github-api")?.addEventListener("click", async () => {
            const repoSlug = (document.getElementById("gh-repo-slug")?.value || "thuan-dtp/HT1").trim();
            const branch = (document.getElementById("gh-repo-branch")?.value || "main").trim();
            const token = (document.getElementById("gh-api-token")?.value || "").trim();

            setGhStatus("⏳ Đang tải dữ liệu mới nhất từ kho <strong>" + escapeHtml(repoSlug) + "</strong>...");
            try {
                const headers = { "Accept": "application/vnd.github+json" };
                if (token) headers["Authorization"] = `Bearer ${token}`;
                const res = await fetch(`https://api.github.com/repos/${repoSlug}/contents/data/data_gia_pha.js?ref=${encodeURIComponent(branch)}`, { headers, cache: "no-store" });
                if (!res.ok) throw new Error(`Không tải được từ GitHub (Mã ${res.status})`);
                const data = await res.json();
                const jsCode = base64ToUtf8(data.content);
                const match = jsCode.match(/window\.DEFAULT_MEMBERS_HO_TRAN\s*=\s*(\[[\s\S]*?\]);\s*(?:class\s+HoTranIDBStorage|\/\*\*)/);
                if (!match) throw new Error("Không phân tích được danh sách thành viên từ tệp trên GitHub.");
                const parsedMembers = JSON.parse(match[1]);
                if (!Array.isArray(parsedMembers) || !parsedMembers.length) throw new Error("Danh sách thành viên trống.");

                await window.familyDataManager.replaceAllMembers(parsedMembers);
                await refreshDashboard();
                setGhStatus(`✅ Đã đồng bộ thành công <strong>${parsedMembers.length} thành viên</strong> mới nhất từ GitHub HT1 về máy này!`);
                toast(`Đã cập nhật ${parsedMembers.length} thành viên từ GitHub HT1!`);
            } catch (err) {
                setGhStatus("❌ Không tải được dữ liệu từ GitHub: " + escapeHtml(err.message), true);
            }
        });

        // Xuất Excel
        document.getElementById("btn-export-excel")?.addEventListener("click", () => {
            if (!window.XLSX) {
                toast("Không tìm thấy thư viện Excel ngoại tuyến.", "error");
                return;
            }
            const rows = getScopedMembers();
            const ws = XLSX.utils.json_to_sheet(rows);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "GiaPhaHoTranVN");
            XLSX.writeFile(wb, `GiaPha_HoTran_${new Date().toISOString().slice(0, 10)}.xlsx`);
            toast("Đã xuất bảng Excel thành công!");
        });

        // Nhập Excel (Chỉ Tổng Quản Trị)
        document.getElementById("input-import-excel")?.addEventListener("change", async (e) => {
            if (!window.authManager.isTongQuan()) return;
            const file = e.target.files?.[0];
            if (!file || !window.XLSX) return;
            try {
                const buf = await file.arrayBuffer();
                const wb = XLSX.read(buf, { type: "array" });
                const firstSheet = wb.SheetNames[0];
                const rawRows = XLSX.utils.sheet_to_json(wb.Sheets[firstSheet]);
                if (!rawRows.length) throw new Error("Tệp Excel trống.");
                const normalized = rawRows.map((r, idx) => ({
                    id: String(r.id || `TR_IMP_${idx + 1}`),
                    parent_id: r.parent_id ? String(r.parent_id) : null,
                    ho_ten: String(r.ho_ten || "Chưa rõ tên"),
                    ten_hieu: String(r.ten_hieu || ""),
                    gioi_tinh: String(r.gioi_tinh || "Nam"),
                    doi_thu: Number(r.doi_thu) || 1,
                    thu_tu: Number(r.thu_tu) || (idx + 1),
                    chi_nhanh: String(r.chi_nhanh || "Chi Họ Trần Làng Nam"),
                    truc_chinh: Boolean(r.truc_chinh === true || r.truc_chinh === "true" || r.truc_chinh === 1),
                    con_song: !(r.con_song === false || r.con_song === "false" || r.con_song === 0),
                    ngay_sinh: String(r.ngay_sinh || ""),
                    ngay_mat_am: String(r.ngay_mat_am || ""),
                    vo_chong: String(r.vo_chong || ""),
                    mo_phan: String(r.mo_phan || ""),
                    danh_hieu: String(r.danh_hieu || ""),
                    tieu_su: String(r.tieu_su || ""),
                    cong_duc: String(r.cong_duc || ""),
                    so_vang: Boolean(r.so_vang === true || r.so_vang === "true" || r.truc_chinh === true)
                }));
                await window.familyDataManager.replaceAllMembers(normalized);
                await window.authManager.logAudit({
                    action: "Nhập Excel",
                    branch: "Tất cả",
                    target: `${normalized.length} thành viên`,
                    details: `Nhập ${normalized.length} thành viên từ tệp ${file.name}`
                });
                await refreshDashboard();
                toast(`Đã nhập ${normalized.length} thành viên từ Excel và đồng bộ thành công!`);
            } catch (err) {
                toast("Lỗi nhập Excel: " + err.message, "error");
            } finally {
                e.target.value = "";
            }
        });

        // Khôi phục dữ liệu gốc 24 đời (Chỉ Tổng Quản Trị)
        document.getElementById("btn-reset-default")?.addEventListener("click", async () => {
            if (!window.authManager.isTongQuan()) return;
            if (!confirm("Khôi phục lại bộ dữ liệu gốc 24 đời Gia Phả Họ Trần Việt Nam?")) return;
            await window.familyDataManager.resetToDefault();
            await window.authManager.logAudit({
                action: "Khôi phục gốc",
                branch: "Tất cả",
                target: "Toàn bộ 24 đời",
                details: "Khôi phục dữ liệu chuẩn 24 đời Gia Phả Họ Trần Việt Nam"
            });
            await refreshDashboard();
            toast("Đã khôi phục dữ liệu chuẩn 24 đời!");
        });
    });
})();
