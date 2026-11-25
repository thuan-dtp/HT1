/**
 * TRỢ LÝ GIỌNG ĐỌC TIẾNG VIỆT NAM CHUẨN (vi-VN) — GIA PHẢ HỌ TRẦN VIỆT NAM
 * - Khóa cứng ngôn ngữ 'vi-VN'
 * - Tự động quét & ưu tiên giọng Tiếng Việt tự nhiên (HoaiMy, NamMinh, Google Tiếng Việt) qua onvoiceschanged
 * - Hỗ trợ: [Nghe Đọc Bia Ký / Tiểu Sử], [Tạm Dừng / Tiếp Tục], [Dừng Hẳn] & Tốc độ [Chậm / Vừa / Nhanh]
 */

class HoTranTTSHelper {
    constructor() {
        this.synth = window.speechSynthesis || null;
        this.voice = null;
        this.rate = 0.95;
        this.isPlaying = false;
        this.isPaused = false;
        this.currentTitle = "";
        this.chunks = [];
        this.chunkIndex = 0;

        this.initVoice();
        if (this.synth) {
            this.synth.onvoiceschanged = () => this.initVoice();
            if (typeof this.synth.addEventListener === "function") {
                this.synth.addEventListener("voiceschanged", () => this.initVoice());
            }
        }
    }

    getVietnameseVoice() {
        if (!this.synth) return null;
        const voices = this.synth.getVoices() || [];
        if (!voices.length) return null;

        const priority = ["hoaimy", "hoài my", "namminh", "nam minh", "google tiếng việt", "tiếng việt", "tieng viet", "vietnamese"];
        for (const kw of priority) {
            const match = voices.find(v => {
                const n = (v.name || "").toLowerCase();
                const l = (v.lang || "").toLowerCase();
                return (l.includes("vi") || n.includes(kw)) && n.includes(kw);
            });
            if (match) return match;
        }

        const exactVi = voices.find(v => {
            const l = (v.lang || "").toLowerCase();
            return l === "vi-vn" || l === "vi_vn";
        });
        if (exactVi) return exactVi;

        const anyVi = voices.find(v => {
            const l = (v.lang || "").toLowerCase();
            const n = (v.name || "").toLowerCase();
            return l.startsWith("vi") || n.includes("vietnam") || n.includes("tiếng việt");
        });
        return anyVi || null;
    }

    initVoice() {
        this.voice = this.getVietnameseVoice();
    }

    splitText(text) {
        if (!text) return [];
        const clean = String(text)
            .replace(/<[^>]*>/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        const raw = clean.split(/(?<=[.!?:;\n])\s+/);
        const out = [];
        let buf = "";
        for (let s of raw) {
            s = s.trim();
            if (!s) continue;
            if ((buf + " " + s).length < 175) {
                buf = buf ? buf + " " + s : s;
            } else {
                if (buf) out.push(buf);
                buf = s;
            }
        }
        if (buf) out.push(buf);
        return out.length ? out : [clean];
    }

    speak(title, fullText) {
        if (!this.synth) {
            if (window.showToast) window.showToast("Trình duyệt chưa hỗ trợ tổng hợp giọng đọc Tiếng Việt.", "warning");
            return;
        }

        this.stop(false);
        this.voice = this.getVietnameseVoice();
        if (!this.voice && window.showToast) {
            window.showToast("Đang phát bằng giọng vi-VN mặc định. Nên mở trên Microsoft Edge hoặc Chrome để có giọng đọc tự nhiên nhất.", "info");
        }

        this.currentTitle = title || "Đang đọc Gia Phả Họ Trần Việt Nam";
        this.chunks = this.splitText(fullText);
        this.chunkIndex = 0;
        if (!this.chunks.length) return;

        this.isPlaying = true;
        this.isPaused = false;
        this.showFloatingBar();
        this.speakNextChunk();
    }

    speakNextChunk() {
        if (!this.isPlaying || this.chunkIndex >= this.chunks.length) {
            this.isPlaying = false;
            this.isPaused = false;
            this.hideFloatingBar();
            return;
        }

        const utter = new SpeechSynthesisUtterance(this.chunks[this.chunkIndex]);
        utter.lang = "vi-VN";
        utter.rate = this.rate;
        utter.pitch = 1.0;

        const viVoice = this.getVietnameseVoice() || this.voice;
        if (viVoice) {
            this.voice = viVoice;
            utter.voice = viVoice;
        }

        utter.onend = () => {
            if (this.isPlaying && !this.isPaused) {
                this.chunkIndex++;
                this.speakNextChunk();
            }
        };

        utter.onerror = () => {
            if (this.isPlaying && !this.isPaused) {
                this.chunkIndex++;
                this.speakNextChunk();
            }
        };

        this.synth.speak(utter);
        this.updateFloatingBar();
    }

    pause() {
        if (!this.synth || !this.isPlaying || this.isPaused) return;
        this.synth.pause();
        this.isPaused = true;
        this.updateFloatingBar();
    }

    resume() {
        if (!this.synth || !this.isPlaying || !this.isPaused) return;
        this.synth.resume();
        this.isPaused = false;
        this.updateFloatingBar();
    }

    togglePause() {
        if (!this.isPlaying) {
            if (window.showToast) window.showToast("Chưa có bài đọc nào đang phát. Hãy bấm 'Nghe Đọc Bia Ký / Tiểu Sử' trước.", "info");
            return;
        }
        if (this.isPaused) this.resume();
        else this.pause();
    }

    stop(hideBar = true) {
        if (this.synth) this.synth.cancel();
        this.isPlaying = false;
        this.isPaused = false;
        this.chunks = [];
        this.chunkIndex = 0;
        if (hideBar) this.hideFloatingBar();
    }

    setRate(newRate, btnEl = null) {
        this.rate = Number(newRate) || 0.95;
        if (btnEl && btnEl.parentElement) {
            btnEl.parentElement.querySelectorAll(".btn-tts-speed").forEach(b => b.classList.remove("active"));
            btnEl.classList.add("active");
        }
        if (this.isPlaying && this.synth) {
            this.synth.cancel();
            this.isPaused = false;
            this.speakNextChunk();
        } else {
            this.updateFloatingBar();
        }
    }

    showFloatingBar() {
        let bar = document.getElementById("tts-floating-bar");
        if (!bar) {
            bar = document.createElement("div");
            bar.id = "tts-floating-bar";
            bar.className = "tts-floating-bar";
            document.body.appendChild(bar);
        }

        bar.innerHTML = `
            <div class="tts-bar-inner">
                <div class="tts-bar-left">
                    <span class="tts-icon-pulse">🔊</span>
                    <div>
                        <div class="tts-bar-label">TRỢ LÝ GIỌNG ĐỌC TIẾNG VIỆT NAM (vi-VN)</div>
                        <div class="tts-bar-title" id="tts-bar-title">${this.currentTitle}</div>
                    </div>
                </div>
                <div class="tts-bar-actions">
                    <button type="button" class="tts-btn" id="tts-float-toggle">${this.isPaused ? "▶️ Tiếp Tục" : "⏸️ Tạm Dừng"}</button>
                    <button type="button" class="tts-btn tts-btn-stop" id="tts-float-stop">⏹️ Dừng Hẳn</button>
                    <div class="tts-speed-group">
                        <button type="button" class="tts-speed-pill ${this.rate <= 0.8 ? "active" : ""}" data-rate="0.75">Chậm</button>
                        <button type="button" class="tts-speed-pill ${this.rate > 0.8 && this.rate < 1.15 ? "active" : ""}" data-rate="0.95">Vừa</button>
                        <button type="button" class="tts-speed-pill ${this.rate >= 1.15 ? "active" : ""}" data-rate="1.2">Nhanh</button>
                    </div>
                </div>
            </div>
        `;

        bar.querySelector("#tts-float-toggle").onclick = () => this.togglePause();
        bar.querySelector("#tts-float-stop").onclick = () => this.stop(true);
        bar.querySelectorAll(".tts-speed-pill").forEach(btn => {
            btn.onclick = () => {
                bar.querySelectorAll(".tts-speed-pill").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                this.setRate(parseFloat(btn.dataset.rate));
            };
        });

        bar.style.display = "block";
    }

    updateFloatingBar() {
        const bar = document.getElementById("tts-floating-bar");
        if (!bar) return;
        const t = bar.querySelector("#tts-bar-title");
        if (t) t.textContent = this.currentTitle;
        const btn = bar.querySelector("#tts-float-toggle");
        if (btn) btn.innerHTML = this.isPaused ? "▶️ Tiếp Tục" : "⏸️ Tạm Dừng";
    }

    hideFloatingBar() {
        const bar = document.getElementById("tts-floating-bar");
        if (bar) bar.style.display = "none";
    }

    speakMember(memberId) {
        if (!window.familyDataManager) return;
        const m = window.familyDataManager.getMemberById(memberId);
        if (!m) return;

        const isPrivate = window.isPrivacyMode && m.con_song;
        const parent = m.parent_id ? window.familyDataManager.getMemberById(m.parent_id) : null;
        const children = window.familyDataManager.getChildren(m.id);

        let script = `Kính đọc Bia ký tiểu sử và hành trạng trong Gia Phả Họ Trần Việt Nam. `;
        script += `Họ và tên: ${m.ho_ten}. `;
        if (m.ten_hieu) script += `Tự hiệu và thứ bậc: ${m.ten_hieu}. `;
        script += `Thuộc Đời thứ ${m.doi_thu}, ${m.chi_nhanh}. Giới tính: ${m.gioi_tinh}. `;
        if (parent) script += `Là hậu duệ trực hệ của ${parent.ho_ten}. `;
        if (m.danh_hieu) script += `Danh hiệu: ${m.danh_hieu}. `;
        script += isPrivate
            ? `Tình trạng: Hiện đang tại thế, thông tin ngày sinh được ẩn bảo mật. `
            : `Năm sinh: ${m.ngay_sinh || "Đang cập nhật"}. ${m.con_song ? "Hiện đang tại thế." : "Tình trạng: Đã khuất, bậc tiền nhân."} `;

        if (!m.con_song && m.ngay_mat_am) {
            script += `Ngày kỵ nhật âm lịch: ${m.ngay_mat_am}. `;
        }
        if (m.vo_chong) {
            script += `Phối ngẫu: ${m.vo_chong}. `;
        }
        if (m.mo_phan) {
            script += `${m.con_song ? "Quê quán và nơi cư ngụ" : "Nơi an táng và từ đường"}: ${m.mo_phan}. `;
        }
        if (children.length > 0) {
            script += `Hậu duệ trực tiếp gồm ${children.length} người con: ${children.map(c => c.ho_ten).join(", ")}. `;
        }
        if (m.tieu_su) script += `Tiểu sử và hành trạng: ${m.tieu_su}. `;
        if (m.cong_duc) script += `Công đức với gia tộc và đất nước: ${m.cong_duc}.`;

        this.speak(`Bia ký: ${m.ho_ten} (Đời thứ ${m.doi_thu})`, script);
    }

    speakBookSection(sectionKey) {
        if (sectionKey === "loitua") {
            this.speak(
                "Lời Tựa Gia Phả Họ Trần Việt Nam",
                `Lời Tựa Gia Phả Họ Trần Việt Nam — Hào Khí Đông A & Chi Họ Trần Làng Nam.
                Cây có cội mới trổ cành xanh lá, nước có nguồn mới biển rộng sông sâu. Người sinh ra trên cõi đời nhờ ân đức cao dày của Tiên Tổ mà nên hình nên vóc, lập thân dựng nghiệp.
                Đại Tộc Họ Trần Việt Nam khởi phát từ Đức Thủy Tổ Trần Kinh nơi đất thiêng Tức Mặc, Thiên Trường, Nam Định và Thái Đường, Long Hưng, dựng nên vương triều Đông A lừng lẫy một trăm bảy mươi lăm năm, ba lần đại phá quân Nguyên Mông bảo toàn non sông Đại Việt.
                Nối liền huyết mạch từ Thái Tổ Trần Thừa, An Sinh Vương Trần Liễu, Cụ Tổ Trần Trí và Cụ Quốc Hiển về khai khẩn đất bãi phù sa Cồn Cả — Làng Nam, Chi Họ Trần Làng Nam trải suốt hai mươi tư thế hệ luôn rạng ngời hiếu đễ, cần cù và khoa bảng.
                Bộ Gia Phả Số này do hậu duệ Đời hai mươi ba Trần Văn Thuần khởi xướng và số hóa, nguyện làm cầu nối tâm linh gắn kết muôn đời con cháu Họ Trần Việt Nam hướng về nguồn cội, lưu truyền vạn thế.`
            );
        } else if (sectionKey === "khoinguyen") {
            this.speak(
                "Khởi Nguyên Đại Tộc Họ Trần Việt Nam",
                `Khởi nguyên Đại Tộc Họ Trần Việt Nam và Chi Họ Trần Làng Nam.
                Từ Đức Thủy Tổ Trần Kinh Đời thứ nhất tại Tức Mặc, truyền qua Cụ Trần Hấp, Cụ Trần Lý, Thái Tổ Trần Thừa đến các vị Hoàng đế anh minh Trần Thái Tông, Trần Thánh Tông, Phật Hoàng Trần Nhân Tông, cùng Quốc công Tiết chế Hưng Đạo Đại Vương Trần Quốc Tuấn.
                Nhánh Chi Họ Trần Làng Nam nối trực hệ từ An Sinh Vương Trần Liễu Đời năm, qua Cụ Trần Trí Đời sáu, Cụ Trần Quốc Hiển Đời bảy dời về vùng bãi bồi Trực Ninh, Nam Định năm một nghìn ba trăm tám mươi mốt, truyền qua Cụ Ông Quyền Tự Đời mười chín, Cụ Chí Hòa Trần Văn Hòa Đời hai mươi cùng ba cành Ông Long, Ông Thịnh, Ông Vượng tới thế hệ Đời hai mươi tư ngày nay.`
            );
        } else if (sectionKey === "tocuoc") {
            this.speak(
                "Tộc Ước Đại Tộc Họ Trần Việt Nam",
                `Tộc Ước và Gia Huấn Họ Trần Việt Nam.
                Điều một: Thờ kính Tổ tiên, giữ trọn đạo Hiếu; hằng năm hướng về ngày Kỵ Thủy Tổ mười tám tháng Giêng, Đại lễ Đức Thánh Trần hai mươi tháng Tám và ngày Kỵ Tổ Chi Họ Trần Làng Nam rằm tháng Năm âm lịch.
                Điều hai: Thượng hòa hạ mục, đoàn kết tôn tộc như lời di huấn của Hưng Đạo Đại Vương, anh em một nhà đồng lòng đùm bọc lẫn nhau.
                Điều ba: Chăm lo khuyến học khuyến tài, rèn luyện đạo đức, chí khí tự cường Đông A, phụng sự Tổ quốc và làm rạng danh tiên tổ.
                Điều bốn: Gìn giữ Từ Đường, bảo vệ lăng mộ tổ tiên và thường xuyên bồi đắp Gia Phả Số đầy đủ, chuẩn xác lưu truyền muôn đời sau.`
            );
        } else if (sectionKey === "vankhan") {
            this.speak(
                "Văn Khấn Giỗ Tổ Họ Trần Việt Nam",
                `Văn khấn Giỗ Tổ Đại Tộc Họ Trần Việt Nam và Chi Họ Trần Làng Nam.
                Nam mô A Di Đà Phật! Con kính lạy chín phương Trời, mười phương Chư Phật. Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
                Con kính lạy Đức Thủy Tổ Họ Trần Việt Nam Trần Tự Kinh, Thái Tổ Chiêu Đức Hoàng Đế Trần Thừa, Quốc Công Tiết Chế Hưng Đạo Đại Vương Trần Quốc Tuấn, Đức Phật Hoàng Trần Nhân Tông cùng chư vị Tiên Đế, Vương Hầu Tôn Thất Triều Trần.
                Con kính lạy Cụ Tổ Trần Trí, Cụ Khởi Tổ Trần Quốc Hiển, Cụ Ông Quyền Tự, Cụ Tổ Chí Hòa Trần Văn Hòa cùng liệt vị Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ Chi Họ Trần Làng Nam.
                Hôm nay ngày lành tháng tốt, hậu duệ chúng con thành tâm dâng nén tâm hương, lễ bạc lòng thành kính dâng trước linh đài. Cúi xin Tổ tiên chứng giám, phù hộ toàn tộc bình an khang thái, vạn đại vinh xương. Nam mô A Di Đà Phật!`
            );
        }
    }
}

window.ttsHelper = new HoTranTTSHelper();
window.ttsSpeakMember = (id) => window.ttsHelper.speakMember(id);
window.ttsSpeakBook = (key) => window.ttsHelper.speakBookSection(key);
window.ttsPause = () => window.ttsHelper.pause();
window.ttsResume = () => window.ttsHelper.resume();
window.ttsTogglePause = () => window.ttsHelper.togglePause();
window.ttsStop = () => window.ttsHelper.stop(true);
window.ttsSetRate = (rate, el) => window.ttsHelper.setRate(rate, el);
