/**
 * TAB 1: SÁCH GIA PHẢ — GIA PHẢ HỌ TRẦN VIỆT NAM & CHI HỌ TRẦN LÃNG NAM
 * - Mục lục Phả Ký bên trái (kèm lọc nhanh trong sách)
 * - Nội dung bên phải gồm đầy đủ 6 chương chuẩn:
 *   1. Lời Tựa (đóng triện đỏ vuông sắc nét khắc tên người biên soạn TRẦN VĂN THUẦN)
 *   2. Khởi Nguyên Đại Tộc & Chi Họ Trần Lãng Nam (kèm nút chỉ đường GPS Từ Đường)
 *   3. Tộc Ước & Gia Huấn Đông A
 *   4. Văn Khấn Giỗ Tổ Họ Trần Việt Nam & Chi Họ Trần Lãng Nam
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

        const dm = window.familyDataManager;
        const missingList = members.filter(m => {
            if (m.con_song && dm.shouldHideLivingDetails(m)) return false;
            return !m.ngay_sinh ||
                (!m.con_song && !m.ngay_mat_am) ||
                (!m.con_song && !m.vo_chong);
        });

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
                        <li><a class="toc-link" href="#sec-khoinguyen">🏛️ 2. Khởi Nguyên Đại Tộc &amp; Chi Lãng Nam</a></li>
                        <li><a class="toc-link" href="#sec-sukytrieutran">👑 III. Sử Ký Vương Triều Trần (Phật &amp; Thánh)</a></li>
                        <li><a class="toc-link" href="#sec-tocuoc">⚖️ 3. Tộc Ước &amp; Gia Huấn Đông A</a></li>
                        <li><a class="toc-link" href="#sec-vankhan">🪔 4. Văn Khấn Giỗ Tổ Họ Trần</a></li>
                        <li><a class="toc-link" href="#sec-phaky">🌿 5. Phả Hệ Chi Tiết Các Đời (${members.length} vị)</a></li>
                        <li><a class="toc-link" href="#sec-sulieukhuyet">🔍 6. Sử Liệu Còn Khuyết &amp; Đối Chiếu</a></li>
                    </ul>
                    <div style="margin-top: 14px; padding-top: 12px; border-top: 1px dashed var(--border-warm); display: flex; flex-direction: column; gap: 8px;">
                        <a href="${cfg.tu_duong_chi_url}" target="_blank" rel="noopener noreferrer" class="btn-gps" style="justify-content: center;">
                            📍 GPS Từ Đường Chi Lãng Nam
                        </a>
                        <a href="${cfg.tu_duong_daitoc_url}" target="_blank" rel="noopener noreferrer" class="btn-gps" style="justify-content: center;">
                            📍 GPS Đền Trần Đại Tộc
                        </a>
                        <button type="button" class="btn-royal-sm" onclick="window.print()">🖨️ In Sách Gia Phả (A4)</button>
                    </div>
                </aside>

                <!-- NỘI DUNG PHẢ KÝ BÊN PHẢI -->
                <article class="book-paper" style="min-width: 0;">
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
                                📍 Chỉ đường bản đồ: Từ Đường Chi Họ Trần Lãng Nam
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
                            <p>Mạch nguồn cao quý ấy tiếp tục chảy mãi qua <strong>An Sinh Vương Trần Liễu (Đời 5)</strong>, <strong>Cụ Tổ Trần Trí (Đời 6)</strong>, tới <strong>Cụ Khởi Tổ Trần Quốc Hiển (Đời 7)</strong> về mở đất bãi bồi ven sông Ninh Cơ, lập nên <strong>Chi Họ Trần Lãng Nam</strong> (nguyên xã Trực Cường, Trực Ninh, Nam Định — nay thuộc thôn Đồng Thái, xã Ninh Cường). Trải suốt 24 thế hệ nối tiếp qua <strong>Cụ Ông Quyền Tự (Đời 19)</strong>, <strong>Cụ Chí Hòa Trần Văn Hòa (Đời 20)</strong> cùng ba cành lớn (Cành ông Long, Cành ông Thịnh, Cành ông Vượng), con cháu Chi Họ Trần Lãng Nam luôn giữ trọn gia phong <em>"Hiếu kính dâng lên tông tổ — Điều lành tụ lại ở cháu, con"</em>.</p>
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
                            <h3 class="book-section-title">2. KHỞI NGUYÊN ĐẠI TỘC HỌ TRẦN &amp; CHI HỌ TRẦN LÃNG NAM</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('khoinguyen')">🔊 Nghe đọc Khởi Nguyên</button>
                        </div>
                        <div class="book-prose">
                            <p><strong>I. Cội nguồn Tức Mặc — Thiên Trường &amp; Hào Khí Đông A:</strong> Theo <em>Đại Việt Sử Ký Toàn Thư</em> và <em>Trần Triều Thế Phả Hành Trạng</em>, Đức Thủy Tổ <strong>Trần Kinh (Đời 1)</strong> định cư tại hương Tức Mặc (Nam Định), truyền sang <strong>Cụ Trần Hấp (Đời 2)</strong>, <strong>Cụ Trần Lý (Đời 3)</strong> và <strong>Thái Tổ Trần Thừa (Đời 4)</strong>. Hai chữ <strong>"Đông A" (東阿)</strong> chiết tự từ chữ <strong>Trần (陳)</strong> trở thành biểu tượng bất diệt của ý chí quật cường dân tộc, thượng võ kết hợp văn trị, vua tôi đồng lòng, anh em hòa mục.</p>
                            <p><strong>II. Mạch truyền thừa Chi Họ Trần Lãng Nam (Đời 5 – Đời 25):</strong> Từ <strong>An Sinh Vương Trần Liễu (Đời 5)</strong> sinh <strong>Cụ Tổ Trần Trí (Đời 6)</strong>; Cụ Trần Trí sinh <strong>Cụ Trần Quốc Hiển (Đời 7 — Khởi Tổ Chi Họ Trần Lãng Nam)</strong>. Năm Tân Dậu (1381), để bảo tồn huyết mạch hoàng gia qua biến thiên lịch sử, chi tộc về khai khẩn đất Cồn Cả rồi mở mang thôn <strong>Lãng Nam</strong> (tổng Ninh Cường xưa). Bài thơ cổ năm Kỷ Tỵ (1629) còn lưu truyền trong phả cũ:</p>
                            <div style="background: var(--paper-alt); border-left: 4px solid var(--gold-primary); padding: 14px 18px; border-radius: 0 8px 8px 0; margin: 12px 0; font-style: italic;">
                                "Thôn Cường đất lịch quê ta / Xung quanh lau sậy bao thành núi cao / Gió đưa phảng phất dạt dào / Dập dìu như thể khác nào tầng cao / Gần xa thấp thoáng tựa hồ quân reo / Đèn dầu lấp lánh cheo leo / Nhìn sao Bắc đẩu, chiếu sông ngân hà / Bầy cây với bãi phù sa / Trùng trùng điệp điệp tiếng đà âm thanh."
                            </div>
                        </div>
                    </section>

                    <!-- III. SỬ KÝ VƯƠNG TRIỀU TRẦN (1225 – 1400): NHÀ TRẦN VĨ ĐẠI — VỪA CÓ PHẬT, VỪA CÓ THÁNH -->
                    ${this.renderSuKyTrieuTranSection()}

                    <!-- 3. TỘC ƯỚC -->
                    <section class="book-section" id="sec-tocuoc">
                        <div class="book-section-head">
                            <h3 class="book-section-title">3. TỘC ƯỚC & GIA HUẤN ĐÔNG A</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('tocuoc')">🔊 Nghe đọc Tộc Ước</button>
                        </div>
                        <ul class="tocuoc-list">
                            <li><strong>Điều 1 — Phụng Thờ Tiên Tổ & Giữ Trọn Đạo Hiếu:</strong> Hằng năm con cháu hướng về các ngày Kỵ Tổ trọng đại: 18 tháng Giêng ÂL (Kỵ Đức Thủy Tổ Trần Kinh), 20 tháng 8 ÂL (Đại lễ Đức Thánh Trần Hưng Đạo) và 15 tháng 5 ÂL (Kỵ Tổ Chi Họ Trần Lãng Nam tại Từ Đường).</li>
                            <li><strong>Điều 2 — Đoàn Kết Nội Tộc & Tương Thân Tương Ái:</strong> Khắc cốt ghi tâm lời dạy của Đức Thánh Trần về sự hòa thuận trong gia tộc; kính trưởng nhường nhịn, giúp đỡ nhau khi hoạn nạn khó khăn, giữ trọn thanh danh dòng họ.</li>
                            <li><strong>Điều 3 — Khuyến Học Khuyến Tài & Tự Cường Lập Nghiệp:</strong> Chăm bồi dưỡng thế hệ trẻ rèn đức luyện tài, hiếu học, thượng tôn pháp luật, cống hiến trí tuệ xây dựng quê hương đất nước giàu mạnh.</li>
                            <li><strong>Điều 4 — Tôn Tạo Từ Đường & Bồi Đắp Gia Phả Số:</strong> Gìn giữ Từ Đường, lăng mộ tổ tiên trang nghiêm; cập nhật đầy đủ thông tin thế hệ mới sinh, hôn phối và ngày giỗ vào hệ thống Gia Phả Số để lưu truyền vạn đại.</li>
                        </ul>
                    </section>

                    <!-- 4. VĂN KHẤN GIỖ TỔ -->
                    <section class="book-section" id="sec-vankhan">
                        <div class="book-section-head">
                            <h3 class="book-section-title">4. VĂN KHẤN GIỖ TỔ HỌ TRẦN VIỆT NAM & CHI HỌ TRẦN LÃNG NAM</h3>
                            <button type="button" class="btn-royal-sm" onclick="window.ttsSpeakBook('vankhan')">🔊 Nghe đọc Văn Khấn</button>
                        </div>
                        <div class="vankhan-box">
                            <p><strong>Nam mô A Di Đà Phật!</strong> (3 lần)</p>
                            <p>— Con kính lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.<br>
                            — Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần, Ngài Bản cảnh Thành Hoàng chư vị Đại Vương.</p>
                            <p>— Con kính lạy Đức Thủy Tổ Đại Tộc Họ Trần Việt Nam <strong>Trần Tự Kinh</strong>, Thái Tổ Chiêu Đức Hoàng Đế <strong>Trần Thừa</strong>, An Sinh Vương <strong>Trần Liễu</strong>, Quốc Công Tiết Chế Hưng Đạo Đại Vương <strong>Trần Quốc Tuấn</strong>, Đức Phật Hoàng <strong>Trần Nhân Tông</strong> cùng liệt vị Tiên Đế, Vương Hầu, Công Chúa, Danh Tướng Triều Trần.</p>
                            <p>— Con kính lạy Thượng Tổ <strong>Trần Trí</strong>, Khởi Tổ Chi Họ Trần Lãng Nam <strong>Trần Quốc Hiển</strong>, Cụ Ông <strong>Quyền Tự</strong>, Cụ Tổ Phân Nhánh <strong>Chí Hòa (Trần Văn Hòa)</strong> cùng chư vị Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ, Bá Thúc Huynh Đệ, Cô Di Tỷ Muội nội ngoại đồng tông.</p>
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
                                                const dm = window.familyDataManager;
                                                const parent = m.parent_id ? dm.getMemberById(m.parent_id) : null;
                                                const children = dm.getChildren(m.id);
                                                const cleanSub = dm.formatCleanCardSubtitle(m);
                                                const hideLiving = dm.shouldHideLivingDetails(m);
                                                const statusLine = dm.formatMemberCardStatus(m);
                                                const spouseText = hideLiving ? dm.sanitizeLivingText(m.vo_chong) : m.vo_chong;
                                                return `
                                                    <div class="book-member-card ${m.truc_chinh ? "is-mainline" : ""}" data-search="${dm.normalizeVietnamese(m.ho_ten + " " + (m.ten_hieu || "") + " " + m.chi_nhanh)}" onclick="window.showMemberDetailModal('${m.id}')">
                                                        <div class="book-member-card-head">
                                                            <span class="badge-pill ${m.truc_chinh ? "badge-mainline" : ""}">
                                                                ĐỜI ${m.doi_thu}
                                                            </span>
                                                        </div>
                                                        <div style="font-family: var(--font-royal); font-size: 1.05rem; font-weight: 700; color: var(--text-dark);">
                                                            ${m.ho_ten}
                                                        </div>
                                                        ${cleanSub ? `
                                                            <div style="font-size: 0.79rem; color: var(--gold-bronze); font-style: italic; margin-bottom: 5px;">
                                                                ${cleanSub}
                                                            </div>
                                                        ` : ""}
                                                        ${statusLine ? `<div style="font-size: 0.8rem; color: ${m.con_song ? "var(--text-muted)" : "var(--cinnabar-bright)"}; font-weight: 600; margin-bottom: 3px;">${statusLine}</div>` : ""}
                                                        ${parent ? `<div style="font-size: 0.8rem;"><strong>Thân sinh:</strong> ${parent.ho_ten}</div>` : ""}
                                                        ${spouseText ? `<div style="font-size: 0.8rem;"><strong>Phối ngẫu:</strong> ${spouseText}</div>` : ""}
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

    renderSuKyTrieuTranSection() {
        const sk = window.SU_KY_VUONG_TRIEU_TRAN || { chinh_su: [], vua_chinh_thong: [], vua_hau_tran: [], di_san_thoi_tran: [] };

        return `
            <section class="book-section" id="sec-sukytrieutran">
                <div class="book-section-head">
                    <h3 class="book-section-title">III. SỬ KÝ VƯƠNG TRIỀU TRẦN (1225 – 1400): NHÀ TRẦN VĨ ĐẠI — VỪA CÓ PHẬT, VỪA CÓ THÁNH</h3>
                    <button type="button" class="btn-royal-sm" onclick="window.bookView.speakRoyalHistory('all')">🔊 Nghe đọc Sử Ký Triều Trần</button>
                </div>

                <!-- PHẦN A: VỪA CÓ PHẬT, VỪA CÓ THÁNH -->
                <div style="margin-bottom: 22px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
                        <h4 style="font-family: var(--font-royal); font-size: 1.08rem; color: var(--text-dark); margin: 0;">
                            ✦ Phần A — Vương Triều Trần Vĩ Đại: Vừa Có Phật, Vừa Có Thánh (Hào Khí Đông A)
                        </h4>
                        <button type="button" class="btn-royal-sm-outline" onclick="window.bookView.speakRoyalHistory('phat_thanh')">🔊 Nghe Phần A</button>
                    </div>

                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 14px; margin-bottom: 14px;">
                        <!-- THẺ ĐỨC PHẬT HOÀNG -->
                        <div style="background: var(--paper-alt); border: 2px solid var(--gold-primary); border-top: 5px solid var(--lacquer-primary); border-radius: 12px; padding: 16px 18px; display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px;">
                                    <span class="badge-pill badge-mainline">🪷 VỊ VUA HÓA PHẬT • ĐỜI THỨ 7</span>
                                    <span style="font-size: 0.78rem; font-weight: 700; color: var(--gold-primary);">1258 – 1308</span>
                                </div>
                                <div style="font-family: var(--font-royal); font-size: 1.12rem; font-weight: 700; color: var(--text-dark); margin-bottom: 6px;">
                                    Đức Phật Hoàng — Hoàng Đế Trần Nhân Tông
                                </div>
                                <p style="font-size: 0.92rem; line-height: 1.78; text-align: justify; margin: 0;">
                                    Chính là <strong>Hoàng đế Trần Nhân Tông</strong> (tên húy <strong>Trần Khâm</strong>, 1258 – 1308, vua thứ 3 triều Trần). Ngài là vị minh quân hai lần trực tiếp lãnh đạo quân dân Đại Việt đánh tan đế quốc Nguyên Mông (1285, 1288). Khi đất nước thái bình, Ngài nhường ngôi cho con, lên núi Yên Tử xuất gia tu hành, hợp nhất các dòng thiền đương thời sáng lập ra <strong>Thiền phái Trúc Lâm Yên Tử</strong> mang đậm bản sắc dân tộc Việt Nam, lấy tư tưởng <em>"Cư trần lạc đạo"</em> (sống giữa đời thường mà vui với đạo, gắn đạo với đời, hộ quốc an dân) làm kim chỉ nam, được hậu thế tôn xưng là <strong>Điều Ngự Giác Hoàng Trần Nhân Tông (Đức Phật Hoàng của Việt Nam)</strong>.
                                </p>
                            </div>
                            <div style="margin-top: 12px; padding-top: 10px; border-top: 1px dashed var(--border-warm); display: flex; gap: 8px; flex-wrap: wrap;">
                                <button type="button" class="btn-royal-sm" onclick="window.showMemberDetailModal('TNT_07')">📜 Bia Ký Phật Hoàng</button>
                                <button type="button" class="btn-royal-sm-outline" onclick="window.ttsSpeakMember('TNT_07')">🔊 Nghe Bia Ký</button>
                            </div>
                        </div>

                        <!-- THẺ ĐỨC THÁNH TRẦN -->
                        <div style="background: var(--paper-alt); border: 2px solid var(--gold-primary); border-top: 5px solid var(--lacquer-secondary); border-radius: 12px; padding: 16px 18px; display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px;">
                                    <span class="badge-pill badge-mainline">⚔️ VỊ TƯỚNG HÓA THÁNH • ĐỜI THỨ 6</span>
                                    <span style="font-size: 0.78rem; font-weight: 700; color: var(--gold-primary);">1228 – 1300</span>
                                </div>
                                <div style="font-family: var(--font-royal); font-size: 1.12rem; font-weight: 700; color: var(--text-dark); margin-bottom: 6px;">
                                    Đức Thánh Trần — Hưng Đạo Đại Vương Trần Quốc Tuấn
                                </div>
                                <p style="font-size: 0.92rem; line-height: 1.78; text-align: justify; margin: 0;">
                                    Chính là <strong>Quốc Công Tiết Chế Hưng Đạo Đại Vương Trần Quốc Tuấn</strong> (1228 – 1300, con trai An Sinh Vương Trần Liễu). Ngài là thiên tài quân sự kiệt xuất của nhân loại, ba lần góp công đánh thắng quân xâm lược Nguyên Mông, tác giả <em>Hịch Tướng Sĩ</em> và <em>Binh Thư Yếu Lược</em>. Cả cuộc đời Ngài đặt lợi ích quốc gia dân tộc lên trên hết, gạt bỏ hiềm khích riêng tư để giữ vững đoàn kết nội bộ hoàng tộc và quân dân. Vì công đức cứu nước vĩ đại và tấm lòng trung nghĩa tuyệt đối, nhân dân Việt Nam tôn kính phong Ngài là <strong>Đức Thánh Trần</strong> (<em>Cửu Thiên Vũ Đế</em>), lập đền thờ phụng muôn đời tại Kiếp Bạc và khắp mọi miền Tổ quốc.
                                </p>
                            </div>
                            <div style="margin-top: 12px; padding-top: 10px; border-top: 1px dashed var(--border-warm); display: flex; gap: 8px; flex-wrap: wrap;">
                                <button type="button" class="btn-royal-sm" onclick="window.showMemberDetailModal('TQT_06')">📜 Bia Ký Đức Thánh Trần</button>
                                <button type="button" class="btn-royal-sm-outline" onclick="window.ttsSpeakMember('TQT_06')">🔊 Nghe Bia Ký</button>
                            </div>
                        </div>
                    </div>

                    <!-- Ý NGHĨA CHO CON CHÁU HỌ TRẦN -->
                    <div style="background: linear-gradient(135deg, var(--lacquer-deepest), var(--lacquer-primary), var(--lacquer-secondary)); color: var(--gold-pale); border: 2px solid var(--gold-bright); border-radius: 10px; padding: 15px 20px; line-height: 1.8;">
                        <div style="font-family: var(--font-royal); font-weight: 700; color: var(--gold-bright); font-size: 1rem; margin-bottom: 4px;">
                            🌟 Ý NGHĨA TÂM LINH &amp; GIA HUẤN CHO MUÔN ĐỜI CON CHÁU HỌ TRẦN:
                        </div>
                        <div style="font-size: 0.93rem; text-align: justify;">
                            Hiếm có vương triều nào trong lịch sử nhân loại hội tụ đủ cả đỉnh cao trí tuệ từ bi (<strong>Phật Hoàng</strong>) lẫn đỉnh cao võ công trung nghĩa (<strong>Thánh Trần</strong>). Con cháu họ Trần muôn đời khắc cốt ghi tâm: lấy đức <strong>Từ Bi</strong> của Phật Hoàng để tu tâm dưỡng tính, lấy khí phách <strong>Trung Nghĩa</strong> của Đức Thánh Trần để giữ trọn gia phong và phụng sự Tổ quốc!
                        </div>
                    </div>
                </div>

                <!-- PHẦN B: 7 BỘ CHÍNH SỬ BIÊN CHÉP VỀ VƯƠNG TRIỀU TRẦN -->
                <div style="margin-bottom: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
                        <h4 style="font-family: var(--font-royal); font-size: 1.08rem; color: var(--text-dark); margin: 0;">
                            📚 Phần B — 7 Bộ Chính Sử Biên Chép Về Vương Triều Trần (Nguồn Tra Cứu Chính Thống)
                        </h4>
                        <button type="button" class="btn-royal-sm-outline" onclick="window.bookView.speakRoyalHistory('chinh_su')">🔊 Nghe Phần B</button>
                    </div>
                    <ul class="tocuoc-list">
                        ${sk.chinh_su.map(item => `
                            <li>
                                <strong>${item.stt}. <em>${item.ten_sach}</em></strong> <span style="color: var(--gold-primary); font-weight: 700;">(${item.tac_gia})</span>: ${item.ghi_chu}
                            </li>
                        `).join("")}
                    </ul>
                </div>

                <!-- PHẦN C: BẢNG LÝ LỊCH TRÍCH NGANG 12 ĐỜI VUA CHÍNH THỐNG & 2 VUA HẬU TRẦN -->
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                        <h4 style="font-family: var(--font-royal); font-size: 1.08rem; color: var(--text-dark); margin: 0;">
                            👑 Phần C — Bảng Lý Lịch Trích Ngang 12 Đời Vua Chính Thống Vương Triều Trần (175 Năm: 1225 – 1400)
                        </h4>
                        <button type="button" class="btn-royal-sm-outline" onclick="window.bookView.speakRoyalHistory('cac_doi_vua')">🔊 Nghe 12 Đời Vua &amp; Hậu Trần</button>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 10px;">
                        💡 <em>Mẹo tra cứu: Bấm trực tiếp vào Miếu hiệu bất kỳ vị Vua nào trong bảng để mở Bia Ký chi tiết &amp; nghe thuyết minh Tiếng Việt. Trên điện thoại, vuốt ngang bảng để xem trọn vẹn.</em>
                    </p>

                    <div class="admin-table-wrap" style="overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1.5px solid var(--gold-primary); border-radius: 10px; margin-bottom: 18px;">
                        <table class="missing-data-table" style="min-width: 820px;">
                            <thead>
                                <tr style="background: linear-gradient(90deg, var(--lacquer-primary), var(--lacquer-secondary));">
                                    <th style="background: transparent; color: var(--gold-bright); text-align: center; width: 46px; border-color: rgba(212,175,55,0.4);">STT</th>
                                    <th style="background: transparent; color: var(--gold-bright); min-width: 175px; border-color: rgba(212,175,55,0.4);">Miếu hiệu / Đế hiệu</th>
                                    <th style="background: transparent; color: var(--gold-bright); min-width: 115px; border-color: rgba(212,175,55,0.4);">Tên húy</th>
                                    <th style="background: transparent; color: var(--gold-bright); min-width: 115px; border-color: rgba(212,175,55,0.4);">Thời gian trị vì</th>
                                    <th style="background: transparent; color: var(--gold-bright); text-align: center; width: 78px; border-color: rgba(212,175,55,0.4);">Số năm</th>
                                    <th style="background: transparent; color: var(--gold-bright); min-width: 150px; border-color: rgba(212,175,55,0.4);">Niên hiệu tiêu biểu</th>
                                    <th style="background: transparent; color: var(--gold-bright); min-width: 240px; border-color: rgba(212,175,55,0.4);">Công nghiệp cốt lõi</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${sk.vua_chinh_thong.map(v => `
                                    <tr>
                                        <td style="text-align: center; font-weight: 800; color: var(--text-dark);">${v.stt}</td>
                                        <td>
                                            <a href="javascript:void(0)" onclick="window.showMemberDetailModal('${v.member_id}')" style="font-family: var(--font-royal); font-weight: 700; color: var(--text-dark); text-decoration: underline;">
                                                ${v.mieu_hieu}
                                            </a>
                                            <div style="margin-top: 4px; display: flex; gap: 4px; flex-wrap: wrap;">
                                                <button type="button" class="btn-royal-sm-outline" style="padding: 2px 7px; font-size: 0.72rem;" onclick="window.ttsSpeakMember('${v.member_id}')">🔊 Nghe</button>
                                                <button type="button" class="btn-royal-sm-outline" style="padding: 2px 7px; font-size: 0.72rem;" onclick="window.switchTab('tree', '${v.member_id}')">🌲 Cây</button>
                                            </div>
                                        </td>
                                        <td>
                                            <strong>${v.ten_huy}</strong>
                                            <div style="font-size: 0.76rem; color: var(--text-muted);">(${v.nam_sinh_mat})</div>
                                        </td>
                                        <td>
                                            <strong>${v.tri_vi}</strong>
                                            ${v.thuong_hoang && v.thuong_hoang !== "—" ? `<div style="font-size: 0.75rem; color: var(--text-muted);">Thượng hoàng: ${v.thuong_hoang}</div>` : ""}
                                        </td>
                                        <td style="text-align: center;"><span class="badge-pill">${v.so_nam}</span></td>
                                        <td style="font-size: 0.84rem; font-weight: 600;">${v.nien_hieu}</td>
                                        <td style="font-size: 0.86rem; line-height: 1.55;">${v.cong_nghiep}</td>
                                    </tr>
                                    ${v.note_after ? `
                                        <tr style="background: var(--paper-alt);">
                                            <td colspan="7" style="padding: 10px 14px; font-size: 0.85rem; color: var(--text-dark); font-style: italic; border-left: 4px solid var(--gold-primary);">
                                                ⚠️ <strong>${v.note_after}</strong>
                                            </td>
                                        </tr>
                                    ` : ""}
                                `).join("")}
                            </tbody>
                        </table>
                    </div>

                    <!-- MỤC BỔ SUNG: 2 VỊ VUA GIAI ĐOẠN HẬU TRẦN (1407 – 1413) -->
                    <div style="margin-top: 14px;">
                        <h4 style="font-family: var(--font-royal); font-size: 1.02rem; color: var(--text-dark); margin-bottom: 8px;">
                            🔥 Bổ Sung Chính Thống: 2 Vị Vua Giai Đoạn Hậu Trần (1407 – 1413 • 6 Năm Kháng Chiến Chống Quân Minh)
                        </h4>
                        <div class="admin-table-wrap" style="overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1.5px solid var(--gold-primary); border-radius: 10px;">
                            <table class="missing-data-table" style="min-width: 780px;">
                                <thead>
                                    <tr style="background: linear-gradient(90deg, var(--lacquer-deepest), var(--lacquer-primary));">
                                        <th style="background: transparent; color: var(--gold-bright); text-align: center; width: 46px; border-color: rgba(212,175,55,0.4);">STT</th>
                                        <th style="background: transparent; color: var(--gold-bright); min-width: 155px; border-color: rgba(212,175,55,0.4);">Đế hiệu Hậu Trần</th>
                                        <th style="background: transparent; color: var(--gold-bright); min-width: 170px; border-color: rgba(212,175,55,0.4);">Tên húy &amp; Huyết thống</th>
                                        <th style="background: transparent; color: var(--gold-bright); min-width: 105px; border-color: rgba(212,175,55,0.4);">Trị vì</th>
                                        <th style="background: transparent; color: var(--gold-bright); text-align: center; width: 78px; border-color: rgba(212,175,55,0.4);">Số năm</th>
                                        <th style="background: transparent; color: var(--gold-bright); min-width: 110px; border-color: rgba(212,175,55,0.4);">Niên hiệu</th>
                                        <th style="background: transparent; color: var(--gold-bright); min-width: 240px; border-color: rgba(212,175,55,0.4);">Công nghiệp kháng Minh &amp; Khí tiết Đông A</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${sk.vua_hau_tran.map(v => `
                                        <tr>
                                            <td style="text-align: center; font-weight: 800; color: var(--text-dark);">${v.stt}</td>
                                            <td>
                                                <a href="javascript:void(0)" onclick="window.showMemberDetailModal('${v.member_id}')" style="font-family: var(--font-royal); font-weight: 700; color: var(--text-dark); text-decoration: underline;">
                                                    ${v.mieu_hieu}
                                                </a>
                                                <div style="margin-top: 4px; display: flex; gap: 4px;">
                                                    <button type="button" class="btn-royal-sm-outline" style="padding: 2px 7px; font-size: 0.72rem;" onclick="window.ttsSpeakMember('${v.member_id}')">🔊 Nghe</button>
                                                    <button type="button" class="btn-royal-sm-outline" style="padding: 2px 7px; font-size: 0.72rem;" onclick="window.switchTab('tree', '${v.member_id}')">🌲 Cây</button>
                                                </div>
                                            </td>
                                            <td>
                                                <strong>${v.ten_huy}</strong>
                                                <div style="font-size: 0.76rem; color: var(--text-muted);">${v.quan_he}</div>
                                            </td>
                                            <td><strong>${v.tri_vi}</strong></td>
                                            <td style="text-align: center;"><span class="badge-pill">${v.so_nam}</span></td>
                                            <td style="font-size: 0.84rem; font-weight: 600;">${v.nien_hieu}</td>
                                            <td style="font-size: 0.86rem; line-height: 1.55;">${v.cong_nghiep}</td>
                                        </tr>
                                    `).join("")}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- PHẦN D: DI SẢN VĂN HÓA, QUÂN SỰ & QUỐC HỌC VĨ ĐẠI THỜI TRẦN (1225 – 1400) -->
                    ${(sk.di_san_thoi_tran && sk.di_san_thoi_tran.length) ? `
                        <div style="margin-top: 24px; padding-top: 18px; border-top: 1.5px dashed var(--border-warm);">
                            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;">
                                <h4 style="font-family: var(--font-royal); font-size: 1.08rem; color: var(--text-dark); margin: 0;">
                                    🏛️ Phần D — Di Sản Văn Hóa, Quân Sự &amp; Quốc Học Vĩ Đại Thời Trần (1225 – 1400)
                                </h4>
                                <button type="button" class="btn-royal-sm-outline" onclick="window.bookView.speakRoyalHistory('di_san')">🔊 Nghe Di Sản Thời Trần</button>
                            </div>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 12px;">
                                ${sk.di_san_thoi_tran.map(ds => `
                                    <div style="background: var(--paper-alt); border: 1.5px solid var(--gold-primary); border-left: 4px solid var(--lacquer-primary); border-radius: 10px; padding: 14px 16px;">
                                        <div style="font-family: var(--font-royal); font-weight: 700; font-size: 0.96rem; color: var(--text-dark); margin-bottom: 6px;">
                                            ${ds.icon} ${ds.stt}. ${ds.tieu_de}
                                        </div>
                                        <p style="font-size: 0.89rem; line-height: 1.72; text-align: justify; margin: 0;">
                                            ${ds.noi_dung}
                                        </p>
                                    </div>
                                `).join("")}
                            </div>
                        </div>
                    ` : ""}
                </div>
            </section>
        `;
    }

    speakRoyalHistory(mode = "all") {
        if (!window.ttsHelper) return;
        const partA = `Sử ký Vương triều Trần từ năm một nghìn hai trăm hai mươi lăm đến năm một nghìn bốn trăm: Nhà Trần vĩ đại, vừa có Phật, vừa có Thánh. ` +
            `Thứ nhất, Đức Phật Hoàng, Vị Vua Hóa Phật: Chính là Hoàng đế Trần Nhân Tông, tên húy Trần Khâm, sinh năm một nghìn hai trăm năm mươi tám, hóa Phật năm một nghìn ba trăm linh tám, vua thứ ba triều Trần. Ngài tổ chức Hội nghị Diên Hồng, hai lần trực tiếp lãnh đạo quân dân Đại Việt đánh tan đế quốc Nguyên Mông năm một nghìn hai trăm tám mươi lăm và một nghìn hai trăm tám mươi tám. Khi đất nước thái bình, Ngài nhường ngôi cho con, lên núi Yên Tử xuất gia tu hành, sáng lập Thiền phái Trúc Lâm Yên Tử mang đậm bản sắc dân tộc Việt Nam, lấy tư tưởng Cư trần lạc đạo làm kim chỉ nam, được tôn xưng là Điều Ngự Giác Hoàng Trần Nhân Tông, Đức Phật Hoàng của Việt Nam. ` +
            `Thứ hai, Đức Thánh Trần, Vị Tướng Hóa Thánh: Chính là Quốc Công Tiết Chế Hưng Đạo Đại Vương Trần Quốc Tuấn, sinh năm một nghìn hai trăm hai mươi tám, mất năm một nghìn ba trăm, con trai An Sinh Vương Trần Liễu. Ngài thống lĩnh toàn quân đánh tan đế quốc Nguyên Mông tại Chương Dương, Hàm Tử năm một nghìn hai trăm tám mươi lăm và đại thắng Bạch Đằng năm một nghìn hai trăm tám mươi tám, tác giả Hịch Tướng Sĩ và Binh Thư Yếu Lược, được nhân dân Việt Nam tôn phụng là Đức Thánh Trần. ` +
            `Ý nghĩa cho con cháu Họ Trần: Con cháu họ Trần lấy đức Từ Bi của Phật Hoàng để tu tâm dưỡng tính, lấy khí phách Trung Nghĩa của Đức Thánh Trần để giữ gia phong và phụng sự đất nước. `;

        const partB = `Bảy bộ chính sử biên chép về Vương triều Trần gồm: Một, Đại Việt Sử Ký Toàn Thư của Lê Văn Hưu, Phan Phu Tiên và Ngô Sĩ Liên. Hai, Khâm Định Việt Sử Thông Giám Cương Mục của Quốc sử quán triều Nguyễn. Ba, An Nam Chí Lược của Lê Tắc. Bốn, Việt Sử Tiêu Án của Ngô Thì Sĩ. Năm, Lịch Triều Hiến Chương Loại Chí của Phan Huy Chú. Sáu, Đại Việt Sử Lược. Và bảy, Dư Địa Chí cùng Bình Ngô Đại Cáo của Nguyễn Trãi. `;

        const partC = `Mười hai đời vua chính thống Vương triều Trần trị vì một trăm bảy mươi lăm năm gồm: ` +
            `Một, Trần Thái Tông Trần Cảnh, trị vì ba mươi ba năm, khai quốc triều Trần, đại thắng Nguyên Mông lần một, đặt lệ thi Tam khôi năm một nghìn hai trăm bốn mươi bảy. ` +
            `Hai, Trần Thánh Tông Trần Hoảng, trị vì hai mươi năm, nhân từ thương dân, lập Quốc Tử Viện, chỉ đạo biên soạn bộ quốc sử Đại Việt Sử Ký năm một nghìn hai trăm bảy mươi hai. ` +
            `Ba, Trần Nhân Tông Trần Khâm, trị vì mười lăm năm, tổ chức Hội nghị Diên Hồng, đại thắng Nguyên Mông lần hai và ba, sáng lập Thiền phái Trúc Lâm Yên Tử. ` +
            `Bốn, Trần Anh Tông Trần Thuyên, trị vì hai mươi mốt năm, giữ vững thái bình, mở mang Châu Ô, Châu Lý. ` +
            `Năm, Trần Minh Tông Trần Mạnh, trị vì mười lăm năm, duy trì kỷ cương văn hiến, trọng dụng danh nho Chu Văn An. ` +
            `Sáu, Trần Hiến Tông Trần Vượng, trị vì mười hai năm, giữ yên bờ cõi, phát triển nông nghiệp và giáo dục. ` +
            `Bảy, Trần Dụ Tông Trần Hạo, trị vì hai mươi tám năm, thời kỳ đầu thịnh trị, cuối đời suy yếu. Ghi chú: Dương Nhật Lễ cướp ngôi một năm từ một nghìn ba trăm sáu mươi chín đến một nghìn ba trăm bảy mươi là người ngoại tộc, chính sử không tính vào mười hai đời vua họ Trần. ` +
            `Tám, Trần Nghệ Tông Trần Phủ, trị vì hai năm, dẹp loạn Dương Nhật Lễ, khôi phục cơ nghiệp họ Trần. ` +
            `Chín, Trần Duệ Tông Trần Kính, trị vì năm năm, trực tiếp cầm quân nam chinh, hy sinh nơi trận mạc. ` +
            `Mười, Trần Phế Đế Trần Hiện, trị vì mười một năm. ` +
            `Mười một, Trần Thuận Tông Trần Ngung, trị vì mười năm. ` +
            `Mười hai, Trần Thiếu Đế Trần An, trị vì hai năm, vị vua cuối cùng trước khi chuyển giao sang nhà Hồ năm một nghìn bốn trăm. ` +
            `Tiếp nối là hai vị vua giai đoạn Hậu Trần sáu năm kháng chiến chống quân Minh từ một nghìn bốn trăm linh bảy đến một nghìn bốn trăm mười ba: Giản Định Đế Trần Ngỗi và Trùng Quang Đế Trần Quý Khoáng. `;

        const partD = `Di sản văn hóa, quân sự và quốc học vĩ đại thời Trần gồm bốn trụ cột chính thống: ` +
            `Một, ba lần đại thắng đế quốc Nguyên Mông năm một nghìn hai trăm năm mươi tám, một nghìn hai trăm tám mươi lăm và một nghìn hai trăm tám mươi tám. ` +
            `Hai, chính sách Ngụ binh ư nông, Khoan thư sức dân để làm kế sâu rễ bền gốc và đắp đê Đỉnh Nhĩ trị thủy. ` +
            `Ba, nền quốc học rực rỡ với bộ quốc sử đầu tiên Đại Việt Sử Ký năm một nghìn hai trăm bảy mươi hai, kỳ thi Tam khôi năm một nghìn hai trăm bốn mươi bảy và phát triển chữ Nôm. ` +
            `Bốn, tư tưởng văn hóa kết tinh qua Thiền phái Trúc Lâm Yên Tử của Phật Hoàng Trần Nhân Tông và tinh thần trung nghĩa của Đức Thánh Trần.`;

        if (mode === "phat_thanh") {
            window.ttsHelper.speak("Sử Ký Triều Trần — Vừa Có Phật, Vừa Có Thánh", partA);
        } else if (mode === "chinh_su") {
            window.ttsHelper.speak("7 Bộ Chính Sử Biên Chép Về Vương Triều Trần", partB);
        } else if (mode === "cac_doi_vua") {
            window.ttsHelper.speak("12 Đời Vua Chính Thống Triều Trần & 2 Vua Hậu Trần", partC);
        } else if (mode === "di_san") {
            window.ttsHelper.speak("Di Sản Văn Hóa, Quân Sự & Quốc Học Thời Trần", partD);
        } else {
            window.ttsHelper.speak("Sử Ký Vương Triều Trần (1225 – 1400)", partA + partB + partC + partD);
        }
    }
}

window.BookView = BookView;
