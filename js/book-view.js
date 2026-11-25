/**
 * TAB 1: SÁCH GIA PHẢ — GIA PHẢ HỌ TRẦN VIỆT NAM & CHI HỌ TRẦN LÀNG NAM
 * - Mục lục Phả Ký bên trái (kèm lọc nhanh trong sách)
 * - Nội dung bên phải gồm đầy đủ 6 chương chuẩn:
 *   1. Lời Tựa (đóng triện đỏ vuông sắc nét khắc tên người biên soạn TRẦN VĂN THUẦN)
 *   2. Khởi Nguyên Đại Tộc & Chi Họ Trần Làng Nam (kèm nút chỉ đường GPS Từ Đường)
 *   3. Tộc Ước & Gia Huấn Đông A
 *   4. Văn Khấn Giỗ Tổ Họ Trần Việt Nam & Chi Họ Trần Làng Nam
 *   5. Phả Hệ Chi Tiết Các Đời (Đời 1 -> Đời 24)
 *   6. Sử Liệu Còn Khuyết & Điểm Cần Đối Chiếu
 */

class BookView {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.branchFilter = "Tất cả";
    }

    init() {
        if (!this.container) return;
        this.render();
    }

    setFilter(branch) {
        this.branchFilter = branch || "Tất cả";
        this.render();
    }

    render() {
        if (!this.container || !window.familyDataManager) return;
        const cfg = window.GIA_PHA_CONFIG;
        const members = window.familyDataManager.getFilteredMembersWithAncestors(this.branchFilter);

        const genMap = {};
        members.forEach(m => {
            const g = Number(m.doi_thu) || 1;
            if (!genMap[g]) genMap[g] = [];
            genMap[g].push(m);
        });
        const sortedGens = Object.keys(genMap).map(Number).sort((a, b) => a - b);

        const missingList = members.filter(m =>
            !m.ngay_sinh ||
            (!m.con_song && !m.ngay_mat_am) ||
            (!m.con_song && !m.vo_chong)
        );

        this.container.innerHTML = `
            <div class="book-layout">
                <!-- MỤC LỤC PHẢ KÝ BÊN TRÁI -->
                <aside class="book-toc">
                    <div class="book-toc-title">📜 MỤC LỤC PHẢ KÝ</div>
                    <div style="margin-bottom: 10px;">
                        <input type="text" id="book-quick-filter" class="form-control" placeholder="🔍 Lọc nhanh tên trong sách..." style="font-size: 0.82rem; padding: 7px 10px;">
                    </div>
                    <ul class="toc-list">
                        <li><a class="toc-link active" href="#sec-loitua">✦ 1. Lời Tựa Gia Phả</a></li>
                        <li><a class="toc-link" href="#sec-khoinguyen">🏛️ 2. Khởi Nguyên Đại Tộc & Chi Làng Nam</a></li>
                        <li><a class="toc-link" href="#sec-tocuoc">⚖️ 3. Tộc Ước & Gia Huấn Đông A</a></li>
                        <li><a class="toc-link" href="#sec-vankhan">🪔 4. Văn Khấn Giỗ Tổ Họ Trần</a></li>
                        <li><a class="toc-link" href="#sec-phaky">🌿 5. Phả Hệ Chi Tiết Các Đời (${members.length} vị)</a></li>
                        <li><a class="toc-link" href="#sec-sulieukhuyet">🔍 6. Sử Liệu Còn Khuyết & Đối Chiếu</a></li>
                    </ul>
                    <div style="margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--border-warm); display: flex; flex-direction: column; gap: 8px;">
                        <a href="${cfg.tu_duong_chi_url}" target="_blank" rel="noopener noreferrer" class="btn-gps" style="justify-content: center;">
                            📍 GPS Từ Đường Chi Làng Nam
                        </a>
                        <a href="${cfg.tu_duong_daitoc_url}" target="_blank" rel="noopener noreferrer" class="btn-gps" style="justify-content: center;">
                            📍 GPS Đền Trần Đại Tộc
                        </a>
                        <button type="button" class="btn-royal-sm" onclick="window.print()">🖨️ In Sách Gia Phả (A4)</button>
                    </div>
                </aside>

                <!-- NỘI DUNG PHẢ KÝ BÊN PHẢI -->
                <article class="book-paper">
                    <div class="book-cover-banner">
                        <div class="book-cover-han">${cfg.an_chu_han}</div>
                        <h2>${cfg.ten_dai_toc}</h2>
                        <div style="font-family: var(--font-royal); font-size: 1.05rem; font-style: italic; color: var(--gold-bronze); font-weight: 700; margin-bottom: 8px;">
                            ${cfg.khau_hieu}
                        </div>
                        <div style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 12px;">
                            🏛️ Nơi hành lễ: <strong>${cfg.noi_hanh_le}</strong>
                        </div>
                        <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
                            <a href="${cfg.tu_duong_chi_url}" target="_blank" rel="noopener noreferrer" class="btn-gps">
                                📍 Chỉ đường bản đồ: Từ Đường Chi Họ Trần Làng Nam
                            </a>
                            <a href="${cfg.tu_duong_daitoc_url}" target="_blank" rel="noopener noreferrer" class="btn-gps">
                                📍 Chỉ đường bản đồ: Từ Đường Đại Tộc Họ Trần Việt Nam
                            </a>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('loitua')">
                                🔊 Nghe Đọc Lời Tựa (vi-VN)
                            </button>
                        </div>
                        <div class="book-couplet">
                            <div class="couplet-box">Tức Mặc Khai Cơ Lưu Vạn Đại</div>
                            <div class="couplet-box">Đông A Hiển Tích Chiếu Thiên Thu</div>
                        </div>
                    </div>

                    <!-- 1. LỜI TỰA (CÓ TRIỆN ĐỎ VUÔNG SẮC NÉT KHẮC TÊN NGƯỜI BIÊN SOẠN) -->
                    <section class="book-section" id="sec-loitua">
                        <div class="book-section-head">
                            <h3 class="book-section-title">1. LỜI TỰA GIA PHẢ HỌ TRẦN VIỆT NAM</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('loitua')">🔊 Nghe đọc Lời Tựa</button>
                        </div>
                        <div class="book-prose">
                            <p><em>"Cây có cội mới trổ cành xanh lá — Nước có nguồn mới biển rộng sông sâu."</em></p>
                            <p>Con người sinh ra trên đời nhờ công sinh thành dưỡng dục của cha mẹ, sâu xa hơn là nhờ phúc ấm tích tụ ngàn năm của Tiên Tổ. Giữ gìn và biên tập Gia Phả chính là đạo hiếu thiêng liêng bậc nhất để con cháu muôn đời sau biết rõ gốc tích, phân định thế thứ tôn ty, gắn kết tình cốt nhục đồng tông và phát huy truyền thống vẻ vang của cha ông.</p>
                            <p><strong>Đại Tộc Họ Trần Việt Nam</strong> khởi phát từ đất thiêng <strong>Tức Mặc (Thiên Trường, Nam Định)</strong> và <strong>Tam Đường (Long Hưng, Thái Bình)</strong>, dựng nên vương triều Đông A hiển hách suốt 175 năm (1225–1400), ba lần lãnh đạo quân dân Đại Việt đánh tan đế chế Nguyên Mông hùng mạnh nhất thế giới, đồng thời khai sáng nền văn hóa — tư tưởng Thiền phái Trúc Lâm Yên Tử khoan hòa, nhân bản.</p>
                            <p>Mạch nguồn cao quý ấy tiếp tục chảy mãi qua <strong>An Sinh Vương Trần Liễu (Đời 5)</strong>, <strong>Cụ Tổ Trần Trí (Đời 6)</strong>, tới <strong>Cụ Khởi Tổ Trần Quốc Hiển (Đời 7)</strong> về mở đất bãi bồi ven sông Ninh Cơ, lập nên <strong>Chi Họ Trần Làng Nam</strong> (nguyên xã Trực Cường, Trực Ninh, Nam Định — nay thuộc thôn Đồng Thái, xã Ninh Cường). Trải suốt 24 thế hệ nối tiếp qua <strong>Cụ Ông Quyền Tự (Đời 19)</strong>, <strong>Cụ Chí Hòa Trần Văn Hòa (Đời 20)</strong> cùng ba cành lớn (Cành ông Long, Cành ông Thịnh, Cành ông Vượng), con cháu Chi Họ Trần Làng Nam luôn giữ trọn gia phong <em>"Hiếu kính dâng lên tông tổ — Điều lành tụ lại ở cháu, con"</em>.</p>
                            <p>Ứng dụng công nghệ thời đại mới vào việc phụng sự Tổ tiên, bộ <strong>Website Gia Phả Số Đa Nền Tảng (Offline-first / PWA) — GIA PHẢ HỌ TRẦN VIỆT NAM</strong> được khởi xướng và số hóa cẩn trọng nhằm bảo tồn vĩnh viễn sử phả dòng tộc, giúp bà con các chi phái trong và ngoài nước dễ dàng tra cứu, nghe đọc bia ký và hướng về Từ Đường dù ở bất cứ nơi đâu.</p>
                        </div>

                        <!-- LẠC KHOẢN & TRIỆN ĐỎ VUÔNG SẮC NÉT CUỐI LỜI TỰA -->
                        <div class="preface-signature">
                            <div class="signature-text">
                                <div><em>Mùa Thu năm Bính Ngọ 2026 — Kính cẩn phụng biên &amp; số hóa</em></div>
                                <div><strong>Khởi xướng &amp; Số hóa: ${cfg.tac_gia.ho_ten}</strong></div>
                                <div>Hậu duệ Đời ${cfg.tac_gia.doi_thu} • ${cfg.tac_gia.chi_phai}</div>
                                <div>📞 ĐT/Zalo: <a href="tel:${cfg.tac_gia.dien_thoai_raw}"><strong>${cfg.tac_gia.dien_thoai}</strong></a></div>
                            </div>
                            <div class="ancient-seal-box" title="Ấn triện người biên soạn: Trần Văn Thuần">
                                <svg width="86" height="86" viewBox="0 0 86 86" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triện đỏ Trần Văn Thuần">
                                    <rect x="3" y="3" width="80" height="80" rx="5" ry="5" fill="rgba(185, 28, 28, 0.08)" stroke="#B91C1C" stroke-width="3.2"/>
                                    <rect x="9" y="9" width="68" height="68" rx="3" ry="3" fill="none" stroke="#B91C1C" stroke-width="1.2" stroke-opacity="0.88"/>
                                    <text x="43" y="29" text-anchor="middle" font-family="'KaiTi','STKaiti','Noto Serif TC',serif" font-size="16" font-weight="700" fill="#B91C1C">陳文純</text>
                                    <line x1="16" y1="36" x2="70" y2="36" stroke="#B91C1C" stroke-width="0.9" stroke-opacity="0.65"/>
                                    <text x="43" y="51" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="9.5" font-weight="800" fill="#B91C1C" letter-spacing="0.6">TRẦN VĂN</text>
                                    <text x="43" y="65" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="11" font-weight="800" fill="#B91C1C" letter-spacing="1">THUẦN</text>
                                </svg>
                            </div>
                        </div>
                    </section>

                    <!-- 2. KHỞI NGUYÊN ĐẠI TỘC -->
                    <section class="book-section" id="sec-khoinguyen">
                        <div class="book-section-head">
                            <h3 class="book-section-title">2. KHỞI NGUYÊN ĐẠI TỘC HỌ TRẦN & CHI HỌ TRẦN LÀNG NAM</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('khoinguyen')">🔊 Nghe đọc Khởi Nguyên</button>
                        </div>
                        <div class="book-prose">
                            <p><strong>I. Cội nguồn Tức Mặc — Thiên Trường & Hào Khí Đông A:</strong> Theo <em>Đại Việt Sử Ký Toàn Thư</em> và <em>Trần Triều Thế Phả Hành Trạng</em>, Đức Thủy Tổ <strong>Trần Kinh (Đời 1)</strong> định cư tại hương Tức Mặc (Nam Định), truyền sang <strong>Cụ Trần Hấp (Đời 2)</strong>, <strong>Cụ Trần Lý (Đời 3)</strong> và <strong>Thái Tổ Trần Thừa (Đời 4)</strong>. Hai chữ <strong>"Đông A" (東阿)</strong> chiết tự từ chữ <strong>Trần (陳)</strong> trở thành biểu tượng bất diệt của ý chí quật cường dân tộc, thượng võ kết hợp văn trị, vua tôi đồng lòng, anh em hòa mục.</p>
                            <p><strong>II. Mạch truyền thừa Chi Họ Trần Làng Nam (Đời 5 – Đời 24):</strong> Từ <strong>An Sinh Vương Trần Liễu (Đời 5)</strong> sinh <strong>Cụ Tổ Trần Trí (Đời 6)</strong>; Cụ Trần Trí sinh <strong>Cụ Trần Quốc Hiển (Đời 7 — Khởi Tổ Chi Họ Trần Làng Nam)</strong>. Năm Tân Dậu (1381), để bảo tồn huyết mạch hoàng gia qua biến thiên lịch sử, chi tộc về khai khẩn đất Cồn Cả rồi mở mang thôn <strong>Làng Nam</strong> (tổng Ninh Cường xưa). Bài thơ cổ năm Kỷ Tỵ (1629) còn lưu truyền trong phả cũ:</p>
                            <div style="background: var(--paper-alt); border-left: 4px solid var(--gold-primary); padding: 14px 18px; border-radius: 0 8px 8px 0; margin: 12px 0; font-style: italic;">
                                "Thôn Cường đất lịch quê ta / Xung quanh lau sậy bao thành núi cao / Gió đưa phảng phất dạt dào / Dập dìu như thể khác nào tầng cao / Gần xa thấp thoáng tựa hồ quân reo / Đèn dầu lấp lánh cheo leo / Nhìn sao Bắc đẩu, chiếu sông ngân hà / Bầy cây với bãi phù sa / Trùng trùng điệp điệp tiếng đà âm thanh."
                            </div>
                        </div>
                    </section>

                    <!-- 3. TỘC ƯỚC -->
                    <section class="book-section" id="sec-tocuoc">
                        <div class="book-section-head">
                            <h3 class="book-section-title">3. TỘC ƯỚC & GIA HUẤN ĐÔNG A</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('tocuoc')">🔊 Nghe đọc Tộc Ước</button>
                        </div>
                        <ul class="tocuoc-list">
                            <li><strong>Điều 1 — Phụng Thờ Tiên Tổ & Giữ Trọn Đạo Hiếu:</strong> Hằng năm con cháu hướng về các ngày Kỵ Tổ trọng đại: 18 tháng Giêng ÂL (Kỵ Đức Thủy Tổ Trần Kinh), 20 tháng 8 ÂL (Đại lễ Đức Thánh Trần Hưng Đạo) và 15 tháng 5 ÂL (Kỵ Tổ Chi Họ Trần Làng Nam tại Từ Đường).</li>
                            <li><strong>Điều 2 — Đoàn Kết Nội Tộc & Tương Thân Tương Ái:</strong> Khắc cốt ghi tâm lời dạy của Đức Thánh Trần về sự hòa thuận trong gia tộc; kính trưởng nhường nhịn, giúp đỡ nhau khi hoạn nạn khó khăn, giữ trọn thanh danh dòng họ.</li>
                            <li><strong>Điều 3 — Khuyến Học Khuyến Tài & Tự Cường Lập Nghiệp:</strong> Chăm bồi dưỡng thế hệ trẻ rèn đức luyện tài, hiếu học, thượng tôn pháp luật, cống hiến trí tuệ xây dựng quê hương đất nước giàu mạnh.</li>
                            <li><strong>Điều 4 — Tôn Tạo Từ Đường & Bồi Đắp Gia Phả Số:</strong> Gìn giữ Từ Đường, lăng mộ tổ tiên trang nghiêm; cập nhật đầy đủ thông tin thế hệ mới sinh, hôn phối và ngày giỗ vào hệ thống Gia Phả Số để lưu truyền vạn đại.</li>
                        </ul>
                    </section>

                    <!-- 4. VĂN KHẤN GIỖ TỔ -->
                    <section class="book-section" id="sec-vankhan">
                        <div class="book-section-head">
                            <h3 class="book-section-title">4. VĂN KHẤN GIỖ TỔ HỌ TRẦN VIỆT NAM & CHI HỌ TRẦN LÀNG NAM</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('vankhan')">🔊 Nghe đọc Văn Khấn</button>
                        </div>
                        <div class="vankhan-box">
                            <p><strong>Nam mô A Di Đà Phật!</strong> (3 lần)</p>
                            <p>— Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.<br>
                            — Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần, Ngài Bản cảnh Thành Hoàng chư vị Đại Vương.</p>
                            <p>— Con kính lạy Đức Thủy Tổ Đại Tộc Họ Trần Việt Nam <strong>Trần Tự Kinh</strong>, Thái Tổ Chiêu Đức Hoàng Đế <strong>Trần Thừa</strong>, An Sinh Vương <strong>Trần Liễu</strong>, Quốc Công Tiết Chế Hưng Đạo Đại Vương <strong>Trần Quốc Tuấn</strong>, Đức Phật Hoàng <strong>Trần Nhân Tông</strong> cùng liệt vị Tiên Đế, Vương Hầu, Công Chúa, Danh Tướng Triều Trần.</p>
                            <p>— Con kính lạy Thượng Tổ <strong>Trần Trí</strong>, Khởi Tổ Chi Họ Trần Làng Nam <strong>Trần Quốc Hiển</strong>, Cụ Ông <strong>Quyền Tự</strong>, Cụ Tổ Phân Nhánh <strong>Chí Hòa (Trần Văn Hòa)</strong> cùng chư vị Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội nội ngoại đồng tông.</p>
                            <p>Hôm nay là ngày …… tháng …… năm …… (Âm lịch), tại <strong>${cfg.noi_hanh_le}</strong> (hoặc tại tư gia), toàn thể hậu duệ Họ Trần chúng con thành tâm sửa biện hương hoa trà quả, thắp nén tâm hương kính dâng trước án.</p>
                            <p>Cúi xin anh linh Liệt Tổ Liệt Tông chứng giám lòng thành, thụ hưởng lễ vật, phù hộ độ trì cho quốc thái dân an, gia môn hưng thịnh, con cháu các chi phái mạnh khỏe bình an, học hành đỗ đạt, vạn thế vinh xương!</p>
                            <p><strong>Nam mô A Di Đà Phật!</strong> (3 lần)</p>
                        </div>
                    </section>

                    <!-- 5. PHẢ HỆ CHI TIẾT CÁC ĐỜI -->
                    <section class="book-section" id="sec-phaky">
                        <div class="book-section-head">
                            <h3 class="book-section-title">5. PHẢ HỆ CHI TIẾT CÁC ĐỜI (${members.length} THÀNH VIÊN)</h3>
                        </div>
                        <div id="book-generations-wrap">
                            ${sortedGens.map(gen => {
                                const list = genMap[gen];
                                return `
                                    <div class="gen-block" id="book-gen-${gen}">
                                        <div class="gen-block-header">
                                            <span>✦ THẾ HỆ ĐỜI THỨ ${gen} ${gen === 1 ? "— ĐỨC THỦY TỔ KHAI CƠ" : ""}</span>
                                            <span>${list.length} vị</span>
                                        </div>
                                        <div class="gen-member-list">
                                            ${list.map(m => {
                                                const parent = m.parent_id ? window.familyDataManager.getMemberById(m.parent_id) : null;
                                                const children = window.familyDataManager.getChildren(m.id);
                                                return `
                                                    <div class="book-member-card ${m.truc_chinh ? "is-mainline" : ""}" data-search="${window.familyDataManager.normalizeVietnamese(m.ho_ten + " " + (m.ten_hieu || "") + " " + m.chi_nhanh)}" onclick="window.showMemberDetailModal('${m.id}')">
                                                        <div class="book-member-card-head">
                                                            <span class="badge-pill ${m.truc_chinh ? "badge-mainline" : ""}">
                                                                ${m.truc_chinh ? "★ Trục Chính Thống" : (m.gioi_tinh === "Nữ" ? "♀ Nữ" : "♂ Nam")}
                                                            </span>
                                                            <span style="font-size: 0.75rem; color: var(--text-muted);">Đời ${m.doi_thu}</span>
                                                        </div>
                                                        <div style="font-family: var(--font-royal); font-size: 1.05rem; font-weight: 700; color: var(--lacquer-primary);">
                                                            ${m.ho_ten}
                                                        </div>
                                                        <div style="font-size: 0.79rem; color: var(--gold-bronze); font-style: italic; margin-bottom: 5px;">
                                                            ${m.ten_hieu || m.danh_hieu || m.chi_nhanh}
                                                        </div>
                                                        ${parent ? `<div style="font-size: 0.8rem;"><strong>Thân sinh:</strong> ${parent.ho_ten}</div>` : ""}
                                                        ${m.vo_chong ? `<div style="font-size: 0.8rem;"><strong>Phối ngẫu:</strong> ${m.vo_chong}</div>` : ""}
                                                        ${!m.con_song && m.ngay_mat_am ? `<div style="font-size: 0.8rem; color: var(--cinnabar-bright);"><strong>Kỵ nhật:</strong> ${m.ngay_mat_am} ÂL</div>` : ""}
                                                        ${children.length > 0 ? `<div style="font-size: 0.8rem;"><strong>Hậu duệ (${children.length}):</strong> ${children.map(c => c.ho_ten).join(", ")}</div>` : ""}
                                                        <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
                                                            <button type="button" class="btn-royal-sm" onclick="event.stopPropagation(); window.showMemberDetailModal('${m.id}')">📜 Bia ký</button>
                                                            <button type="button" class="btn-royal-sm-outline" onclick="event.stopPropagation(); window.ttsSpeakMember('${m.id}')">🔊 Nghe</button>
                                                        </div>
                                                    </div>
                                                `;
                                            }).join("")}
                                        </div>
                                    </div>
                                `;
                            }).join("")}
                        </div>
                    </section>

                    <!-- 6. SỬ LIỆU CÒN KHUYẾT & ĐIỂM CẦN ĐỐI CHIẾU -->
                    <section class="book-section" id="sec-sulieukhuyet">
                        <div class="book-section-head">
                            <h3 class="book-section-title">6. SỬ LIỆU CÒN KHUYẾT & ĐIỂM CẦN ĐỐI CHIẾU</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.openContributeModal('')">✍️ Đóng Góp Bổ Sung Sử Liệu</button>
                        </div>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 12px;">
                            Trải qua biến thiên lịch sử nhiều thế kỷ (đặc biệt giai đoạn Đời 8 – Đời 18 thời ẩn danh đổi chữ và một số nhánh đương đại), các vị dưới đây đang cần các bậc cao niên và con cháu đối chiếu bổ sung thêm ngày tháng sinh, ngày kỵ nhật Âm lịch hoặc tên hiệu phối ngẫu:
                        </p>
                        <div class="admin-table-wrap">
                            <table class="missing-data-table">
                                <thead>
                                    <tr>
                                        <th>Đời</th>
                                        <th>Họ và Tên</th>
                                        <th>Chi / Nhánh</th>
                                        <th>Thông tin cần đối chiếu</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${missingList.map(m => {
                                        const lacks = [];
                                        if (!m.ngay_sinh) lacks.push("Năm sinh");
                                        if (!m.con_song && !m.ngay_mat_am) lacks.push("Ngày Kỵ ÂL");
                                        if (!m.vo_chong) lacks.push("Phối ngẫu");
                                        return `
                                            <tr>
                                                <td><strong>Đời ${m.doi_thu}</strong></td>
                                                <td><strong>${m.ho_ten}</strong></td>
                                                <td>${m.chi_nhanh}</td>
                                                <td>${lacks.join(", ") || "Đối chiếu văn bia"}</td>
                                                <td>
                                                    <button type="button" class="btn-royal-sm-outline" onclick="window.openContributeModal('${m.id}')">✍️ Bổ sung</button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join("")}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </article>
            </div>
        `;

        // Mục lục active
        this.container.querySelectorAll(".toc-link").forEach(link => {
            link.addEventListener("click", () => {
                this.container.querySelectorAll(".toc-link").forEach(l => l.classList.remove("active"));
                link.classList.add("active");
            });
        });

        // Lọc nhanh thẻ thành viên ngay trong Sách Gia Phả
        const filterInput = document.getElementById("book-quick-filter");
        if (filterInput) {
            filterInput.addEventListener("input", () => {
                const q = window.familyDataManager.normalizeVietnamese(filterInput.value);
                this.container.querySelectorAll(".book-member-card").forEach(card => {
                    const hay = card.getAttribute("data-search") || "";
                    card.style.display = (!q || hay.includes(q)) ? "" : "none";
                });
            });
        }
    }
}

window.BookView = BookView;
