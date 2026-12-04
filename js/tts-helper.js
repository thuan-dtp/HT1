/**
 * TRỢ LÝ GIỌNG ĐỌC NỮ TIẾNG VIỆT NAM CHUẨN 2 TẦNG (vi-VN) — GIA PHẢ HỌ TRẦN VIỆT NAM
 * - Tầng 1 (Web Speech API): Quét danh sách giọng qua onvoiceschanged, CHỈ chấp nhận giọng thực sự thuộc
 *   Tiếng Việt (lang bắt đầu bằng 'vi'), ưu tiên tuyệt đối giọng Nữ Việt Nam (Microsoft HoaiMy, Google Tiếng Việt, Linh, My).
 *   Tuyệt đối KHÔNG bao giờ dùng giọng tiếng Anh / tiếng nước ngoài để đọc tiếng Việt.
 * - Tầng 2 (Luồng Audio TTS Tiếng Việt tl=vi): Khi trình duyệt (như Chrome trên Windows) thiếu giọng nữ vi-VN cục bộ,
 *   tự động chuyển sang phát luồng Audio giọng nữ Tiếng Việt chuẩn, chia nhỏ câu theo dấu chấm/phẩy dưới 180 ký tự,
 *   nạp trước (preload) câu kế tiếp để nối tiếp mượt mà, hỗ trợ đầy đủ Tạm Dừng / Tiếp Tục, Dừng Hẳn & tốc độ Chậm / Vừa / Nhanh.
 */

class HoTranTTSHelper {
    constructor() {
        this.synth = window.speechSynthesis || null;
        this.voice = null;
        this.rate = 0.95;
        this.mode = "synth"; // "synth" (Tầng 1) hoặc "audio" (Tầng 2)
        this.isPlaying = false;
        this.isPaused = false;
        this.currentTitle = "";
        this.chunks = [];
        this.chunkIndex = 0;
        this.sessionId = 0;

        this.currentAudio = null;
        this.nextAudio = null;
        this.nextAudioIndex = -1;
        this.preferredEndpointIdx = 0;
        this.voicesLoaded = false;

        this.initVoice();
        if (this.synth) {
            const onVoicesReady = () => {
                this.voicesLoaded = true;
                this.initVoice();
            };
            this.synth.onvoiceschanged = onVoicesReady;
            if (typeof this.synth.addEventListener === "function") {
                this.synth.addEventListener("voiceschanged", onVoicesReady);
            }
        }
    }

    /**
     * Kiểm tra nghiêm ngặt: Chỉ chấp nhận giọng có mã ngôn ngữ thực sự là Tiếng Việt ('vi', 'vi-VN', 'vi_VN'...)
     * Tuyệt đối loại bỏ mọi giọng tiếng Anh (David, Zira, Google US English...) hoặc ngoại ngữ khác.
     */
    isTrueVietnameseVoice(v) {
        if (!v || !v.lang) return false;
        const lang = String(v.lang).trim().toLowerCase().replace(/_/g, "-");
        return lang === "vi" || lang.startsWith("vi-");
    }

    /**
     * Kiểm tra xem giọng vi-VN cục bộ có phải giọng Nam hay không (để ưu tiên tuyệt đối giọng Nữ)
     */
    isMaleVietnameseVoice(v) {
        if (!v) return false;
        const combined = (String(v.name || "") + " " + String(v.voiceURI || "")).toLowerCase();
        return (
            combined.includes("namminh") ||
            combined.includes("nam minh") ||
            /\bmicrosoft\s+an\b/.test(combined) ||
            /\bmale\b/.test(combined) ||
            combined.includes("giọng nam") ||
            combined.includes("giong nam")
        );
    }

    /**
     * Chấm điểm ưu tiên giọng Nữ Tiếng Việt tự nhiên:
     * Microsoft HoaiMy -> Google Tiếng Việt -> Linh -> My / Nữ -> các giọng vi-VN khác
     */
    scoreVietnameseVoice(v) {
        const combined = (String(v.name || "") + " " + String(v.voiceURI || "")).toLowerCase();
        let score = 50;

        if (combined.includes("hoaimy") || combined.includes("hoài my") || combined.includes("hoai my")) {
            score += 120;
        } else if (
            combined.includes("google tiếng việt") ||
            combined.includes("google tieng viet") ||
            (combined.includes("google") && (combined.includes("viet") || combined.includes("việt")))
        ) {
            score += 110;
        } else if (/\blinh\b/.test(combined)) {
            score += 100;
        } else if (
            /\bmy\b/.test(combined) ||
            /\bmai\b/.test(combined) ||
            combined.includes("female") ||
            combined.includes("nữ") ||
            combined.includes("nu")
        ) {
            score += 90;
        }

        if (combined.includes("natural") || combined.includes("online") || combined.includes("neural")) {
            score += 20;
        }
        if (v.localService === false) {
            score += 5;
        }
        if (this.isMaleVietnameseVoice(v)) {
            score -= 100;
        }
        return score;
    }

    /**
     * Lấy giọng Tiếng Việt tốt nhất trên trình duyệt.
     * - Nếu đang có mạng (preferFemaleOnline = true) mà máy chỉ có giọng Nam SAPI cũ (như Microsoft An),
     *   trả về null để Tầng 2 phát giọng Nữ Tiếng Việt tự nhiên.
     * - Nếu mất mạng (offline), vẫn tận dụng giọng vi-VN cục bộ sẵn có.
     */
    getVietnameseVoice(preferFemaleOnline = false) {
        if (!this.synth || typeof this.synth.getVoices !== "function") return null;
        const allVoices = this.synth.getVoices() || [];
        if (!allVoices.length) return null;

        if (allVoices.length > 0) {
            this.voicesLoaded = true;
        }

        const viVoices = allVoices.filter(v => this.isTrueVietnameseVoice(v));
        if (!viVoices.length) return null;

        const sorted = [...viVoices].sort((a, b) => this.scoreVietnameseVoice(b) - this.scoreVietnameseVoice(a));
        const best = sorted[0];

        if (preferFemaleOnline && this.isMaleVietnameseVoice(best) && navigator.onLine !== false) {
            return null;
        }
        return best || null;
    }

    initVoice() {
        this.voice = this.getVietnameseVoice(navigator.onLine !== false);
    }

    /**
     * Chờ ngắn (tối đa 220ms) nếu trình duyệt chưa kịp nạp danh sách giọng ở lần bấm đầu tiên
     */
    waitForVoicesReady(timeoutMs = 220) {
        if (!this.synth || typeof this.synth.getVoices !== "function") {
            return Promise.resolve();
        }
        const existing = this.synth.getVoices() || [];
        if (existing.length > 0 || this.voicesLoaded) {
            this.voicesLoaded = true;
            return Promise.resolve();
        }
        return new Promise((resolve) => {
            let done = false;
            const finish = () => {
                if (done) return;
                done = true;
                this.voicesLoaded = true;
                resolve();
            };
            const timer = setTimeout(finish, timeoutMs);
            const handler = () => {
                clearTimeout(timer);
                if (this.synth && typeof this.synth.removeEventListener === "function") {
                    this.synth.removeEventListener("voiceschanged", handler);
                }
                finish();
            };
            if (typeof this.synth.addEventListener === "function") {
                this.synth.addEventListener("voiceschanged", handler);
            } else {
                this.synth.onvoiceschanged = handler;
            }
        });
    }

    /**
     * Đảm bảo thẻ meta no-referrer giúp luồng Audio TTS Tiếng Việt (tl=vi) hoạt động ổn định trên HTTPS GitHub Pages
     */
    ensureNoReferrerMeta() {
        if (typeof document === "undefined" || !document.head) return;
        let meta = document.head.querySelector('meta[name="referrer"]');
        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "referrer";
            meta.content = "no-referrer";
            document.head.appendChild(meta);
        } else if (meta.content !== "no-referrer") {
            meta.content = "no-referrer";
        }
    }

    /**
     * Làm sạch ký hiệu trang trí & chuẩn hóa ngày tháng để giọng đọc Tiếng Việt tự nhiên, truyền cảm
     */
    normalizeTextForSpeech(text) {
        if (!text) return "";
        return String(text)
            .replace(/<[^>]*>/g, " ")
            .replace(/\b0?(\d{1,2})\/0?(\d{1,2})\/(\d{4})\b/g, "ngày $1 tháng $2 năm $3")
            .replace(/\b0?(\d{1,2})\/0?(\d{1,2})\b/g, "ngày $1 tháng $2")
            .replace(/\bÂL\b/g, "Âm lịch")
            .replace(/[•❖★✦♀♂]/g, ", ")
            .replace(/\s*[—–]\s*/g, ", ")
            .replace(/\s+/g, " ")
            .trim();
    }

    /**
     * Chia nhỏ văn bản theo dấu câu (. ! ? : ;) và dấu phẩy (,) đảm bảo MỌI ĐOẠN LUÔN DƯỚI 180 KÝ TỰ (<= 172 ký tự)
     * để nối tiếp mượt mà trên cả Web Speech API lẫn luồng Audio TTS Tiếng Việt (tl=vi).
     */
    splitText(text, maxLen = 172) {
        const clean = this.normalizeTextForSpeech(text);
        if (!clean) return [];

        // Tách theo dấu kết câu trước (không dùng lookbehind để tương thích cả iPad/iPhone đời cũ)
        const rawSentences = clean.match(/[^.!?:;\n]+[.!?:;\n]*/g) || [clean];
        const sentences = rawSentences
            .map(s => s.trim())
            .filter(Boolean);

        const subParts = [];
        for (const sent of sentences) {
            if (sent.length <= maxLen) {
                subParts.push(sent);
                continue;
            }
            // Câu dài trên maxLen -> tách tiếp theo dấu phẩy
            const rawClauses = sent.match(/[^,]+,?/g) || [sent];
            const clauses = rawClauses
                .map(c => c.trim())
                .filter(Boolean);

            for (const clause of clauses) {
                if (clause.length <= maxLen) {
                    subParts.push(clause);
                } else {
                    // Mệnh đề không dấu phẩy vẫn dài -> cắt an toàn theo khoảng trắng từ ngữ
                    let rest = clause;
                    while (rest.length > maxLen) {
                        let cut = rest.lastIndexOf(" ", maxLen);
                        if (cut <= 20) cut = maxLen;
                        subParts.push(rest.slice(0, cut).trim());
                        rest = rest.slice(cut).trim();
                    }
                    if (rest) subParts.push(rest);
                }
            }
        }

        // Gom các câu quá ngắn liền nhau nhưng giữ tổng độ dài mỗi đoạn luôn <= maxLen (< 180 ký tự)
        const out = [];
        let buf = "";
        for (const part of subParts) {
            if (!buf) {
                buf = part;
            } else if ((buf.length + 1 + part.length) <= maxLen) {
                buf = buf + " " + part;
            } else {
                out.push(buf);
                buf = part;
            }
        }
        if (buf) out.push(buf);

        return out;
    }

    /**
     * Danh sách các điểm cuối luồng Audio giọng Nữ Tiếng Việt (tl=vi) có dự phòng tự động
     */
    buildVietnameseAudioUrls(chunkText) {
        const q = encodeURIComponent(chunkText);
        const slowFlag = this.rate <= 0.8 ? "0.3" : "1";
        return [
            `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=vi&ttsspeed=${slowFlag}&q=${q}`,
            `https://clients5.google.com/translate_tts?ie=UTF-8&client=dict-chrome-ex&tl=vi&q=${q}`,
            `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&ttsspeed=${slowFlag}&q=${q}`
        ];
    }

    applyAudioRate(audioEl) {
        if (!audioEl) return;
        const effectiveRate = Math.max(0.5, Math.min(2.0, Number(this.rate) || 0.95));
        try {
            if ("preservesPitch" in audioEl) audioEl.preservesPitch = true;
            if ("mozPreservesPitch" in audioEl) audioEl.mozPreservesPitch = true;
            if ("webkitPreservesPitch" in audioEl) audioEl.webkitPreservesPitch = true;
            audioEl.defaultPlaybackRate = effectiveRate;
            audioEl.playbackRate = effectiveRate;
        } catch (e) {}
    }

    cleanupAudioElement(audioEl) {
        if (!audioEl) return;
        try {
            audioEl.onended = null;
            audioEl.onerror = null;
            audioEl.onplay = null;
            audioEl.onloadedmetadata = null;
            audioEl.pause();
            audioEl.removeAttribute("src");
            audioEl.load();
        } catch (e) {}
    }

    preloadNextAudioChunk(nextIdx, sid) {
        if (sid !== this.sessionId || !this.isPlaying || this.mode !== "audio") return;
        if (nextIdx >= this.chunks.length || this.nextAudioIndex === nextIdx) return;

        this.cleanupAudioElement(this.nextAudio);
        const urls = this.buildVietnameseAudioUrls(this.chunks[nextIdx]);
        const url = urls[this.preferredEndpointIdx] || urls[0];

        const pre = new Audio();
        pre.preload = "auto";
        pre.src = url;
        this.applyAudioRate(pre);
        try { pre.load(); } catch (e) {}

        this.nextAudio = pre;
        this.nextAudioIndex = nextIdx;
    }

    async speak(title, fullText) {
        this.ensureNoReferrerMeta();
        this.stop(false);

        const sid = ++this.sessionId;
        this.currentTitle = title || "Đang đọc Gia Phả Họ Trần Việt Nam";
        this.chunks = this.splitText(fullText, 172);
        this.chunkIndex = 0;
        if (!this.chunks.length) return;

        this.isPlaying = true;
        this.isPaused = false;
        this.showFloatingBar();

        // Quét giọng trình duyệt (chờ tối đa 220ms nếu danh sách giọng chưa nạp kịp)
        await this.waitForVoicesReady(220);
        if (sid !== this.sessionId || !this.isPlaying) return;

        const viVoice = this.getVietnameseVoice(navigator.onLine !== false);
        if (viVoice && this.synth) {
            // TẦNG 1: Có sẵn giọng Nữ Tiếng Việt chuẩn trên trình duyệt (VD: Microsoft HoaiMy, Google Tiếng Việt, Linh)
            this.mode = "synth";
            this.voice = viVoice;
            this.speakNextSynthChunk(sid);
        } else {
            // TẦNG 2: Trình duyệt thiếu giọng Nữ vi-VN cục bộ (như Chrome trên Windows) -> Phát luồng Audio giọng Nữ Tiếng Việt (tl=vi)
            if (navigator.onLine === false) {
                // Nếu hoàn toàn ngoại tuyến, thử kiểm tra lần cuối xem có giọng vi-VN cục bộ bất kỳ nào không
                const anyOfflineVi = this.getVietnameseVoice(false);
                if (anyOfflineVi && this.synth) {
                    this.mode = "synth";
                    this.voice = anyOfflineVi;
                    this.speakNextSynthChunk(sid);
                    return;
                }
                this.stop(true);
                if (window.showToast) {
                    window.showToast("Thiết bị đang ngoại tuyến và trình duyệt chưa có giọng Tiếng Việt cục bộ. Hãy kết nối mạng hoặc mở trên Microsoft Edge để nghe giọng nữ Tiếng Việt.", "warning");
                }
                return;
            }
            this.mode = "audio";
            this.voice = null;
            this.playNextAudioChunk(sid, 0);
        }
    }

    /**
     * TẦNG 1: Đọc bằng giọng Tiếng Việt bản địa của trình duyệt (tuyệt đối khóa cứng voice vi-VN)
     */
    speakNextSynthChunk(sid) {
        if (sid !== this.sessionId || !this.isPlaying) return;
        if (this.chunkIndex >= this.chunks.length) {
            this.finishPlayback();
            return;
        }

        const viVoice = this.getVietnameseVoice(navigator.onLine !== false) || this.voice || this.getVietnameseVoice(false);
        if (!viVoice || !this.synth) {
            // Nếu giọng cục bộ bất ngờ không khả dụng -> chuyển mượt sang Tầng 2 Audio Tiếng Việt
            if (navigator.onLine !== false) {
                this.mode = "audio";
                this.playNextAudioChunk(sid, 0);
            } else {
                this.stop(true);
            }
            return;
        }

        this.voice = viVoice;
        const utter = new SpeechSynthesisUtterance(this.chunks[this.chunkIndex]);
        utter.voice = viVoice;
        utter.lang = viVoice.lang || "vi-VN";
        utter.rate = this.rate;
        utter.pitch = 1.0;

        utter.onend = () => {
            if (sid !== this.sessionId || !this.isPlaying || this.isPaused) return;
            this.chunkIndex++;
            this.speakNextSynthChunk(sid);
        };

        utter.onerror = (ev) => {
            if (sid !== this.sessionId || !this.isPlaying) return;
            const errType = ev && ev.error ? String(ev.error) : "";
            if (errType === "canceled" || errType === "interrupted") return;

            // Nếu lỗi phát giọng cục bộ và đang có mạng -> chuyển sang Tầng 2 Audio giọng nữ Tiếng Việt ngay tại đoạn hiện tại
            if (navigator.onLine !== false) {
                try { this.synth.cancel(); } catch (e) {}
                this.mode = "audio";
                this.playNextAudioChunk(sid, 0);
                return;
            }
            if (!this.isPaused) {
                this.chunkIndex++;
                this.speakNextSynthChunk(sid);
            }
        };

        this.synth.speak(utter);
        this.updateFloatingBar();
    }

    /**
     * TẦNG 2: Phát luồng Audio giọng Nữ Tiếng Việt chuẩn (tl=vi), tự nạp trước đoạn kế tiếp để nối câu mượt mà
     */
    playNextAudioChunk(sid, attemptOffset = 0) {
        if (sid !== this.sessionId || !this.isPlaying) return;
        if (this.chunkIndex >= this.chunks.length) {
            this.finishPlayback();
            return;
        }

        const textChunk = this.chunks[this.chunkIndex];
        const urls = this.buildVietnameseAudioUrls(textChunk);
        if (attemptOffset >= urls.length) {
            // Nếu đoạn hiện tại lỗi mạng ở cả 3 máy chủ dự phòng: thử qua đoạn kế hoặc báo kiểm tra mạng
            if (navigator.onLine === false) {
                this.stop(true);
                if (window.showToast) {
                    window.showToast("Mất kết nối mạng khi đang tải giọng đọc Tiếng Việt.", "warning");
                }
                return;
            }
            this.chunkIndex++;
            if (this.chunkIndex < this.chunks.length) {
                this.playNextAudioChunk(sid, 0);
            } else {
                this.finishPlayback();
            }
            return;
        }

        const endpointIdx = (this.preferredEndpointIdx + attemptOffset) % urls.length;
        const targetUrl = urls[endpointIdx];

        this.cleanupAudioElement(this.currentAudio);

        let audio;
        if (attemptOffset === 0 && this.nextAudio && this.nextAudioIndex === this.chunkIndex) {
            audio = this.nextAudio;
            this.nextAudio = null;
            this.nextAudioIndex = -1;
        } else {
            audio = new Audio();
            audio.preload = "auto";
            audio.src = targetUrl;
        }

        this.currentAudio = audio;
        this.applyAudioRate(audio);

        audio.onloadedmetadata = () => {
            if (sid !== this.sessionId) return;
            this.applyAudioRate(audio);
        };

        audio.onplay = () => {
            if (sid !== this.sessionId) return;
            this.preferredEndpointIdx = endpointIdx;
            this.applyAudioRate(audio);
            this.preloadNextAudioChunk(this.chunkIndex + 1, sid);
            this.updateFloatingBar();
        };

        audio.onended = () => {
            if (sid !== this.sessionId || !this.isPlaying || this.isPaused) return;
            this.chunkIndex++;
            this.playNextAudioChunk(sid, 0);
        };

        audio.onerror = () => {
            if (sid !== this.sessionId || !this.isPlaying) return;
            this.playNextAudioChunk(sid, attemptOffset + 1);
        };

        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch((err) => {
                if (sid !== this.sessionId || !this.isPlaying || this.isPaused) return;
                if (err && err.name === "NotAllowedError") {
                    this.isPaused = true;
                    this.updateFloatingBar();
                    if (window.showToast) {
                        window.showToast("Hãy bấm '▶️ Tiếp Tục' để cho phép trình duyệt phát âm thanh Tiếng Việt.", "info");
                    }
                    return;
                }
                this.playNextAudioChunk(sid, attemptOffset + 1);
            });
        }

        this.updateFloatingBar();
    }

    finishPlayback() {
        this.cleanupAudioElement(this.currentAudio);
        this.cleanupAudioElement(this.nextAudio);
        this.currentAudio = null;
        this.nextAudio = null;
        this.nextAudioIndex = -1;
        this.isPlaying = false;
        this.isPaused = false;
        this.hideFloatingBar();
    }

    pause() {
        if (!this.isPlaying || this.isPaused) return;
        if (this.mode === "audio") {
            if (this.currentAudio) {
                try { this.currentAudio.pause(); } catch (e) {}
            }
        } else if (this.synth) {
            try { this.synth.pause(); } catch (e) {}
        }
        this.isPaused = true;
        this.updateFloatingBar();
    }

    resume() {
        if (!this.isPlaying || !this.isPaused) return;
        this.isPaused = false;

        if (this.mode === "audio") {
            if (this.currentAudio) {
                this.applyAudioRate(this.currentAudio);
                const p = this.currentAudio.play();
                if (p && typeof p.catch === "function") {
                    const sid = this.sessionId;
                    p.catch(() => this.playNextAudioChunk(sid, 0));
                }
            } else {
                this.playNextAudioChunk(this.sessionId, 0);
            }
        } else if (this.synth) {
            try { this.synth.resume(); } catch (e) {}
            // Phòng trường hợp giọng trực tuyến của trình duyệt tự ngắt khi tạm dừng lâu
            setTimeout(() => {
                if (this.isPlaying && !this.isPaused && this.mode === "synth" && this.synth && !this.synth.speaking) {
                    this.speakNextSynthChunk(this.sessionId);
                }
            }, 150);
        }
        this.updateFloatingBar();
    }

    togglePause() {
        if (!this.isPlaying) {
            if (window.showToast) {
                window.showToast("Chưa có bài đọc nào đang phát. Hãy bấm 'Nghe Đọc Bia Ký / Tiểu Sử' trước.", "info");
            }
            return;
        }
        if (this.isPaused) this.resume();
        else this.pause();
    }

    stop(hideBar = true) {
        this.sessionId++;
        if (this.synth) {
            try { this.synth.cancel(); } catch (e) {}
        }
        this.cleanupAudioElement(this.currentAudio);
        this.cleanupAudioElement(this.nextAudio);
        this.currentAudio = null;
        this.nextAudio = null;
        this.nextAudioIndex = -1;

        this.isPlaying = false;
        this.isPaused = false;
        this.chunks = [];
        this.chunkIndex = 0;
        if (hideBar) this.hideFloatingBar();
    }

    syncSpeedButtonsUI() {
        const isSlow = this.rate <= 0.8;
        const isNormal = this.rate > 0.8 && this.rate < 1.15;
        const isFast = this.rate >= 1.15;

        document.querySelectorAll(".btn-tts-speed").forEach((b) => {
            const txt = (b.textContent || "").trim().toLowerCase();
            const match =
                (txt.includes("chậm") && isSlow) ||
                (txt.includes("vừa") && isNormal) ||
                (txt.includes("nhanh") && isFast);
            b.classList.toggle("active", match);
        });

        document.querySelectorAll(".tts-speed-pill").forEach((b) => {
            const r = parseFloat(b.dataset.rate || "0.95");
            const match =
                (r <= 0.8 && isSlow) ||
                (r > 0.8 && r < 1.15 && isNormal) ||
                (r >= 1.15 && isFast);
            b.classList.toggle("active", match);
        });
    }

    setRate(newRate, btnEl = null) {
        this.rate = Number(newRate) || 0.95;
        if (btnEl && btnEl.parentElement) {
            btnEl.parentElement.querySelectorAll(".btn-tts-speed, .tts-speed-pill").forEach(b => b.classList.remove("active"));
            btnEl.classList.add("active");
        }
        this.syncSpeedButtonsUI();

        if (!this.isPlaying) {
            this.updateFloatingBar();
            return;
        }

        if (this.mode === "audio") {
            // Với luồng Audio Tiếng Việt: cập nhật tốc độ trực tiếp ngay lập tức mà không cần ngắt câu đang đọc!
            this.applyAudioRate(this.currentAudio);
            this.applyAudioRate(this.nextAudio);
            this.updateFloatingBar();
        } else if (this.synth) {
            const sid = ++this.sessionId;
            try { this.synth.cancel(); } catch (e) {}
            this.isPaused = false;
            this.speakNextSynthChunk(sid);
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
                this.setRate(parseFloat(btn.dataset.rate), btn);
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
        this.syncSpeedButtonsUI();
    }

    hideFloatingBar() {
        const bar = document.getElementById("tts-floating-bar");
        if (bar) bar.style.display = "none";
    }

    speakMember(memberId) {
        if (!window.familyDataManager) return;
        const dm = window.familyDataManager;
        const m = dm.getMemberById(memberId);
        if (!m) return;

        const isPrivate = dm.shouldHideLivingDetails(m);
        const parent = m.parent_id ? dm.getMemberById(m.parent_id) : null;
        const children = dm.getChildren(m.id);

        if (m.con_song && isPrivate) {
            // Cấp 1 (Khách hoặc ngoài phạm vi Cành): Chỉ đọc Họ tên, Đời, Thứ bậc, Cha/Mẹ, Vợ/Chồng (và các con nếu có) — tuyệt đối không đọc ngày sinh, SĐT, địa chỉ
            let script = `Kính đọc thông tin thành viên trong Gia Phả Họ Trần Việt Nam. `;
            script += `Họ và tên: ${m.ho_ten}. `;
            script += `Thuộc Đời thứ ${m.doi_thu}, ${m.chi_nhanh}. `;
            if (m.ten_hieu) script += `Thứ bậc: ${m.ten_hieu}. `;
            if (parent) script += `Con của ${parent.ho_ten}. `;
            const cleanSpouse = dm.sanitizeLivingText(m.vo_chong);
            if (cleanSpouse && cleanSpouse !== "Đã lập gia đình") {
                script += `Phối ngẫu: ${cleanSpouse}. `;
            }
            if (children.length > 0) {
                script += `Các con gồm ${children.length} người: ${children.map(c => c.ho_ten).join(", ")}.`;
            }
            this.speak(`Bia ký: ${m.ho_ten} (Đời thứ ${m.doi_thu})`, script);
            return;
        }

        let script = `Kính đọc Bia ký tiểu sử và hành trạng trong Gia Phả Họ Trần Việt Nam. `;
        script += `Họ và tên: ${m.ho_ten}. `;
        if (m.ten_hieu) script += `Tự hiệu và thứ bậc: ${m.ten_hieu}. `;
        script += `Thuộc Đời thứ ${m.doi_thu}, ${m.chi_nhanh}. Giới tính: ${m.gioi_tinh}. `;
        if (parent) script += `Là hậu duệ trực hệ của ${parent.ho_ten}. `;
        if (m.danh_hieu) script += `Danh hiệu: ${m.danh_hieu}. `;
        if (m.con_song) {
            if (m.ngay_sinh) script += `Ngày tháng năm sinh: ${m.ngay_sinh}. `;
        } else {
            script += `Năm sinh: ${m.ngay_sinh || "Đang cập nhật"}. Tình trạng: Tiền nhân đã khuất. `;
            if (m.ngay_mat_am) {
                script += `Ngày kỵ nhật âm lịch: ${m.ngay_mat_am}. `;
            }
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
                `Lời Tựa Gia Phả Họ Trần Việt Nam — Hào Khí Đông A & Chi Họ Trần Lãng Nam.
                Cây có cội mới trổ cành xanh lá, nước có nguồn mới biển rộng sông sâu. Người sinh ra trên cõi đời nhờ ân đức cao dày của Tiên Tổ mà nên hình nên vóc, lập thân dựng nghiệp.
                Đại Tộc Họ Trần Việt Nam khởi phát từ Đức Thủy Tổ Trần Kinh nơi đất thiêng Tức Mặc, Thiên Trường, Nam Định và Thái Đường, Long Hưng, dựng nên vương triều Đông A lừng lẫy một trăm bảy mươi lăm năm, ba lần đại phá quân Nguyên Mông bảo toàn non sông Đại Việt.
                Nối liền huyết mạch từ Thái Tổ Trần Thừa, An Sinh Vương Trần Liễu, Cụ Tổ Trần Trí và Cụ Quốc Hiển về khai khẩn đất bãi phù sa Cồn Cả — Lãng Nam, Chi Họ Trần Lãng Nam trải suốt hai mươi tư thế hệ luôn rạng ngời hiếu đễ, cần cù và khoa bảng.
                Bộ Gia Phả Số này do hậu duệ Đời hai mươi ba Trần Văn Thuần khởi xướng và số hóa, nguyện làm cầu nối tâm linh gắn kết muôn đời con cháu Họ Trần Việt Nam hướng về nguồn cội, lưu truyền vạn thế.`
            );
        } else if (sectionKey === "khoinguyen") {
            this.speak(
                "Khởi Nguyên Đại Tộc Họ Trần Việt Nam",
                `Khởi nguyên Đại Tộc Họ Trần Việt Nam và Chi Họ Trần Lãng Nam.
                Từ Đức Thủy Tổ Trần Kinh Đời thứ nhất tại Tức Mặc, truyền qua Cụ Trần Hấp, Cụ Trần Lý, Thái Tổ Trần Thừa đến các vị Hoàng đế anh minh Trần Thái Tông, Trần Thánh Tông, Phật Hoàng Trần Nhân Tông, cùng Quốc công Tiết chế Hưng Đạo Đại Vương Trần Quốc Tuấn.
                Nhánh Chi Họ Trần Lãng Nam nối trực hệ từ An Sinh Vương Trần Liễu Đời năm, qua Cụ Trần Trí Đời sáu, Cụ Trần Quốc Hiển Đời bảy dời về vùng bãi bồi Trực Ninh, Nam Định năm một nghìn ba trăm tám mươi mốt, truyền qua Cụ Ông Quyền Tự Đời mười chín, Cụ Chí Hòa Trần Văn Hòa Đời hai mươi cùng ba cành Ông Long, Ông Thịnh, Ông Vượng tới thế hệ Đời hai mươi tư ngày nay.`
            );
        } else if (sectionKey === "tocuoc") {
            this.speak(
                "Tộc Ước Đại Tộc Họ Trần Việt Nam",
                `Tộc Ước và Gia Huấn Họ Trần Việt Nam.
                Điều một: Thờ kính Tổ tiên, giữ trọn đạo Hiếu; hằng năm hướng về ngày Kỵ Thủy Tổ mười tám tháng Giêng, Đại lễ Đức Thánh Trần hai mươi tháng Tám và ngày Kỵ Tổ Chi Họ Trần Lãng Nam rằm tháng Năm âm lịch.
                Điều hai: Thượng hòa hạ mục, đoàn kết tôn tộc như lời di huấn của Hưng Đạo Đại Vương, anh em một nhà đồng lòng đùm bọc lẫn nhau.
                Điều ba: Chăm lo khuyến học khuyến tài, rèn luyện đạo đức, chí khí tự cường Đông A, phụng sự Tổ quốc và làm rạng danh tiên tổ.
                Điều bốn: Gìn giữ Từ Đường, bảo vệ lăng mộ tổ tiên và thường xuyên bồi đắp Gia Phả Số đầy đủ, chuẩn xác lưu truyền muôn đời sau.`
            );
        } else if (sectionKey === "vankhan") {
            this.speak(
                "Văn Khấn Giỗ Tổ Họ Trần Việt Nam",
                `Văn khấn Giỗ Tổ Đại Tộc Họ Trần Việt Nam và Chi Họ Trần Lãng Nam.
                Nam mô A Di Đà Phật! Con kính lạy chín phương Trời, mười phương Chư Phật. Con kính lạy Hoàng Thiên Hậu Thổ chư vị Tôn thần.
                Con kính lạy Đức Thủy Tổ Họ Trần Việt Nam Trần Tự Kinh, Thái Tổ Chiêu Đức Hoàng Đế Trần Thừa, Quốc Công Tiết Chế Hưng Đạo Đại Vương Trần Quốc Tuấn, Đức Phật Hoàng Trần Nhân Tông cùng chư vị Tiên Đế, Vương Hầu Tôn Thất Triều Trần.
                Con kính lạy Cụ Tổ Trần Trí, Cụ Khởi Tổ Trần Quốc Hiển, Cụ Ông Quyền Tự, Cụ Tổ Chí Hòa Trần Văn Hòa cùng liệt vị Cao Tằng Tổ Khảo, Cao Tằng Tổ Tỷ Chi Họ Trần Lãng Nam.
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
