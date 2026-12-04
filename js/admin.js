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
        "Chi Họ Trần Lãng Nam",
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
     * Đổ danh sách Cha/Mẹ trực hệ (lọc gọn theo Cành / Chi phụ trách để bà con dễ chọn không nhầm)
     */
    function populateParentSelect(selectedParentId = "", excludeId = "") {
        const sel = document.getElementById("m-parent-id");
        if (!sel) return;
        const isTQ = window.authManager.isTongQuan();
        const session = window.authManager.getCurrentSession();
        const rootId = session ? (session.allowed_root_id || session.allowedRootId || "") : "";

        let candidates = window.familyDataManager.getAllMembers().filter(m => m.id !== excludeId);
        if (!isTQ && session) {
            if (rootId) {
                const scoped = getScopedMembers();
                const allowedIds = new Set(scoped.map(m => m.id));
                // Nếu đang sửa chính vị gốc của Cành -> cho phép giữ nguyên Cha/Mẹ của vị gốc
                if (excludeId === rootId) {
                    const rootObj = window.familyDataManager.getMemberById(rootId);
                    if (rootObj && rootObj.parent_id) allowedIds.add(rootObj.parent_id);
                }
                candidates = candidates.filter(m => allowedIds.has(m.id));
            } else if (session.scope_branch !== "Tất cả") {
                const scoped = getScopedMembers();
                const parentIds = new Set(scoped.map(m => m.id));
                scoped.forEach(m => {
                    if (m.parent_id) parentIds.add(m.parent_id);
                });
                candidates = candidates.filter(m => parentIds.has(m.id));
            }
        }

        const effectiveSelected = selectedParentId || (!isTQ && rootId && excludeId !== rootId ? rootId : "");
        const topOption = isTQ
            ? `<option value="">— Không có (Thủy Tổ Đời 1) —</option>`
            : (rootId ? "" : `<option value="">— Chọn Cha hoặc Mẹ trong Chi —</option>`);

        sel.innerHTML = topOption + candidates
            .map(m => `<option value="${escapeHtml(m.id)}" ${m.id === effectiveSelected ? "selected" : ""}>Đời ${m.doi_thu} — ${escapeHtml(m.ho_ten)} (${escapeHtml(m.chi_nhanh)})</option>`)
            .join("");
    }

    /**
     * Đổ danh sách thành viên gốc của Cành vào ô chọn #ba-root-id (trong mục Phân Quyền Tài Khoản)
     */
    function populateBranchRootSelect() {
        const rootSel = document.getElementById("ba-root-id");
        const branchSel = document.getElementById("ba-branch");
        if (!rootSel) return;

        const dm = window.familyDataManager;
        const selectedBranch = branchSel ? branchSel.value : "Chi Họ Trần Lãng Nam";
        const currentVal = rootSel.value;

        const branchMembers = dm.getAllMembers().filter(m => dm.isMemberInBranch(m, selectedBranch));
        const optionsHtml = branchMembers.map(m => {
            const descCount = Math.max(0, dm.getSubtreeMembers(m.id).length - 1);
            const descLabel = descCount > 0 ? ` — [Gồm ${descCount} hậu duệ]` : "";
            const prefix = descCount > 0 ? "🌳 " : "• ";
            return `<option value="${escapeHtml(m.id)}" ${m.id === currentVal ? "selected" : ""}>${prefix}${escapeHtml(m.ho_ten)} - Đời ${m.doi_thu}${descLabel}</option>`;
        }).join("");

        rootSel.innerHTML = `<option value="">🌿 Toàn bộ [${escapeHtml(selectedBranch)}] (Không giới hạn riêng 1 Cành)</option>` + optionsHtml;
    }

    function renderScopeBanner() {
        const banner = document.getElementById("admin-scope-banner");
        const isTQ = window.authManager.isTongQuan();
        const session = window.authManager.getCurrentSession();
        if (!banner || !session) return;

        if (isTQ) {
            banner.innerHTML = `
                👑 <strong>Cấp 3 — Quyền Tổng Quản Trị Toàn Hệ Thống:</strong> Bác/Anh đang đăng nhập tài khoản <strong>${escapeHtml(session.holder)}</strong>.
                Xem đầy đủ ngày tháng năm sinh của toàn bộ các đời, các chi, các cành; cấp quyền theo từng Cành gốc và giám sát toàn bộ lịch sử thay đổi bên dưới.
            `;
        } else {
            const rootId = session.allowed_root_id || session.allowedRootId || "";
            const rootMember = rootId ? window.familyDataManager.getMemberById(rootId) : null;
            const scopeTitle = rootMember
                ? `Cành ${rootMember.ho_ten} (Đời ${rootMember.doi_thu} — gồm ${window.familyDataManager.getSubtreeMembers(rootId).length} thành viên)`
                : session.scope_branch;

            banner.innerHTML = `
                🌿 <strong>Cấp 2 — Đã mở quyền Cành / Chi phụ trách: <span style="color:#B91C1C;">${escapeHtml(scopeTitle)}</span></strong><br>
                Bác/Anh/Chị <strong>${escapeHtml(session.holder)}</strong> (SĐT: <strong>${escapeHtml(session.username)}</strong>) được xem đầy đủ ngày tháng năm sinh trên trang Gia Phả chính và quản lý toàn bộ con, cháu, chắt trực thuộc <strong>${escapeHtml(scopeTitle)}</strong>!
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
            const dm = window.familyDataManager;
            const parent = m.parent_id ? dm.getMemberById(m.parent_id) : null;
            const siblings = m.parent_id
                ? dm.getChildren(m.parent_id)
                : dm.getAllMembers().filter(x => !x.parent_id && Number(x.doi_thu) === Number(m.doi_thu));
            const sibIdx = siblings.findIndex(s => s.id === m.id);
            const canMoveUp = sibIdx > 0;
            const canMoveDown = sibIdx >= 0 && sibIdx < siblings.length - 1;
            const displayOrder = sibIdx >= 0 ? (sibIdx + 1) : (m.thu_tu || 1);

            return `
                <tr>
                    <td>
                        <strong>Đời ${m.doi_thu}</strong>
                        <div style="font-size:0.84rem; color:var(--gold-bronze); font-weight:700;">Thứ ${displayOrder}${siblings.length > 1 ? `/${siblings.length}` : ""}</div>
                    </td>
                    <td>
                        <strong style="font-size:1.05rem; color:var(--lacquer-primary);">${escapeHtml(m.ho_ten)}</strong>
                        ${m.truc_chinh ? '<span class="badge-pill badge-mainline" style="margin-left:4px;">★ Trục Chính</span>' : ""}
                        ${m.ten_hieu ? `<div style="font-size:0.86rem; color:var(--text-muted);">${escapeHtml(m.ten_hieu)}</div>` : ""}
                        ${m.vo_chong ? `<div style="font-size:0.86rem; color:var(--gold-bronze);">💍 Vợ/Chồng: ${escapeHtml(m.vo_chong)}</div>` : ""}
                    </td>
                    <td>${escapeHtml(m.gioi_tinh)}</td>
                    <td>${parent ? escapeHtml(parent.ho_ten) : "<em>Thủy Tổ</em>"}</td>
                    <td><strong>${escapeHtml(m.chi_nhanh)}</strong></td>
                    <td>${m.con_song ? `🟢 Còn sống${m.ngay_sinh ? " (Sinh " + escapeHtml(m.ngay_sinh) + ")" : ""}` : `✦ Tiền nhân • Đã khuất ${m.ngay_mat_am ? "(" + escapeHtml(m.ngay_mat_am) + " ÂL)" : ""}`}</td>
                    <td>
                        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
                            <button type="button" class="btn-row-action" style="background:#EFF6FF; color:#1E40AF; border-color:#93C5FD; padding:6px 10px; ${canMoveUp ? "" : "opacity:0.38; cursor:not-allowed;"}" ${canMoveUp ? "" : "disabled"} title="Đưa lên trên anh/chị liền kề (cùng Cha/Mẹ)" onclick="window.adminMoveMemberOrder('${escapeHtml(m.id)}', -1)">⬆️ Lên</button>
                            <button type="button" class="btn-row-action" style="background:#EFF6FF; color:#1E40AF; border-color:#93C5FD; padding:6px 10px; ${canMoveDown ? "" : "opacity:0.38; cursor:not-allowed;"}" ${canMoveDown ? "" : "disabled"} title="Đưa xuống dưới em liền kề (cùng Cha/Mẹ)" onclick="window.adminMoveMemberOrder('${escapeHtml(m.id)}', 1)">⬇️ Xuống</button>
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
            const rId = acc.allowed_root_id || acc.allowedRootId || "";
            const rMem = rId ? window.familyDataManager.getMemberById(rId) : null;
            const subtreeTotal = rId ? window.familyDataManager.getSubtreeMembers(rId).length : 0;
            const scopeHtml = rMem
                ? `<div style="color:var(--lacquer-primary); font-weight:800;">🌳 Cành: ${escapeHtml(rMem.ho_ten)} (Đời ${rMem.doi_thu})</div>
                   <div style="font-size:0.84rem; color:var(--gold-bronze); font-weight:600;">Gồm ${subtreeTotal} thành viên • ${escapeHtml(acc.scope_branch)}</div>`
                : `<strong>🌿 Toàn chi: ${escapeHtml(acc.scope_branch)}</strong>`;

            return `
                <tr>
                    <td>
                        <strong style="font-size:1.02rem; color:var(--lacquer-primary);">${escapeHtml(acc.holder)}</strong>
                        <div style="font-size:0.9rem;">📱 SĐT đăng nhập: <strong>${escapeHtml(acc.username)}</strong></div>
                        ${acc.password_hint ? `<div style="font-size:0.85rem; color:var(--text-muted);">🔑 Mật khẩu đã cấp: <code>${escapeHtml(acc.password_hint)}</code></div>` : ""}
                    </td>
                    <td>${scopeHtml}</td>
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

    function syncThuBacPresetFromNumber(orderVal) {
        const preset = document.getElementById("m-thu-bac-preset");
        if (!preset) return;
        const num = parseInt(orderVal, 10) || 1;
        preset.value = (num >= 1 && num <= 10) ? String(num) : "custom";
    }

    function resetForm() {
        const form = document.getElementById("member-form");
        if (form) form.reset();
        document.getElementById("m-id").value = "";
        document.getElementById("m-doi-thu").value = "24";
        document.getElementById("m-thu-tu").value = "1";
        syncThuBacPresetFromNumber(1);
        document.getElementById("m-con-song").value = "true";
        document.getElementById("form-mode-title").textContent = "➕ THÊM NGƯỜI MỚI VÀO GIA PHẢ";
        const session = window.authManager.getCurrentSession();
        populateBranchSelect(session && !window.authManager.isTongQuan() ? session.scope_branch : "Chi Họ Trần Lãng Nam");
        populateParentSelect("", "");
    }

    window.adminMoveMemberOrder = async function (id, direction) {
        const m = window.familyDataManager.getMemberById(id);
        if (!m) return;
        if (!window.authManager.canManageMember(m)) {
            toast("Tài khoản của Bác/Anh/Chị chỉ được sắp xếp thứ tự trong Chi mình phụ trách!", "error");
            return;
        }
        try {
            const res = await window.familyDataManager.moveSiblingOrder(id, direction);
            if (!res.moved) {
                toast("Thành viên này đã ở vị trí đầu/cuối trong anh chị em cùng Cha/Mẹ!", "info");
                return;
            }
            await window.authManager.logAudit({
                action: "Sửa",
                branch: m.chi_nhanh,
                target: `${m.ho_ten} (Đời ${m.doi_thu})`,
                details: `Đổi thứ bậc trong gia đình của ${m.ho_ten} sang Thứ ${res.newOrder}/${res.totalSiblings}`
            });
            await refreshDashboard();
            toast(`Đã xếp "${m.ho_ten}" sang vị trí Thứ ${res.newOrder}/${res.totalSiblings} trong gia đình và đồng bộ sang Phả Đồ!`);
        } catch (err) {
            toast(err.message, "error");
        }
    };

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
        syncThuBacPresetFromNumber(m.thu_tu || 1);
        populateBranchSelect(m.chi_nhanh || "Chi Họ Trần Lãng Nam");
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

        // Cả Tổng Quản Trị & Người phụ trách Chi đều dùng được nút Nhập Excel (Nối thêm an toàn, không ghi đè!)
        const wrapImport = document.getElementById("wrap-import-excel");
        const btnResetDefault = document.getElementById("btn-reset-default");
        const wrapTrucChinh = document.getElementById("wrap-truc-chinh");
        if (wrapImport) wrapImport.style.display = "inline-flex";
        if (btnResetDefault) btnResetDefault.style.display = isTQ ? "inline-flex" : "none";
        if (wrapTrucChinh) wrapTrucChinh.style.display = isTQ ? "block" : "none";

        renderScopeBanner();
        renderStats();
        populateBranchSelect(session && !isTQ ? session.scope_branch : "Chi Họ Trần Lãng Nam");
        populateParentSelect(document.getElementById("m-parent-id")?.value || "", document.getElementById("m-id")?.value || "");
        if (isTQ) populateBranchRootSelect();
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

        // Đồng bộ 2 chiều giữa ô chọn Thứ bậc trong gia đình (#m-thu-bac-preset) và ô số (#m-thu-tu)
        document.getElementById("m-thu-bac-preset")?.addEventListener("change", (e) => {
            const val = e.target.value;
            const numInput = document.getElementById("m-thu-tu");
            if (val !== "custom" && numInput) {
                numInput.value = val;
            } else if (numInput) {
                numInput.focus();
            }
        });
        document.getElementById("m-thu-tu")?.addEventListener("input", (e) => {
            syncThuBacPresetFromNumber(e.target.value);
        });

        // Tự động điền Đời thứ = Đời Cha/Mẹ + 1 & Thứ bậc tiếp theo & Chi nhánh khi chọn Cha/Mẹ
        document.getElementById("m-parent-id")?.addEventListener("change", (e) => {
            const parentId = e.target.value;
            if (!parentId) return;
            const p = window.familyDataManager.getMemberById(parentId);
            if (!p) return;
            document.getElementById("m-doi-thu").value = (Number(p.doi_thu) || 1) + 1;
            const existingChildren = window.familyDataManager.getChildren(parentId);
            if (!document.getElementById("m-id").value) {
                const nextOrd = existingChildren.length + 1;
                document.getElementById("m-thu-tu").value = nextOrd;
                syncThuBacPresetFromNumber(nextOrd);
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

            const rootScopeId = session.allowed_root_id || session.allowedRootId || "";
            let chosenParentId = document.getElementById("m-parent-id").value || null;
            if (!window.authManager.isTongQuan() && rootScopeId && existingId !== rootScopeId) {
                if (!chosenParentId) chosenParentId = rootScopeId;
                if (!window.familyDataManager.isDescendantOrSelf(chosenParentId, rootScopeId)) {
                    toast("Vui lòng chọn Cha/Mẹ nằm trong phạm vi Cành mình phụ trách!", "error");
                    return;
                }
            }

            const chosenBranch = window.authManager.isTongQuan()
                ? (document.getElementById("m-chi-nhanh").value || "Chi Họ Trần Lãng Nam")
                : (window.authManager.canManageBranch(document.getElementById("m-chi-nhanh").value)
                    ? document.getElementById("m-chi-nhanh").value
                    : session.scope_branch);

            const id = existingId || ("TR_" + Date.now().toString(36).toUpperCase());
            const payload = {
                id,
                parent_id: chosenParentId,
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

        document.getElementById("ba-branch")?.addEventListener("change", populateBranchRootSelect);

        // Cấp quyền mới cho Trưởng Cành / Người phụ trách Chi (Chỉ Tổng Quản Trị)
        document.getElementById("form-branch-acc")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const holder = document.getElementById("ba-holder").value;
            const phone = document.getElementById("ba-phone").value;
            const password = document.getElementById("ba-pw").value;
            let scopeBranch = document.getElementById("ba-branch").value;
            const allowedRootId = document.getElementById("ba-root-id")?.value || "";
            let allowedRootName = "";

            if (allowedRootId) {
                const rootMem = window.familyDataManager.getMemberById(allowedRootId);
                if (rootMem) {
                    allowedRootName = `${rootMem.ho_ten} - Đời ${rootMem.doi_thu}`;
                    if (rootMem.chi_nhanh) scopeBranch = rootMem.chi_nhanh;
                }
            }

            const res = await window.authManager.addBranchAccount({
                holder,
                phone,
                password,
                scopeBranch,
                allowedRootId,
                allowedRootName
            });
            if (!res.success) {
                toast(res.message, "error");
                return;
            }
            e.target.reset();
            populateBranchRootSelect();
            await renderBranchAccountsTable();
            await renderAuditLogs();
            const labelDesc = allowedRootName ? `Cành ${allowedRootName}` : scopeBranch;
            toast(`Đã cấp quyền [${labelDesc}] cho ${holder} (SĐT: ${res.account.username})!`);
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

        // ================= BỘ ĐỌC EXCEL THÔNG MINH (NỐI THÊM AN TOÀN & HỖ TRỢ CỘT THEO ĐỜI NHƯ "Thông tin CG.xlsx") =================
        const inferGenderFromName = (fullName, explicitGender = "") => {
            const gNorm = window.familyDataManager.normalizeVietnamese(explicitGender);
            if (gNorm === "nu" || gNorm === "female" || gNorm === "f" || gNorm.includes("gai")) return "Nữ";
            if (gNorm === "nam" || gNorm === "male" || gNorm === "m" || gNorm.includes("trai")) return "Nam";
            const nNorm = " " + window.familyDataManager.normalizeVietnamese(fullName) + " ";
            if (nNorm.includes(" thi ") || nNorm.includes(" ngoc ") || nNorm.includes(" thu ") || nNorm.includes(" phuong ") || nNorm.includes(" huyen ") || nNorm.includes(" dieu ") || nNorm.includes(" thuy ")) {
                if (!nNorm.includes(" van ") && !nNorm.includes(" duc ") && !nNorm.includes(" quoc ") && !nNorm.includes(" quang ") && !nNorm.includes(" tien ")) {
                    return "Nữ";
                }
            }
            return "Nam";
        };

        const parsePersonCellText = (rawCell) => {
            if (rawCell === null || rawCell === undefined) return null;
            let text = String(rawCell).replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
            if (!text) return null;

            // Loại bỏ số thứ tự đầu dòng: "1.", "1)", "01 -", "•", "+"
            text = text.replace(/^(?:\d+[\.\)\-:\s]+|[-•+*]+\s*)/, "").trim();
            if (!text) return null;

            const norm = window.familyDataManager.normalizeVietnamese(text);
            if (!norm || /^\d+$/.test(norm)) return null;
            if (["stt", "ho va ten", "ho ten", "ghi chu", "tong", "tong cong", "cong"].includes(norm)) return null;
            if (/^(?:doi|the he)\s*(?:thu\s*)?\d+$/.test(norm)) return null;

            let ngaySinh = "";
            let note = "";
            const parenMatch = text.match(/\(([^)]+)\)/);
            if (parenMatch) {
                const inside = parenMatch[1].trim();
                const yearMatch = inside.match(/\b(1[89]\d{2}|20\d{2})\b/);
                if (yearMatch) ngaySinh = yearMatch[1];
                else note = inside;
                text = text.replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
            }

            if (text.length < 2 || text === "Chưa rõ tên") return null;
            return { ho_ten: text, ngay_sinh: ngaySinh, ten_hieu: note };
        };

        const parseExcelWorkbookSmart = (wb, defaultBranch) => {
            const dm = window.familyDataManager;
            // Pool tra cứu gồm toàn bộ thành viên hiện có + các thành viên mới đọc từ Excel
            const workingPool = dm.getAllMembers().map(m => ({ ...m }));
            const extracted = [];
            let idSeq = 1;

            const makeNewId = (gen) => `TR_D${gen}_${Date.now().toString(36).toUpperCase()}_${idSeq++}`;

            const findInPool = (name, gen, parentId = null) => {
                const nNorm = dm.normalizeVietnamese(name);
                if (!nNorm) return null;
                if (parentId) {
                    const exactWithParent = workingPool.find(m =>
                        Number(m.doi_thu) === Number(gen) &&
                        dm.normalizeVietnamese(m.ho_ten) === nNorm &&
                        m.parent_id === parentId
                    );
                    if (exactWithParent) return exactWithParent;
                }
                return workingPool.find(m =>
                    Number(m.doi_thu) === Number(gen) &&
                    dm.normalizeVietnamese(m.ho_ten) === nNorm
                ) || null;
            };

            for (const sheetName of wb.SheetNames) {
                const ws = wb.Sheets[sheetName];
                if (!ws) continue;
                const matrix = XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
                if (!matrix || !matrix.length) continue;

                // 1. Kiểm tra xem Sheet có phải định dạng PHÂN CỘT THEO ĐỜI (VD: Đời 23 | Đời 24 | Đời 25 như Thông tin CG.xlsx) hay không
                let genHeaderRow = -1;
                let genCols = [];
                const maxScan = Math.min(15, matrix.length);

                for (let r = 0; r < maxScan; r++) {
                    const row = matrix[r] || [];
                    const foundCols = [];
                    row.forEach((cell, cIdx) => {
                        const cNorm = dm.normalizeVietnamese(cell);
                        const m = cNorm.match(/^(?:doi|the\s*he)\s*(?:thu\s*)?(\d{1,2})\b|^d(\d{2})$/);
                        if (m) {
                            const gNum = parseInt(m[1] || m[2], 10);
                            if (gNum >= 1 && gNum <= 45) {
                                foundCols.push({ col: cIdx, gen: gNum });
                            }
                        }
                    });
                    if (foundCols.length >= 2) {
                        genHeaderRow = r;
                        genCols = foundCols.sort((a, b) => a.gen - b.gen);
                        break;
                    }
                }

                if (genHeaderRow >= 0 && genCols.length >= 2) {
                    // ĐỊNH DẠNG 1: BẢNG PHÂN CỘT THEO ĐỜI (VD: Đời 23, Đời 24, Đời 25)
                    const minGen = genCols[0].gen;
                    let inferredRootParent = null;

                    // Quét tiêu đề phía trên bảng hoặc tên Sheet xem có nhắc tới tên cụ đời (minGen - 1) không
                    const headerBannerText = dm.normalizeVietnamese(
                        sheetName + " " + matrix.slice(0, genHeaderRow).map(r => (r || []).join(" ")).join(" ")
                    );
                    if (headerBannerText) {
                        inferredRootParent = workingPool.find(m =>
                            Number(m.doi_thu) === minGen - 1 &&
                            m.ho_ten &&
                            headerBannerText.includes(dm.normalizeVietnamese(m.ho_ten))
                        ) || null;
                    }

                    // Quét trước cột đầu tiên (minGen): nếu có ít nhất 1 người đã có sẵn trong cây (như Trần Văn Đại - Đời 23),
                    // tự động suy ra Cha chung (Ông Trần Văn Khiên - LN_22_Khien) cho các anh chị em cùng cột Đời 23!
                    if (!inferredRootParent) {
                        for (let r = genHeaderRow + 1; r < matrix.length; r++) {
                            const parsedFirst = parsePersonCellText((matrix[r] || [])[genCols[0].col]);
                            if (parsedFirst) {
                                const known = findInPool(parsedFirst.ho_ten, minGen, null);
                                if (known && known.parent_id) {
                                    inferredRootParent = workingPool.find(p => p.id === known.parent_id) || null;
                                    if (inferredRootParent) break;
                                }
                            }
                        }
                    }

                    const activeByGen = {};
                    const childCountByParent = {};

                    for (let r = genHeaderRow + 1; r < matrix.length; r++) {
                        const row = matrix[r] || [];
                        for (const gc of genCols) {
                            const parsed = parsePersonCellText(row[gc.col]);
                            if (!parsed) continue;

                            // Khi sang một người mới ở Đời gc.gen -> xóa trạng thái con/cháu đời sâu hơn của dòng trước
                            genCols.forEach(other => {
                                if (other.gen > gc.gen) delete activeByGen[other.gen];
                            });

                            const parentObj = activeByGen[gc.gen - 1] || (gc.gen === minGen ? inferredRootParent : null);
                            const parentId = parentObj ? parentObj.id : null;

                            let person = findInPool(parsed.ho_ten, gc.gen, parentId);
                            if (person) {
                                if (!person.parent_id && parentId && Number(person.doi_thu) > 1) {
                                    person.parent_id = parentId;
                                }
                                if (parsed.ngay_sinh && !person.ngay_sinh) person.ngay_sinh = parsed.ngay_sinh;
                                if (!inferredRootParent && gc.gen === minGen && person.parent_id) {
                                    inferredRootParent = workingPool.find(p => p.id === person.parent_id) || null;
                                }
                                extracted.push(person);
                            } else {
                                const pKey = parentId || ("ROOT_" + gc.gen);
                                if (!childCountByParent[pKey]) {
                                    childCountByParent[pKey] = workingPool.filter(m => m.parent_id === parentId && Number(m.doi_thu) === gc.gen).length;
                                }
                                childCountByParent[pKey]++;

                                const inheritedBranch = (parentObj && parentObj.chi_nhanh) ? parentObj.chi_nhanh : defaultBranch;
                                person = {
                                    id: makeNewId(gc.gen),
                                    parent_id: parentId,
                                    ho_ten: parsed.ho_ten,
                                    ten_hieu: parsed.ten_hieu || (parentObj ? `Con ${parentObj.ho_ten}` : ""),
                                    gioi_tinh: inferGenderFromName(parsed.ho_ten),
                                    doi_thu: gc.gen,
                                    thu_tu: childCountByParent[pKey],
                                    chi_nhanh: inheritedBranch,
                                    truc_chinh: false,
                                    con_song: true,
                                    ngay_sinh: parsed.ngay_sinh || "",
                                    ngay_mat_am: "",
                                    vo_chong: "",
                                    mo_phan: "Quê hương Lãng Nam",
                                    danh_hieu: `Hậu duệ Đời ${gc.gen}`,
                                    tieu_su: parentObj ? `Hậu duệ Đời thứ ${gc.gen}, con của ${parentObj.ho_ten}.` : `Hậu duệ Đời thứ ${gc.gen}.`,
                                    cong_duc: "",
                                    so_vang: false
                                };
                                workingPool.push(person);
                                extracted.push(person);
                            }

                            activeByGen[gc.gen] = person;
                        }
                    }
                    continue;
                }

                // 2. ĐỊNH DẠNG 2: BẢNG DÒNG THEO TỪNG THÀNH VIÊN (File Xuất Excel chuẩn hoặc bảng cột Tiếng Việt)
                const rawRows = XLSX.utils.sheet_to_json(ws, { defval: "" });
                for (let idx = 0; idx < rawRows.length; idx++) {
                    const r = rawRows[idx];
                    const normRow = {};
                    Object.keys(r).forEach(k => {
                        normRow[dm.normalizeVietnamese(k)] = r[k];
                    });

                    const rawName = r.ho_ten || normRow["ho ten"] || normRow["ho va ten"] || normRow["ten thanh vien"] || normRow["ten"] || "";
                    const parsedName = parsePersonCellText(rawName);
                    if (!parsedName) continue; // Tuyệt đối bỏ qua dòng trống, không bao giờ sinh "Chưa rõ tên"!

                    let parentId = String(r.parent_id || normRow["parentid"] || normRow["ma cha"] || normRow["id cha"] || "").trim() || null;
                    const parentNameRaw = String(normRow["cha"] || normRow["ho ten cha"] || normRow["cha me"] || normRow["than sinh"] || "").trim();
                    let rawGen = parseInt(r.doi_thu || normRow["doi thu"] || normRow["doi"] || normRow["the he"], 10) || 0;

                    if (!parentId && parentNameRaw) {
                        const pFound = workingPool.find(p =>
                            dm.normalizeVietnamese(p.ho_ten) === dm.normalizeVietnamese(parentNameRaw) &&
                            (!rawGen || Number(p.doi_thu) === rawGen - 1)
                        ) || workingPool.find(p => dm.normalizeVietnamese(p.ho_ten) === dm.normalizeVietnamese(parentNameRaw));
                        if (pFound) {
                            parentId = pFound.id;
                            if (!rawGen) rawGen = Number(pFound.doi_thu) + 1;
                        }
                    }

                    if (!rawGen && parentId) {
                        const pObj = workingPool.find(p => p.id === parentId);
                        if (pObj) rawGen = Number(pObj.doi_thu) + 1;
                    }
                    if (!rawGen) continue; // Bỏ qua dòng không xác định được Đời để tránh gán nhầm vào Đời 1!

                    const genderRaw = String(r.gioi_tinh || normRow["gioi tinh"] || "");
                    const conSongVal = r.con_song !== undefined ? r.con_song : normRow["con song"];
                    const isAlive = !(conSongVal === false || conSongVal === "false" || conSongVal === 0 || String(conSongVal).toLowerCase().includes("mat"));

                    const item = {
                        id: String(r.id || normRow["id"] || normRow["ma"] || "").trim() || makeNewId(rawGen),
                        parent_id: parentId,
                        ho_ten: parsedName.ho_ten,
                        ten_hieu: String(r.ten_hieu || normRow["ten hieu"] || normRow["thu bac"] || parsedName.ten_hieu || "").trim(),
                        gioi_tinh: inferGenderFromName(parsedName.ho_ten, genderRaw),
                        doi_thu: rawGen,
                        thu_tu: parseInt(r.thu_tu || normRow["thu tu"], 10) || (idx + 1),
                        chi_nhanh: String(r.chi_nhanh || normRow["chi nhanh"] || normRow["chi"] || defaultBranch).trim() || defaultBranch,
                        truc_chinh: Boolean(r.truc_chinh === true || r.truc_chinh === "true" || r.truc_chinh === 1),
                        con_song: isAlive,
                        ngay_sinh: String(r.ngay_sinh || normRow["ngay sinh"] || normRow["nam sinh"] || parsedName.ngay_sinh || "").trim(),
                        ngay_mat_am: String(r.ngay_mat_am || normRow["ngay mat am"] || normRow["ngay gio"] || "").trim(),
                        vo_chong: String(r.vo_chong || normRow["vo chong"] || normRow["phoi ngau"] || "").trim(),
                        mo_phan: String(r.mo_phan || normRow["mo phan"] || normRow["que quan"] || "Quê hương Lãng Nam").trim(),
                        danh_hieu: String(r.danh_hieu || normRow["danh hieu"] || `Hậu duệ Đời ${rawGen}`).trim(),
                        tieu_su: String(r.tieu_su || normRow["tieu su"] || normRow["ghi chu"] || "").trim(),
                        cong_duc: String(r.cong_duc || normRow["cong duc"] || "").trim(),
                        so_vang: Boolean(r.so_vang === true || r.so_vang === "true" || r.truc_chinh === true)
                    };
                    workingPool.push(item);
                    extracted.push(item);
                }
            }

            return extracted;
        };

        document.getElementById("input-import-excel")?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file || !window.XLSX) return;
            try {
                const session = window.authManager.getCurrentSession();
                const defaultBranch = (session && session.scope_branch && session.scope_branch !== "Tất cả")
                    ? session.scope_branch
                    : "Chi Cụ Chí Hòa - Nhánh ông Thịnh";

                const buf = await file.arrayBuffer();
                const wb = XLSX.read(buf, { type: "array" });
                const parsedItems = parseExcelWorkbookSmart(wb, defaultBranch);

                if (!parsedItems.length) {
                    throw new Error("Không tìm thấy họ tên thành viên hợp lệ kèm cột Đời (ví dụ: Đời 23, Đời 24, Đời 25) trong tệp Excel.");
                }

                // NỐI THÊM (MERGE/APPEND) vào phả hệ hiện tại — TUYỆT ĐỐI KHÔNG GHI ĐÈ XÓA DỮ LIỆU GỐC!
                const mergeRes = await window.familyDataManager.mergeMembers(parsedItems);

                await window.authManager.logAudit({
                    action: "Nhập Excel",
                    branch: defaultBranch,
                    target: `+${mergeRes.addedCount} mới / ${mergeRes.updatedCount} cập nhật`,
                    details: `Nối thêm từ tệp Excel "${file.name}": thêm mới ${mergeRes.addedCount} vị, cập nhật ${mergeRes.updatedCount} vị (Tổng: ${mergeRes.totalCount} thành viên)`
                });
                await refreshDashboard();
                toast(`Đã nối thêm thành công ${mergeRes.addedCount} thành viên mới (cập nhật ${mergeRes.updatedCount} vị) từ "${file.name}"! Tổng phả hệ: ${mergeRes.totalCount} thành viên.`);
            } catch (err) {
                toast("Lỗi nhập Excel: " + err.message, "error");
            } finally {
                e.target.value = "";
            }
        });

        // Khôi phục dữ liệu gốc chuẩn 25 đời (Chỉ Tổng Quản Trị)
        document.getElementById("btn-reset-default")?.addEventListener("click", async () => {
            if (!window.authManager.isTongQuan()) return;
            if (!confirm("Khôi phục lại bộ dữ liệu gốc chuẩn (123 thành viên — 25 đời) Gia Phả Họ Trần Việt Nam?")) return;
            await window.familyDataManager.resetToDefault();
            await window.authManager.logAudit({
                action: "Khôi phục gốc",
                branch: "Tất cả",
                target: "Toàn bộ 25 đời (123 vị)",
                details: "Khôi phục dữ liệu chuẩn 25 đời Gia Phả Họ Trần Việt Nam"
            });
            await refreshDashboard();
            toast("Đã khôi phục dữ liệu chuẩn 25 đời (123 thành viên)!");
        });
    });
})();
