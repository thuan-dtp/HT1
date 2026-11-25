/**
 * TAB 3: CÂY GIA ĐÌNH VỢ - CHỒNG — GIA PHẢ HỌ TRẦN VIỆT NAM
 * - Lấy 1 người làm tâm điểm ở chính giữa màn hình
 * - Phía trên: Cha / Mẹ trực hệ
 * - Hai bên trái & phải: Tách riêng từng thẻ Phối ngẫu (xử lý trực quan các cụ có 2 hoặc nhiều vợ/chồng)
 * - Phía dưới: Các Con theo đúng thứ bậc
 */

class FamilyChart {
    constructor(containerId, detailPanelId) {
        this.container = document.getElementById(containerId);
        this.detailPanel = document.getElementById(detailPanelId);
        this.currentFocusId = null;
    }

    init(focusId = null) {
        if (!window.familyDataManager) return;
        if (!focusId) {
            const preferred =
                window.familyDataManager.getMemberById("LN_23_Thuan") ||
                window.familyDataManager.getMemberById("LN_20_ChiHoa") ||
                window.familyDataManager.getAllMembers()[0];
            this.currentFocusId = preferred ? preferred.id : null;
        } else {
            this.currentFocusId = focusId;
        }
        this.render();
    }

    setFocus(id) {
        this.currentFocusId = id;
        this.render();
    }

    parseSpouses(voChongText) {
        if (!voChongText) return [];
        return String(voChongText)
            .split(/[;|•]/)
            .map(s => s.trim())
            .filter(Boolean);
    }

    renderSpouseCard(spName, idx, total, focusGender) {
        const label = total > 1 ? `Phối Ngẫu ${idx + 1}` : "Phối Ngẫu";
        return `
            <div class="fam-card card-spouse">
                <div class="card-tag">${label}</div>
                <div class="card-avatar">${focusGender === "Nam" ? "👩" : "👨"}</div>
                <div class="card-name">${spName}</div>
                <div class="card-role">${focusGender === "Nam" ? "Hiền nội / Phu nhân" : "Phu quân / Phò mã"}</div>
            </div>
        `;
    }

    render() {
        if (!this.container || !this.currentFocusId || !window.familyDataManager) return;
        const dm = window.familyDataManager;
        const focusPerson = dm.getMemberById(this.currentFocusId);
        if (!focusPerson) return;

        const parent = focusPerson.parent_id ? dm.getMemberById(focusPerson.parent_id) : null;
        const siblings = parent
            ? dm.getChildren(parent.id).filter(m => m.id !== focusPerson.id)
            : [];
        const children = dm.getChildren(focusPerson.id);
        const spouses = this.parseSpouses(focusPerson.vo_chong);

        // Phân bổ thẻ Phối ngẫu sang hai bên Trái - Phải của thẻ Tâm Điểm ở giữa
        const leftSpouses = [];
        const rightSpouses = [];
        spouses.forEach((sp, i) => {
            if (spouses.length === 1) {
                rightSpouses.push({ name: sp, idx: i });
            } else if (i % 2 === 0) {
                leftSpouses.push({ name: sp, idx: i });
            } else {
                rightSpouses.push({ name: sp, idx: i });
            }
        });

        // Bộ chọn nhanh tâm điểm
        const allMembers = dm.getAllMembers();

        this.container.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px; padding-bottom:10px; border-bottom:1px dashed var(--border-warm);">
                <span style="font-weight:700; font-size:0.86rem; color:var(--lacquer-primary);">🎯 Chọn vị tâm điểm gia đình:</span>
                <select id="family-focus-select" class="form-control" style="max-width:340px; padding:6px 10px; font-size:0.85rem;">
                    ${allMembers.map(m => `<option value="${m.id}" ${m.id === focusPerson.id ? "selected" : ""}>Đời ${m.doi_thu} — ${m.ho_ten} (${m.chi_nhanh})</option>`).join("")}
                </select>
            </div>

            <div class="family-graph-wrap">
                <!-- PHÍA TRÊN: CHA / MẸ -->
                <div class="fam-row">
                    <div class="fam-section-label">
                        BẬC THÂN SINH (CHA / MẸ — ĐỜI ${focusPerson.doi_thu > 1 ? focusPerson.doi_thu - 1 : "TIỀN KHỞI"})
                    </div>
                    <div class="fam-cards-group">
                        ${parent
                            ? this.renderCard(parent, "parent")
                            : `<div class="fam-card-placeholder">👑 Đức Thủy Tổ Khai Sáng Đại Tộc Họ Trần Việt Nam</div>`}
                    </div>
                </div>

                <div class="fam-connector-v"></div>

                <!-- CHÍNH GIỮA: TÂM ĐIỂM & HAI BÊN TÁCH RIÊNG TỪNG THẺ PHỐI NGẪU -->
                <div class="fam-row">
                    <div class="fam-section-label">TÂM ĐIỂM GIA ĐÌNH & PHỐI NGẪU (ĐỜI ${focusPerson.doi_thu})</div>
                    <div class="fam-couple-flank">
                        ${leftSpouses.map(item => `
                            ${this.renderSpouseCard(item.name, item.idx, spouses.length, focusPerson.gioi_tinh)}
                            <div class="couple-knot"><span class="knot-icon">💍</span><span>Kết duyên</span></div>
                        `).join("")}

                        ${this.renderCard(focusPerson, "focus", true)}

                        ${rightSpouses.length > 0
                            ? rightSpouses.map(item => `
                                <div class="couple-knot"><span class="knot-icon">💍</span><span>Kết duyên</span></div>
                                ${this.renderSpouseCard(item.name, item.idx, spouses.length, focusPerson.gioi_tinh)}
                            `).join("")
                            : (leftSpouses.length === 0 ? `<div class="fam-card-placeholder" style="max-width:190px;">Chưa cập nhật thông tin phối ngẫu</div>` : "")
                        }
                    </div>

                    ${siblings.length > 0 ? `
                        <div class="fam-siblings-block">
                            <div class="fam-section-label" style="margin-bottom: 10px;">ANH CHỊ EM ĐỒNG BÀO (${siblings.length} vị)</div>
                            <div class="fam-siblings-list">
                                ${siblings.map(s => this.renderCard(s, "sibling")).join("")}
                            </div>
                        </div>
                    ` : ""}
                </div>

                <div class="fam-connector-v"></div>

                <!-- PHÍA DƯỚI: CÁC CON -->
                <div class="fam-row">
                    <div class="fam-section-label">CÁC CON NỐI DÕI (ĐỜI ${Number(focusPerson.doi_thu) + 1}) — ${children.length} người con</div>
                    <div class="fam-children-list">
                        ${children.length > 0
                            ? children.map(c => this.renderCard(c, "child")).join("")
                            : `<div class="fam-card-placeholder">Chưa ghi nhận thêm hậu duệ đời kế tiếp của vị này.</div>`}
                    </div>
                </div>
            </div>
        `;

        this.renderDetailPanel(focusPerson);

        this.container.querySelectorAll(".fam-clickable").forEach(el => {
            el.addEventListener("click", () => {
                const id = el.getAttribute("data-id");
                if (id) this.setFocus(id);
            });
        });

        const sel = document.getElementById("family-focus-select");
        if (sel) {
            sel.addEventListener("change", () => this.setFocus(sel.value));
        }
    }

    renderCard(member, roleClass, isFocus = false) {
        const privacy = window.isPrivacyMode && member.con_song;
        const dates = privacy
            ? "● Tại thế"
            : (member.con_song
                ? (member.ngay_sinh ? `● Sinh ${member.ngay_sinh} • Tại thế` : "● Tại thế")
                : (member.ngay_mat_am ? `✦ Đã mất • Kỵ ${member.ngay_mat_am}` : "✦ Đã khuất / Tiền nhân"));

        return `
            <div class="fam-card fam-clickable ${roleClass} ${isFocus ? "is-focus-card" : ""}" data-id="${member.id}">
                ${isFocus ? '<div class="focus-crown">★ TÂM ĐIỂM</div>' : ""}
                <div class="card-tag">Đời ${member.doi_thu} • ${member.gioi_tinh}</div>
                <div class="card-avatar">${member.gioi_tinh === "Nữ" ? "👩" : "👨"}</div>
                <div class="card-name">${member.ho_ten}</div>
                <div class="card-dates">${dates}</div>
                <div class="card-role">${member.ten_hieu || member.chi_nhanh}</div>
                ${!isFocus ? '<div class="card-hint">Bấm đặt làm tâm điểm ➔</div>' : ""}
            </div>
        `;
    }

    renderDetailPanel(member) {
        if (!this.detailPanel) return;
        this.detailPanel.innerHTML = window.buildBiographySteleHTML(member, { inlineMode: true });
    }
}

window.FamilyChart = FamilyChart;
