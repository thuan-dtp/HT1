/**
 * BỘ ĐIỀU KHIỂN TRUNG TÂM — GIA PHẢ HỌ TRẦN VIỆT NAM (OFFLINE-FIRST / PWA)
 * - Quản lý 5 Tab chế độ xem phả hệ (Mặc định mở Tab 2: Phả Đồ Cổ Điển)
 * - Thanh công cụ 2 hàng chuẩn bố cục, chuyển đổi linh hoạt giữa Giấy Dó cổ (#FFFDF7) và Ánh Nến / Đêm
 * - Tìm kiếm thành viên dạng nút kính lúp sổ xuống (hỗ trợ có dấu & không dấu, định dạng Họ Tên — Đời thứ X (Chi/Nhánh))
 * - Modal Bia Ký Tiểu Sử tích hợp Trợ lý giọng đọc Tiếng Việt (vi-VN) & nút [Chỉ đường bản đồ] Google Maps
 * - Không gian Thắp Hương & Lưu Bút kèm chuông đồng Web Audio API 100% offline
 */

window.isPrivacyMode = false;
window.currentTab = "tree";

(function () {
    "use strict";

    let audioCtx = null;

    window.showToast = function (msg, type = "success") {
        const el = document.getElementById("app-toast");
        if (!el) return;
        const icons = { success: "✅", warning: "⚠️", error: "❌", info: "ℹ️" };
        el.innerHTML = `${icons[type] || "✅"} ${msg}`;
        el.style.display = "block";
        clearTimeout(el._timer);
        el._timer = setTimeout(() => {
            el.style.display = "none";
        }, 3800);
    };

    window.playTempleBell = function () {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            if (!audioCtx) audioCtx = new AudioCtx();
            if (audioCtx.state === "suspended") audioCtx.resume();
            const now = audioCtx.currentTime;

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(432, now);
            osc.frequency.exponentialRampToValueAtTime(108, now + 4.2);
            gain.gain.setValueAtTime(0.58, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.6);

            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.type = "triangle";
            osc2.frequency.setValueAtTime(864, now);
            osc2.frequency.exponentialRampToValueAtTime(216, now + 2.8);
            gain2.gain.setValueAtTime(0.22, now);
            gain2.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

            osc.connect(gain);
            osc2.connect(gain2);
            gain.connect(audioCtx.destination);
            gain2.connect(audioCtx.destination);

            osc.start(now);
            osc2.start(now);
            osc.stop(now + 4.6);
            osc2.stop(now + 3.1);
        } catch (e) {
            // Bỏ qua nếu trình duyệt chặn tự phát âm thanh
        }
    };

    window.buildBiographySteleHTML = function (member, opts = {}) {
        const cfg = window.GIA_PHA_CONFIG;
        const dm = window.familyDataManager;
        const privacy = dm.shouldHideLivingDetails(member);
        const parent = member.parent_id ? dm.getMemberById(member.parent_id) : null;
        const children = dm.getChildren(member.id);

        const rawLocation = (!privacy && member.mo_phan && member.mo_phan.trim())
            ? member.mo_phan
            : cfg.tu_duong_chi_query;
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawLocation)}`;
        const curRate = window.ttsHelper ? window.ttsHelper.rate : 0.95;

        const cleanAlias = dm.formatCleanCardSubtitle(member) || (privacy ? dm.sanitizeLivingText(member.danh_hieu) : member.danh_hieu) || "";
        const displaySpouse = privacy ? dm.sanitizeLivingText(member.vo_chong) : member.vo_chong;
        const displayBio = privacy ? dm.sanitizeLivingText(member.tieu_su) : member.tieu_su;

        return `
            <div class="biography-stele">
                <div class="stele-header">
                    <div class="stele-ornament">❖ ĐÔNG A TRUYỀN THỪA ❖</div>
                    <div class="stele-title">BIA KÝ TIỂU SỬ &amp; HÀNH TRẠNG</div>
                    <div class="stele-sub">${cfg.ten_dai_toc}</div>
                </div>

                <div class="stele-portrait-wrap">
                    <div class="stele-avatar-frame">${member.doi_thu === 1 ? "👑" : (member.gioi_tinh === "Nữ" ? "👩" : "👨")}</div>
                    <div>
                        <div class="stele-name">${member.ho_ten}</div>
                        <div class="stele-alias">${cleanAlias}</div>
                        ${(() => {
                            const st = dm.formatMemberCardStatus(member);
                            const mainTag = member.truc_chinh ? "★ Trục Chính Thống" : "";
                            const combinedStatus = [st, mainTag].filter(Boolean).join(" • ");
                            return combinedStatus
                                ? `<div class="stele-status ${member.con_song ? "status-alive" : "status-deceased"}">${combinedStatus}</div>`
                                : "";
                        })()}
                    </div>
                </div>

                <!-- THANH TRỢ LÝ GIỌNG ĐỌC TIẾNG VIỆT NAM CHUẨN (vi-VN) -->
                <div class="member-tts-panel">
                    <div class="member-tts-bar">
                        <div class="member-tts-actions">
                            <button type="button" class="btn-tts-ctrl" onclick="window.ttsSpeakMember('${member.id}')">
                                🔊 Nghe Đọc Bia Ký / Tiểu Sử
                            </button>
                            <button type="button" class="btn-tts-ctrl" onclick="window.ttsTogglePause()">
                                ⏯️ Tạm Dừng / Tiếp Tục
                            </button>
                            <button type="button" class="btn-tts-ctrl btn-tts-stop" onclick="window.ttsStop()">
                                ⏹️ Dừng Hẳn
                            </button>
                        </div>
                        <div class="member-tts-speed">
                            <span style="font-size:0.78rem; font-weight:700;">Tốc độ:</span>
                            <button type="button" class="btn-tts-speed ${curRate <= 0.8 ? "active" : ""}" onclick="window.ttsSetRate(0.75, this)">Chậm</button>
                            <button type="button" class="btn-tts-speed ${curRate > 0.8 && curRate < 1.15 ? "active" : ""}" onclick="window.ttsSetRate(0.95, this)">Vừa</button>
                            <button type="button" class="btn-tts-speed ${curRate >= 1.15 ? "active" : ""}" onclick="window.ttsSetRate(1.2, this)">Nhanh</button>
                        </div>
                    </div>
                </div>

                <div class="stele-content-table">
                    <div class="stele-row">
                        <div class="stele-label">Thế hệ / Chi phái:</div>
                        <div><strong>Đời thứ ${member.doi_thu}</strong> • ${member.chi_nhanh}</div>
                    </div>
                    <div class="stele-row">
                        <div class="stele-label">Giới tính / Tự hiệu:</div>
                        <div>${member.gioi_tinh} ${member.ten_hieu ? `— ${member.ten_hieu}` : ""}</div>
                    </div>
                    <div class="stele-row">
                        <div class="stele-label">Bậc thân sinh:</div>
                        <div>${parent ? `<a href="javascript:void(0)" onclick="window.showMemberDetailModal('${parent.id}')"><strong>${parent.ho_ten} (Đời thứ ${parent.doi_thu})</strong></a>` : "Đức Thủy Tổ Đời thứ 1"}</div>
                    </div>
                    <div class="stele-row">
                        <div class="stele-label">Năm / Ngày sinh:</div>
                        <div>${privacy ? "🔒 Bảo mật riêng tư (Đăng nhập tài khoản Cành để xem)" : (member.ngay_sinh || "Đang cập nhật")}</div>
                    </div>
                    ${!member.con_song ? `
                        <div class="stele-row">
                            <div class="stele-label">Ngày Kỵ Nhật (Âm lịch):</div>
                            <div class="text-red font-bold">${member.ngay_mat_am ? `${member.ngay_mat_am} Âm lịch` : "Đang đối chiếu bổ sung"}</div>
                        </div>
                    ` : ""}
                    <div class="stele-row">
                        <div class="stele-label">Phối ngẫu (Vợ/Chồng):</div>
                        <div>${displaySpouse || "Đang cập nhật"}</div>
                    </div>
                    <div class="stele-row">
                        <div class="stele-label">${member.con_song ? "Từ đường hành lễ:" : "Nơi an táng / Từ đường:"}</div>
                        <div>
                            <div>${privacy ? "🔒 Địa chỉ &amp; SĐT cá nhân được bảo mật riêng tư" : (member.mo_phan || cfg.noi_hanh_le)}</div>
                            <div style="margin-top:6px; display:flex; gap:6px; flex-wrap:wrap;">
                                ${!privacy ? `
                                    <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-gps">
                                        📍 Chỉ đường bản đồ
                                    </a>
                                ` : ""}
                                <a href="${cfg.tu_duong_chi_url}" target="_blank" rel="noopener noreferrer" class="btn-gps">
                                    🏛️ GPS Từ Đường Chi Lãng Nam
                                </a>
                            </div>
                        </div>
                    </div>
                    ${children.length > 0 ? `
                        <div class="stele-row">
                            <div class="stele-label">Hậu duệ (${children.length} con):</div>
                            <div style="display:flex; flex-wrap:wrap; gap:6px;">
                                ${children.map(c => `<button type="button" class="btn-royal-sm-outline" onclick="window.showMemberDetailModal('${c.id}')">${c.ho_ten}</button>`).join("")}
                            </div>
                        </div>
                    ` : ""}
                </div>

                <div class="stele-section">
                    <div class="stele-sec-title">📜 TIỂU SỬ &amp; HÀNH TRẠNG</div>
                    <div class="stele-sec-body">${displayBio || "Đang cập nhật tiểu sử chi tiết."}</div>
                </div>

                <div class="stele-section">
                    <div class="stele-sec-title">⭐ CÔNG ĐỨC &amp; GIA PHONG</div>
                    <div class="stele-sec-body">${member.cong_duc || "Kế thừa và gìn giữ truyền thống tốt đẹp của Đại Tộc Họ Trần Việt Nam."}</div>
                </div>

                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
                    ${!opts.inlineMode ? `<button type="button" class="btn-royal-sm" onclick="window.closeAllModals(); window.switchTab('family', '${member.id}')">👨‍👩‍👧‍👦 Xem Cây Gia Đình</button>` : ""}
                    <button type="button" class="btn-royal-sm-outline" onclick="window.closeAllModals(); window.switchTab('tree', '${member.id}')">🌲 Định vị trên Phả Đồ</button>
                    <button type="button" class="btn-royal-sm-outline" onclick="window.openContributeModal('${member.id}')">✍️ Bổ sung sử liệu</button>
                    <a href="admin.html?edit=${encodeURIComponent(member.id)}" class="btn-royal-sm-outline">⚙️ Sửa trong Quản Trị</a>
                </div>
            </div>
        `;
    };

    window.closeAllModals = function () {
        document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("active"));
    };

    window.showMemberDetailModal = function (memberId) {
        const m = window.familyDataManager.getMemberById(memberId);
        if (!m) return;
        const body = document.getElementById("modal-detail-body");
        const modal = document.getElementById("member-detail-modal");
        if (!body || !modal) return;
        body.innerHTML = window.buildBiographySteleHTML(m, { inlineMode: false });
        modal.classList.add("active");
    };

    window.renderGuestbookInto = async function (listEl) {
        if (!listEl || !window.IDBStorage) return;
        const entries = await window.IDBStorage.getAllGuestbook();
        if (!entries.length) {
            listEl.innerHTML = `<div style="color:var(--text-muted); font-size:0.86rem;">Chưa có lưu bút nào. Hãy là người đầu tiên thắp nén tâm hương tri ân Tiên Tổ!</div>`;
            return;
        }
        listEl.innerHTML = entries.map(e => {
            const d = e.thoi_gian ? new Date(e.thoi_gian).toLocaleString("vi-VN") : "";
            return `
                <div class="guestbook-item">
                    <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                        <strong style="color:var(--lacquer-primary);">🪔 ${e.ten_nguoi_gui}</strong>
                        <span style="font-size:0.74rem; color:var(--text-muted);">${d}</span>
                    </div>
                    <div style="font-size:0.78rem; color:var(--gold-bronze); margin-bottom:4px; font-weight:600;">${e.chi_nhanh || "Con cháu Họ Trần Việt Nam"}</div>
                    <div>${e.loi_chuc}</div>
                </div>
            `;
        }).join("");
    };

    window.openIncenseModal = async function () {
        const modal = document.getElementById("incense-modal");
        if (!modal) return;
        modal.classList.add("active");
        await window.renderGuestbookInto(document.getElementById("incense-guestbook-list"));
    };

    window.openContributeModal = function (memberId) {
        window.closeAllModals();
        const modal = document.getElementById("modal-contribute-history");
        if (!modal) return;
        const m = memberId ? window.familyDataManager.getMemberById(memberId) : null;
        document.getElementById("contrib-member-id").value = m ? m.id : "";
        document.getElementById("contrib-member-info").textContent = m
            ? `${m.ho_ten} — Đời thứ ${m.doi_thu} (${m.chi_nhanh})`
            : "Bổ sung sử liệu chung cho Gia Phả Họ Trần Việt Nam & Chi Họ Trần Lãng Nam";
        modal.classList.add("active");
    };

    window.switchTab = function (tabName, focusMemberId = null) {
        window.currentTab = tabName;
        document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
        document.querySelectorAll(".main-nav-item").forEach(b => b.classList.remove("active"));

        const pane = document.getElementById(`pane-${tabName}`);
        const btn = document.getElementById(`nav-btn-${tabName}`);
        if (pane) pane.classList.add("active");
        if (btn) btn.classList.add("active");

        if (tabName === "book" && window.bookView) {
            window.bookView.render();
        } else if (tabName === "tree" && window.classicTree) {
            window.classicTree.render();
            if (focusMemberId) setTimeout(() => window.classicTree.focusMember(focusMemberId), 240);
        } else if (tabName === "family" && window.familyChart) {
            window.familyChart.init(focusMemberId || window.familyChart.currentFocusId);
        } else if (tabName === "galaxy" && window.galaxyOrbit) {
            window.galaxyOrbit.render();
        } else if (tabName === "golden" && window.goldenTab) {
            window.goldenTab.render();
        }
    };

    function initQuickSearch() {
        const btnToggle = document.getElementById("btn-toggle-quick-search");
        const popover = document.getElementById("quick-search-popover");
        const btnClose = document.getElementById("btn-close-quick-search");
        const input = document.getElementById("header-quick-search-input");
        const btnClear = document.getElementById("btn-clear-search");
        const dropdown = document.getElementById("quick-search-dropdown");
        const wrapper = document.getElementById("quick-search-wrapper");
        if (!btnToggle || !popover || !input) return;

        const closePopover = () => {
            popover.style.display = "none";
        };

        const renderResults = (query) => {
            const list = query
                ? window.familyDataManager.searchMembers(query, window.isPrivacyMode)
                : window.familyDataManager.getAllMembers().slice(0, 30);

            dropdown.style.display = "block";
            if (!list.length) {
                dropdown.innerHTML = `<div style="padding:10px; font-size:0.84rem; color:var(--text-muted); text-align:center;">Không tìm thấy thành viên khớp "${query}"</div>`;
                return;
            }
            // Định dạng chuẩn yêu cầu: Họ Tên — Đời thứ X (Chi/Nhánh)
            dropdown.innerHTML = list.map(m => `
                <div class="quick-search-item" data-id="${m.id}">
                    <strong>${m.ho_ten}</strong> — Đời thứ ${m.doi_thu} (${m.chi_nhanh})
                </div>
            `).join("");

            dropdown.querySelectorAll(".quick-search-item").forEach(item => {
                item.addEventListener("click", () => {
                    const id = item.getAttribute("data-id");
                    closePopover();
                    window.switchTab("tree", id);
                    setTimeout(() => window.showMemberDetailModal(id), 450);
                });
            });
        };

        btnToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = popover.style.display === "block";
            popover.style.display = isOpen ? "none" : "block";
            if (!isOpen) {
                input.focus();
                renderResults(input.value.trim());
            }
        });

        btnClose.addEventListener("click", closePopover);
        btnClear.addEventListener("click", () => {
            input.value = "";
            btnClear.style.display = "none";
            renderResults("");
            input.focus();
        });

        input.addEventListener("input", () => {
            const q = input.value.trim();
            btnClear.style.display = q ? "inline-block" : "none";
            renderResults(q);
        });

        document.addEventListener("click", (e) => {
            if (wrapper && !wrapper.contains(e.target)) closePopover();
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closePopover();
                window.closeAllModals();
            }
        });
    }

    function initToolbar() {
        const prefix = window.GIA_PHA_CONFIG.storage_prefix;

        // [A Phóng to] & [A Chuẩn]
        let fontScale = parseFloat(localStorage.getItem(prefix + "font_scale") || "1");
        const applyScale = () => {
            document.documentElement.style.setProperty("--font-scale", String(fontScale));
            localStorage.setItem(prefix + "font_scale", String(fontScale));
        };
        applyScale();

        document.getElementById("btn-font-plus")?.addEventListener("click", () => {
            fontScale = Math.min(1.35, +(fontScale + 0.1).toFixed(2));
            applyScale();
            window.showToast(`Cỡ chữ hiện tại: ${Math.round(fontScale * 100)}%`, "info");
        });
        document.getElementById("btn-font-reset")?.addEventListener("click", () => {
            fontScale = 1;
            applyScale();
            window.showToast("Đã khôi phục cỡ chữ chuẩn 100%", "info");
        });

        // Chuyển đổi linh hoạt giữa nền Giấy Dó cổ (#FFFDF7) và chế độ Ánh Nến / Đêm
        if (localStorage.getItem(prefix + "candle_mode") === "1") {
            document.body.classList.add("candle-mode");
        }
        document.getElementById("btn-dark-mode")?.addEventListener("click", () => {
            document.body.classList.toggle("candle-mode");
            const isCandle = document.body.classList.contains("candle-mode");
            localStorage.setItem(prefix + "candle_mode", isCandle ? "1" : "0");
            window.showToast(
                isCandle ? "Đã chuyển sang chế độ Ánh Nến / Đêm ấm áp dịu mắt" : "Đã chuyển về nền Giấy Dó cổ (#FFFDF7)",
                "info"
            );
        });

        // Thắp Hương & Lưu Bút
        document.getElementById("btn-open-incense")?.addEventListener("click", window.openIncenseModal);
        document.getElementById("btn-sound-bell")?.addEventListener("click", () => {
            window.playTempleBell();
            window.showToast("Tiếng chuông đồng ngân vang kính cáo Tiên Tổ Họ Trần Việt Nam!", "info");
        });

        // Toàn màn hình
        document.getElementById("btn-fullscreen")?.addEventListener("click", () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen?.().catch(() => {});
            } else {
                document.exitFullscreen?.().catch(() => {});
            }
        });

        // Checkbox Ẩn tin người còn sống (Đồng bộ với Phân quyền 3 cấp: Khách / Quản trị Cành / Tổng Quản Trị)
        const chkPrivacy = document.getElementById("chk-privacy-mode");
        const syncPrivacyToolbarUI = () => {
            if (!chkPrivacy) return;
            const isLogged = window.authManager && window.authManager.isLoggedIn();
            if (!isLogged) {
                chkPrivacy.checked = true;
                window.isPrivacyMode = false;
            } else {
                chkPrivacy.checked = Boolean(window.isPrivacyMode);
            }
            const adminBtn = document.querySelector(".util-btn-admin-row2");
            if (adminBtn && window.authManager) {
                const sess = window.authManager.getCurrentSession();
                adminBtn.title = sess
                    ? `Đang đăng nhập: ${sess.role_title} (Bấm để vào Quản Trị / Đổi tài khoản)`
                    : "Đăng nhập Quản Trị Chi / Cành để cập nhật phả hệ & xem ngày sinh trong Cành";
            }
        };
        if (chkPrivacy) {
            syncPrivacyToolbarUI();
            chkPrivacy.addEventListener("change", () => {
                const isLogged = window.authManager && window.authManager.isLoggedIn();
                if (!isLogged && !chkPrivacy.checked) {
                    chkPrivacy.checked = true;
                    window.showToast("Thông tin ngày sinh, SĐT & địa chỉ người còn sống được bảo mật. Vui lòng vào '⚙️ Quản Trị Chi' đăng nhập tài khoản Cành để xem!", "info");
                    return;
                }
                window.isPrivacyMode = chkPrivacy.checked;
                window.switchTab(window.currentTab);
                window.showToast(
                    window.isPrivacyMode
                        ? "Đã bật chế độ trình chiếu: Tạm ẩn toàn bộ ngày sinh & thông tin riêng tư người còn sống."
                        : "Đã hiển thị thông tin người còn sống theo phạm vi quyền đăng nhập hiện tại.",
                    "info"
                );
            });
            window.addEventListener("storage", (ev) => {
                if (window.authManager && ev.key === window.authManager.SESSION_KEY) {
                    window.authManager.initialized = false;
                    window.authManager.init().then(() => {
                        syncPrivacyToolbarUI();
                        window.switchTab(window.currentTab);
                    });
                }
            });
        }

        // Dropdown lọc Chi/Nhánh đồng bộ cho cả Sách Gia Phả, Phả Đồ Cổ Điển & Tinh Tú Ngân Hà
        const branchSel = document.getElementById("global-branch-select");
        if (branchSel) {
            branchSel.addEventListener("change", () => {
                const val = branchSel.value;
                if (window.classicTree) window.classicTree.branchFilter = val;
                if (window.bookView) window.bookView.branchFilter = val;
                if (window.galaxyOrbit) window.galaxyOrbit.branchFilter = val;
                window.switchTab(window.currentTab);
            });
        }

        // Trạng thái Trực tuyến / Ngoại tuyến
        const netBadge = document.getElementById("network-status-badge");
        const updateNet = () => {
            if (!netBadge) return;
            if (navigator.onLine) {
                netBadge.className = "network-badge online";
                netBadge.textContent = "🟢 Trực tuyến";
            } else {
                netBadge.className = "network-badge offline";
                netBadge.textContent = "🟠 Ngoại tuyến";
            }
        };
        updateNet();
        window.addEventListener("online", updateNet);
        window.addEventListener("offline", updateNet);

        // Đóng modal
        document.querySelectorAll(".modal-close-btn").forEach(btn => {
            btn.addEventListener("click", window.closeAllModals);
        });
        document.querySelectorAll(".modal-overlay").forEach(overlay => {
            overlay.addEventListener("click", (e) => {
                if (e.target === overlay) window.closeAllModals();
            });
        });

        // Form Thắp hương Modal
        document.getElementById("form-light-incense")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = document.getElementById("incense-sender-name").value.trim();
            const branch = document.getElementById("incense-sender-branch").value.trim();
            const prayer = document.getElementById("incense-prayer-text").value.trim();
            if (!name || !prayer) return;
            window.playTempleBell();
            await window.IDBStorage.addGuestbookEntry({
                ten_nguoi_gui: name,
                chi_nhanh: branch || "Chi Họ Trần Lãng Nam",
                loi_chuc: prayer,
                thoi_gian: new Date().toISOString()
            });
            e.target.reset();
            await window.renderGuestbookInto(document.getElementById("incense-guestbook-list"));
            if (window.currentTab === "golden" && window.goldenTab) window.goldenTab.render();
            window.showToast("Đã dâng nén tâm hương và lưu vào Sổ Lưu Bút Họ Trần Việt Nam!");
        });

        // Form Đóng góp bổ sung sử liệu
        document.getElementById("form-contribute-history")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const memberId = document.getElementById("contrib-member-id").value;
            const sender = document.getElementById("contrib-sender-name").value.trim();
            const phone = document.getElementById("contrib-sender-phone").value.trim();
            const content = document.getElementById("contrib-content").value.trim();
            if (!sender || !content) return;
            await window.IDBStorage.addContribution({
                member_id: memberId,
                sender_name: sender,
                sender_phone: phone,
                content
            });
            e.target.reset();
            window.closeAllModals();
            window.showToast("Đã lưu thông tin đóng góp sử liệu tới Ban Quản Trị Gia Phả Họ Trần!");
        });
    }

    document.addEventListener("DOMContentLoaded", async () => {
        await window.familyDataManager.init();
        await window.authManager.init();

        window.bookView = new window.BookView("book-container");
        window.classicTree = new window.ClassicTree("tree-container");
        window.familyChart = new window.FamilyChart("family-chart-container", "family-detail-panel");
        window.galaxyOrbit = new window.GalaxyOrbit("galaxy-container");
        window.goldenTab = new window.GoldenSearchTab("golden-container");

        initToolbar();
        initQuickSearch();

        // Mặc định mở Tab 2: Phả Đồ Cổ Điển
        window.switchTab("tree");

        // Đăng ký Service Worker PWA Offline-first
        if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
            navigator.serviceWorker.register("./sw.js").catch(() => {});
        }
    });
})();
