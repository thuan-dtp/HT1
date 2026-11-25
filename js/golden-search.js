/**
 * TAB 5: SỔ VÀNG & LỊCH GIỖ — GIA PHẢ HỌ TRẦN VIỆT NAM
 * - Bảng tra cứu ngày Kỵ Nhật Âm lịch toàn họ (tự động quy đổi Dương lịch & đếm ngược)
 * - Công cụ tính vai vế xưng hô tự động theo số đời & Tổ Phụ chung gần nhất (LCA)
 * - Không gian Thắp Hương & Lưu Bút trực tuyến ngay trong Tab 5
 * - Sổ Vàng Vinh Danh Công Đức Đông A
 */

class GoldenSearchTab {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.currentSubTab = "anniversary";
    }

    init() {
        if (!this.container) return;
        this.render();
    }

    setSubTab(subTab) {
        this.currentSubTab = subTab;
        this.render();
    }

    async render() {
        if (!this.container || !window.familyDataManager) return;

        this.container.innerHTML = `
            <div class="golden-tab-wrapper">
                <div class="golden-subnav">
                    <button type="button" class="subnav-btn ${this.currentSubTab === "anniversary" ? "active" : ""}" onclick="window.goldenTab.setSubTab('anniversary')">
                        📅 Bảng Lịch Kỵ Nhật (Giỗ Âm Lịch)
                    </button>
                    <button type="button" class="subnav-btn ${this.currentSubTab === "kinship" ? "active" : ""}" onclick="window.goldenTab.setSubTab('kinship')">
                        🤝 Tính Vai Vế Xưng Hô Tự Động
                    </button>
                    <button type="button" class="subnav-btn ${this.currentSubTab === "incense" ? "active" : ""}" onclick="window.goldenTab.setSubTab('incense')">
                        🪔 Thắp Hương & Lưu Bút Trực Tuyến
                    </button>
                    <button type="button" class="subnav-btn ${this.currentSubTab === "honor" ? "active" : ""}" onclick="window.goldenTab.setSubTab('honor')">
                        🏆 Sổ Vàng Công Đức Đông A
                    </button>
                </div>

                <div class="golden-subcontent" id="golden-subcontent-body">
                    ${this.renderSubContent()}
                </div>
            </div>
        `;

        await this.attachEvents();
    }

    renderSubContent() {
        switch (this.currentSubTab) {
            case "kinship": return this.renderKinship();
            case "incense": return this.renderIncenseInline();
            case "honor": return this.renderHonor();
            case "anniversary":
            default:
                return this.renderAnniversary();
        }
    }

    renderAnniversary() {
        const list = window.familyDataManager.getAnniversaries();
        const year = new Date().getFullYear();

        // Bổ sung các ngày Kỵ Nhật phối ngẫu truyền thống của Chi Họ Trần Làng Nam (như Cụ Bà Quyền Tự 22/01 ÂL, Bà Cả Trần Quý Lương 12/04 ÂL, Bà Hai Trần Thị Yêm 16/02 ÂL, Cụ Bà Phạm Thị Nguyệt Em 18/03 ÂL)
        const extraSpouseAnniversaries = [
            { title: "Cụ Bà Quyền Tự (Phu nhân Cụ Ông Quyền Tự)", doi_thu: 19, chi_nhanh: "Chi Họ Trần Làng Nam", lunarDay: 22, lunarMonth: 1, lunarDateStr: "22/01 ÂL", mo_phan: "Nghĩa trang xứ Đồng Làng Nam, Ninh Cường", memberId: "LN_19_QuyenTu" },
            { title: "Cụ Bà Hai Trần Thị Yêm (Phối ngẫu Cụ Chí Hòa)", doi_thu: 20, chi_nhanh: "Chi Cụ Chí Hòa", lunarDay: 16, lunarMonth: 2, lunarDateStr: "16/02 ÂL", mo_phan: "Khu lăng mộ Làng Nam, Trực Cường", memberId: "LN_20_ChiHoa" },
            { title: "Cụ Bà Phạm Thị Nguyệt Em (Phối ngẫu Cụ Trần Đức Vượng)", doi_thu: 21, chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng", lunarDay: 18, lunarMonth: 3, lunarDateStr: "18/03 ÂL", mo_phan: "Nghĩa trang quê nhà Làng Nam", memberId: "LN_21_Vuong" },
            { title: "Cụ Bà Cả Trần Quý Lương (Nguyên phối Cụ Chí Hòa)", doi_thu: 20, chi_nhanh: "Chi Cụ Chí Hòa", lunarDay: 12, lunarMonth: 4, lunarDateStr: "12/04 ÂL", mo_phan: "Khu lăng mộ Làng Nam, Trực Cường", memberId: "LN_20_ChiHoa" }
        ];

        const combined = [
            ...list.map(item => ({
                title: item.member.ho_ten,
                doi_thu: item.member.doi_thu,
                chi_nhanh: item.member.chi_nhanh,
                lunarDay: item.lunarDay,
                lunarMonth: item.lunarMonth,
                lunarDateStr: item.lunarDateStr,
                mo_phan: item.member.mo_phan,
                memberId: item.member.id
            })),
            ...extraSpouseAnniversaries
        ];

        const enriched = combined.map(item => ({
            ...item,
            ...(window.LunarHelper ? window.LunarHelper.getNextAnniversary(item.lunarDay, item.lunarMonth) : { solarDateStr: "—", diffDays: 999 })
        })).sort((a, b) => a.diffDays - b.diffDays);

        return `
            <div class="text-center" style="margin-bottom: 18px;">
                <h2 class="section-gold-title">📅 BẢNG TRA CỨU NGÀY KỴ NHẬT (GIỖ ÂM LỊCH) TOÀN HỌ NĂM ${year}</h2>
                <p class="section-desc">Tự động chuyển đổi Âm – Dương lịch theo thuật toán Hồ Ngọc Đức và sắp xếp theo ngày giỗ sắp tới gần nhất.</p>
            </div>

            <div class="anniversary-grid">
                ${enriched.map(item => `
                    <div class="ann-card">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                <span class="badge-pill badge-mainline">🗓️ ${item.lunarDateStr}</span>
                                <span style="font-size:0.8rem; font-weight:700; color:var(--cinnabar-bright);">
                                    ${item.diffDays === 0 ? "🔴 HÔM NAY" : `Còn ${item.diffDays} ngày`}
                                </span>
                            </div>
                            <h4 class="ann-name">${item.title}</h4>
                            <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:6px;">Đời thứ ${item.doi_thu} • ${item.chi_nhanh}</div>
                            <div style="font-size:0.86rem;"><strong>Dương lịch sắp tới:</strong> ${item.solarDateStr}</div>
                            <div style="font-size:0.83rem; margin-top:4px;"><strong>Nơi hành lễ / An táng:</strong> ${item.mo_phan || "Từ Đường Họ Trần"}</div>
                        </div>
                        <div style="margin-top: 12px; display:flex; gap:6px; flex-wrap:wrap;">
                            <button type="button" class="btn-royal-sm" onclick="window.showMemberDetailModal('${item.memberId}')">📜 Xem Bia Ký</button>
                            <button type="button" class="btn-royal-sm-outline" onclick="window.openIncenseModal()">🪔 Thắp Hương</button>
                        </div>
                    </div>
                `).join("")}
            </div>
        `;
    }

    renderKinship() {
        const members = window.familyDataManager.getAllMembers();
        const defaultA = "LN_23_Thuan";
        const defaultB = "TQT_06";

        return `
            <div class="text-center" style="margin-bottom: 16px;">
                <h2 class="section-gold-title">🤝 CÔNG CỤ TÍNH VAI VẾ XƯNG HÔ TỰ ĐỘNG THEO SỐ ĐỜI</h2>
                <p class="section-desc">Chọn 2 thành viên bất kỳ trong 24 đời Gia Phả Họ Trần Việt Nam để xác định khoảng cách thế hệ, Tổ Phụ chung gần nhất và cách xưng hô chuẩn lễ nghi.</p>
            </div>
            <div class="kinship-box">
                <div class="kinship-selectors-row">
                    <div>
                        <label class="font-bold" style="font-size:0.85rem; display:block; margin-bottom:4px;">Người thứ nhất (A):</label>
                        <select id="kinship-person-a" class="kinship-select">
                            ${members.map(m => `<option value="${m.id}" ${m.id === defaultA ? "selected" : ""}>Đời ${m.doi_thu} — ${m.ho_ten} (${m.chi_nhanh})</option>`).join("")}
                        </select>
                    </div>
                    <div class="kinship-vs-icon">⚖️</div>
                    <div>
                        <label class="font-bold" style="font-size:0.85rem; display:block; margin-bottom:4px;">Người thứ hai (B):</label>
                        <select id="kinship-person-b" class="kinship-select">
                            ${members.map(m => `<option value="${m.id}" ${m.id === defaultB ? "selected" : ""}>Đời ${m.doi_thu} — ${m.ho_ten} (${m.chi_nhanh})</option>`).join("")}
                        </select>
                    </div>
                </div>
                <div class="text-center mt-3">
                    <button type="button" class="btn-royal" id="btn-calc-kinship">⚡ Tính Vai Vế & Cách Xưng Hô</button>
                </div>
                <div id="kinship-result-box" style="display:none;"></div>
            </div>
        `;
    }

    renderIncenseInline() {
        return `
            <div class="incense-altar-scene">
                <div class="altar-table-top">ĐÔNG A VẠN ĐẠI ANH LINH • LƯU ĐỨC TRƯỜNG TỒN</div>
                <div style="font-size:0.88rem; color:#FBEBD1; margin-top:4px;">
                    Không gian tâm linh Từ Đường Đại Tộc Họ Trần Việt Nam & Chi Họ Trần Làng Nam — Con cháu muôn phương thành kính dâng hương
                </div>
                <div class="altar-items-row">
                    <div class="candle-left">🕯️</div>
                    <div>
                        <div class="incense-sticks">
                            <div class="stick"></div>
                            <div class="stick" style="height:44px;"></div>
                            <div class="stick"></div>
                        </div>
                        <div class="burner-pot">🏺</div>
                    </div>
                    <div class="candle-right">🕯️</div>
                </div>
                <button type="button" class="btn-royal-sm" onclick="window.playTempleBell(); window.showToast('Tiếng chuông đồng ngân vang kính cáo Tiên Tổ Họ Trần Việt Nam!', 'info');">
                    🔔 Thỉnh Chuông Đồng Gia Trì
                </button>
            </div>

            <div class="incense-form-grid">
                <div class="incense-form-block">
                    <h4 style="color:var(--lacquer-primary); margin-bottom:10px;">✍️ DÂNG NÉN TÂM HƯƠNG & GHI SỔ LƯU BÚT</h4>
                    <form id="form-inline-incense">
                        <div class="form-group">
                            <label>Họ và tên con cháu (*):</label>
                            <input type="text" id="inline-incense-name" class="form-control" placeholder="VD: Trần Văn Thuần..." required>
                        </div>
                        <div class="form-group">
                            <label>Thuộc Chi / Nhánh / Nơi cư ngụ:</label>
                            <input type="text" id="inline-incense-branch" class="form-control" placeholder="VD: Đời 23 — Chi Họ Trần Làng Nam">
                        </div>
                        <div class="form-group">
                            <label>Lời nguyện cầu & tri ân Tiên Tổ (*):</label>
                            <textarea id="inline-incense-prayer" class="form-control" rows="3" placeholder="Thành kính tri ân công đức Tiên Tổ Họ Trần Việt Nam..." required></textarea>
                        </div>
                        <button type="submit" class="btn-royal w-100">🪔 Thành Kính Thắp Hương & Lưu Bút</button>
                    </form>
                </div>
                <div class="incense-form-block">
                    <h4 style="color:var(--lacquer-primary); margin-bottom:10px;">📜 SỔ LƯU BÚT CON CHÁU HỌ TRẦN</h4>
                    <div id="inline-guestbook-list" class="guestbook-list-container"></div>
                </div>
            </div>
        `;
    }

    renderHonor() {
        const honors = window.familyDataManager.getHonorList();
        return `
            <div class="text-center" style="margin-bottom: 18px;">
                <h2 class="section-gold-title">🏆 SỔ VÀNG VINH DANH ĐẠI TỘC HỌ TRẦN & CHI LÀNG NAM</h2>
                <p class="section-desc">Lưu danh muôn thuở công đức các bậc Thủy Tổ, Tiên Đế, Danh Tướng Đông A và các vị tiêu biểu phụng sự dòng tộc.</p>
            </div>
            <div class="honor-grid">
                ${honors.map(m => `
                    <div class="honor-card">
                        <div>
                            <div class="text-center">
                                <span class="honor-card-ribbon">★ SỔ VÀNG ĐÔNG A • ĐỜI ${m.doi_thu}</span>
                            </div>
                            <h3 class="honor-name text-center">${m.ho_ten}</h3>
                            <div class="text-center" style="font-size:0.8rem; color:var(--gold-bronze); font-weight:700; margin-bottom:6px;">
                                ${m.danh_hieu || m.chi_nhanh}
                            </div>
                            <p style="font-size:0.86rem; text-align:justify;">${m.cong_duc || m.tieu_su}</p>
                        </div>
                        <div style="margin-top:12px; display:flex; gap:6px; justify-content:center; flex-wrap:wrap;">
                            <button type="button" class="btn-royal-sm" onclick="window.showMemberDetailModal('${m.id}')">📜 Bia Ký</button>
                            <button type="button" class="btn-royal-sm-outline" onclick="window.ttsSpeakMember('${m.id}')">🔊 Nghe</button>
                            <button type="button" class="btn-royal-sm-outline" onclick="window.switchTab('family', '${m.id}')">👨‍👩‍👧‍👦 Gia Đình</button>
                        </div>
                    </div>
                `).join("")}
            </div>
        `;
    }

    async attachEvents() {
        const calcBtn = document.getElementById("btn-calc-kinship");
        if (calcBtn) {
            const runCalc = () => {
                const idA = document.getElementById("kinship-person-a").value;
                const idB = document.getElementById("kinship-person-b").value;
                const res = window.familyDataManager.calculateKinship(idA, idB);
                const box = document.getElementById("kinship-result-box");
                if (!box) return;
                box.style.display = "block";
                if (res.error) {
                    box.innerHTML = `<div class="kinship-card-gold">${res.error}</div>`;
                    return;
                }
                box.innerHTML = `
                    <div class="kinship-card-gold">
                        <div class="text-center" style="margin-bottom:10px;">
                            <div style="font-size:0.82rem; color:var(--text-muted);">Tổ Phụ Chung Gần Nhất (LCA) • Khoảng cách: <strong>${res.genDiff} đời</strong></div>
                            <div style="font-family:var(--font-royal); font-size:1.1rem; font-weight:700; color:var(--lacquer-primary); margin-top:2px;">
                                🏛️ ${res.lca ? `${res.lca.ho_ten} (Đời thứ ${res.lca.doi_thu})` : "Đồng Tông Đại Tộc Họ Trần"}
                            </div>
                        </div>
                        <div class="kinship-dialogue-grid">
                            <div class="kinship-dialogue-col">
                                <div style="font-size:0.85rem;"><strong>${res.personA.ho_ten}</strong> (Đời ${res.personA.doi_thu}) gọi <strong>${res.personB.ho_ten}</strong> là:</div>
                                <div class="dia-badge-big">${res.addressAtoB}</div>
                            </div>
                            <div class="kinship-dialogue-col">
                                <div style="font-size:0.85rem;"><strong>${res.personB.ho_ten}</strong> (Đời ${res.personB.doi_thu}) gọi <strong>${res.personA.ho_ten}</strong> là:</div>
                                <div class="dia-badge-big">${res.addressBtoA}</div>
                            </div>
                        </div>
                        <div style="font-size:0.88rem; margin-top:8px; text-align:center;">
                            <strong>Luận giải tôn ty:</strong> ${res.relationship}
                        </div>
                    </div>
                `;
            };
            calcBtn.addEventListener("click", runCalc);
            runCalc();
        }

        const inlineForm = document.getElementById("form-inline-incense");
        const inlineList = document.getElementById("inline-guestbook-list");
        if (inlineList && window.renderGuestbookInto) {
            await window.renderGuestbookInto(inlineList);
        }
        if (inlineForm) {
            inlineForm.addEventListener("submit", async (e) => {
                e.preventDefault();
                const name = document.getElementById("inline-incense-name").value.trim();
                const branch = document.getElementById("inline-incense-branch").value.trim();
                const prayer = document.getElementById("inline-incense-prayer").value.trim();
                if (!name || !prayer) return;
                if (window.playTempleBell) window.playTempleBell();
                await window.IDBStorage.addGuestbookEntry({
                    ten_nguoi_gui: name,
                    chi_nhanh: branch || "Con cháu Họ Trần Việt Nam",
                    loi_chuc: prayer,
                    thoi_gian: new Date().toISOString()
                });
                inlineForm.reset();
                if (inlineList && window.renderGuestbookInto) await window.renderGuestbookInto(inlineList);
                if (window.showToast) window.showToast("Đã thành kính dâng hương & ghi vào Sổ Lưu Bút Họ Trần Việt Nam!");
            });
        }
    }
}

window.GoldenSearchTab = GoldenSearchTab;
