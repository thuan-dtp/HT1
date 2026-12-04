/**
 * HỆ THỐNG ĐĂNG NHẬP, PHÂN QUYỀN THEO CHI & NHẬT KÝ GIÁM SÁT — GIA PHẢ HỌ TRẦN VIỆT NAM
 * - Tài khoản Tổng Quản Trị mặc định:
 *   + Họ tên: Trần Văn Thuần (Tổng Quản Trị)
 *   + Tên đăng nhập: 0977181611 (hoặc TranVanThuan)
 *   + Mật khẩu mặc định: T101981 (SHA-256: 0f7acb77fb0f161070758c4c3eb3780f2ad8199e48338abd9c0521fef9b8151b)
 * - Phân quyền Người phụ trách Chi: Đăng nhập bằng Số điện thoại + Mật khẩu, tự động khóa đúng Chi phụ trách
 * - Nhật ký giám sát toàn bộ thay đổi: Tự động ghi Thời gian, Người thực hiện, Hành động (Thêm/Sửa/Xóa),
 *   Chi nào và Tên thành viên bị tác động vào localStorage để Tổng Quản Trị kiểm soát 100%.
 */

class HoTranAuthManager {
    constructor() {
        this.STORAGE_KEY = "hotran_vn2111_auth_accounts_v2";
        this.AUDIT_LOG_KEY = "hotran_vn2111_audit_logs_v2";
        this.SESSION_KEY = "hotran_vn2111_auth_session_v2";
        this.currentSession = null;
        this.initialized = false;

        // SHA-256("T101981")
        this.DEFAULT_ADMIN_HASH = "0f7acb77fb0f161070758c4c3eb3780f2ad8199e48338abd9c0521fef9b8151b";

        this.DEFAULT_ACCOUNTS = [
            {
                id: "admin_tong_quan",
                holder: "Trần Văn Thuần (Tổng Quản Trị)",
                username: "0977181611",
                aliases: ["0977181611", "tranvanthuan"],
                role: "tong_quan",
                role_title: "Trần Văn Thuần (Tổng Quản Trị)",
                scope_branch: "Tất cả",
                pin_hash: this.DEFAULT_ADMIN_HASH,
                is_default_pin: true,
                created_at: "2026-11-21T00:00:00.000Z",
                status: "active"
            }
        ];
    }

    /**
     * Chuẩn hóa tên đăng nhập / số điện thoại (bỏ khoảng trắng, dấu chấm, gạch ngang, dấu tiếng Việt, viết thường)
     * Giúp bà con gõ "0977.181.611", "0977 181 611", "TranVanThuan" hay "tranvanthuan" đều nhận chính xác.
     */
    normalizeUsername(raw) {
        if (!raw) return "";
        return String(raw)
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/[\s.\-_]/g, "");
    }

    formatPhoneDisplay(raw) {
        return String(raw || "").trim().replace(/[\s.\-_]/g, "");
    }

    async init() {
        if (this.initialized) return;

        let accounts = null;
        try {
            const rawLocal = localStorage.getItem(this.STORAGE_KEY);
            if (rawLocal) {
                const parsed = JSON.parse(rawLocal);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    accounts = parsed;
                }
            }
        } catch (e) {
            accounts = null;
        }

        if (!accounts && window.IDBStorage) {
            try {
                await window.IDBStorage.open();
                const saved = await window.IDBStorage.getSetting(this.STORAGE_KEY, null);
                if (Array.isArray(saved) && saved.length > 0) {
                    accounts = saved;
                }
            } catch (e) {
                accounts = null;
            }
        }

        if (!accounts || !accounts.some(a => a.id === "admin_tong_quan")) {
            const merged = JSON.parse(JSON.stringify(this.DEFAULT_ACCOUNTS));
            if (Array.isArray(accounts)) {
                accounts.forEach(a => {
                    if (a && a.id !== "admin_tong_quan") merged.push(a);
                });
            }
            accounts = merged;
            await this.saveAllAccounts(accounts);
        } else {
            // Đảm bảo tài khoản Tổng Quản Trị luôn giữ đủ tên hiển thị & alias chuẩn, đồng thời chuẩn hóa chính tả Lãng Nam cho các tài khoản Chi cũ
            const oldLegacyLower = "L\u00E0ng Nam";
            const oldLegacyUpper = "L\u00C0NG NAM";
            let changedAcc = false;
            accounts.forEach(a => {
                if (!a) return;
                if (typeof a.scope_branch === "string" && (a.scope_branch.includes(oldLegacyLower) || a.scope_branch.includes(oldLegacyUpper))) {
                    a.scope_branch = a.scope_branch.split(oldLegacyLower).join("Lãng Nam").split(oldLegacyUpper).join("LÃNG NAM");
                    changedAcc = true;
                }
                if (typeof a.role_title === "string" && (a.role_title.includes(oldLegacyLower) || a.role_title.includes(oldLegacyUpper))) {
                    a.role_title = a.role_title.split(oldLegacyLower).join("Lãng Nam").split(oldLegacyUpper).join("LÃNG NAM");
                    changedAcc = true;
                }
            });
            const adminAcc = accounts.find(a => a.id === "admin_tong_quan");
            if (adminAcc) {
                adminAcc.holder = "Trần Văn Thuần (Tổng Quản Trị)";
                adminAcc.role_title = "Trần Văn Thuần (Tổng Quản Trị)";
                adminAcc.username = "0977181611";
                adminAcc.aliases = ["0977181611", "tranvanthuan"];
                adminAcc.scope_branch = "Tất cả";
                adminAcc.status = "active";
                changedAcc = true;
            }
            if (changedAcc) {
                await this.saveAllAccounts(accounts);
            }
        }

        // Khôi phục phiên đăng nhập
        const rawSession = sessionStorage.getItem(this.SESSION_KEY) || localStorage.getItem(this.SESSION_KEY);
        if (rawSession) {
            try {
                const parsedSession = JSON.parse(rawSession);
                const liveAcc = accounts.find(a => a.id === parsedSession.id);
                if (liveAcc && liveAcc.status === "active") {
                    this.currentSession = {
                        id: liveAcc.id,
                        holder: liveAcc.holder,
                        username: liveAcc.username,
                        role: liveAcc.role,
                        role_title: liveAcc.role_title,
                        scope_branch: liveAcc.scope_branch || "Tất cả",
                        allowed_root_id: liveAcc.allowed_root_id || liveAcc.allowedRootId || null,
                        allowed_root_name: liveAcc.allowed_root_name || "",
                        logged_in_at: parsedSession.logged_in_at || new Date().toISOString()
                    };
                } else {
                    this.clearSessionStorage();
                }
            } catch (e) {
                this.clearSessionStorage();
            }
        }

        this.initialized = true;
    }

    clearSessionStorage() {
        this.currentSession = null;
        try { sessionStorage.removeItem(this.SESSION_KEY); } catch (e) {}
        try { localStorage.removeItem(this.SESSION_KEY); } catch (e) {}
    }

    async sha256(text) {
        const str = String(text === null || text === undefined ? "" : text);
        if (window.crypto && window.crypto.subtle) {
            try {
                const msgBuffer = new TextEncoder().encode(str);
                const hashBuffer = await window.crypto.subtle.digest("SHA-256", msgBuffer);
                return Array.from(new Uint8Array(hashBuffer))
                    .map(b => b.toString(16).padStart(2, "0"))
                    .join("");
            } catch (e) {
                // Fallback bên dưới khi mở trực tiếp bằng file://
            }
        }
        return this.sha256Fallback(str);
    }

    sha256Fallback(ascii) {
        const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
        const mathPow = Math.pow;
        const maxWord = mathPow(2, 32);
        let result = "";
        const words = [];
        const utf8 = unescape(encodeURIComponent(ascii));
        const asciiBitLength = utf8.length * 8;
        const hash = [];
        const k = [];
        let primeCounter = 0;
        const isComposite = {};

        for (let candidate = 2; primeCounter < 64; candidate++) {
            if (!isComposite[candidate]) {
                for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
                hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
                k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
            }
        }

        let padded = utf8 + "\x80";
        while ((padded.length % 64) - 56) padded += "\x00";
        for (let i = 0; i < padded.length; i++) {
            const j = padded.charCodeAt(i);
            words[i >> 2] |= j << (((3 - i) % 4) * 8);
        }
        words[words.length] = (asciiBitLength / maxWord) | 0;
        words[words.length] = asciiBitLength;

        for (let j = 0; j < words.length;) {
            const w = words.slice(j, (j += 16));
            const oldHash = hash.slice(0, 8);
            for (let i = 0; i < 64; i++) {
                const w15 = w[i - 15], w2 = w[i - 2];
                const a = hash[0], e = hash[4];
                const temp1 =
                    hash[7] +
                    (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
                    ((e & hash[5]) ^ (~e & hash[6])) +
                    k[i] +
                    (w[i] =
                        i < 16
                            ? w[i]
                            : (w[i - 16] +
                                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                                  w[i - 7] +
                                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                              0);
                const temp2 =
                    (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
                    ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
                hash.unshift((temp1 + temp2) | 0);
                hash[4] = (hash[4] + temp1) | 0;
            }
            for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
        }
        for (let i = 0; i < 8; i++) {
            for (let j = 3; j + 1; j--) {
                const b = (hash[i] >> (j * 8)) & 255;
                result += (b < 16 ? "0" : "") + b.toString(16);
            }
        }
        return result;
    }

    async hashPassword(pw) {
        return await this.sha256(String(pw || "").trim());
    }

    async getAllAccounts() {
        await this.init();
        try {
            const raw = localStorage.getItem(this.STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length) return parsed;
            }
        } catch (e) {}
        if (window.IDBStorage) {
            const list = await window.IDBStorage.getSetting(this.STORAGE_KEY, this.DEFAULT_ACCOUNTS);
            if (Array.isArray(list) && list.length) return list;
        }
        return JSON.parse(JSON.stringify(this.DEFAULT_ACCOUNTS));
    }

    async saveAllAccounts(accounts) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(accounts));
        } catch (e) {}
        if (window.IDBStorage) {
            try {
                await window.IDBStorage.setSetting(this.STORAGE_KEY, accounts);
            } catch (e) {}
        }
    }

    /**
     * Đăng nhập bằng Số điện thoại / Tên đăng nhập + Mật khẩu
     */
    async login(usernameInput, passwordInput) {
        await this.init();
        const uNorm = this.normalizeUsername(usernameInput);
        const cleanPw = String(passwordInput || "").trim();

        if (!uNorm) {
            return { success: false, message: "Vui lòng nhập Số điện thoại hoặc Tên đăng nhập!" };
        }
        if (!cleanPw) {
            return { success: false, message: "Vui lòng nhập Mật khẩu!" };
        }

        const accounts = await this.getAllAccounts();
        const acc = accounts.find(a => {
            const accUserNorm = this.normalizeUsername(a.username);
            const aliasMatch = Array.isArray(a.aliases) && a.aliases.some(al => this.normalizeUsername(al) === uNorm);
            return accUserNorm === uNorm || aliasMatch;
        });

        if (!acc) {
            return { success: false, message: "Số điện thoại / Tên đăng nhập chưa được cấp quyền!" };
        }

        if (acc.status === "revoked") {
            return { success: false, message: "Tài khoản này đã bị Tổng Quản Trị thu hồi quyền truy cập!" };
        }

        const inputHash = await this.hashPassword(cleanPw);
        if (acc.pin_hash !== inputHash) {
            return { success: false, message: "Mật khẩu chưa đúng! Bác/Anh/Chị bấm nút 'Hiện chữ' để kiểm tra lại nhé." };
        }

        this.currentSession = {
            id: acc.id,
            holder: acc.holder,
            username: acc.username,
            role: acc.role,
            role_title: acc.role_title,
            scope_branch: acc.scope_branch || "Tất cả",
            allowed_root_id: acc.allowed_root_id || acc.allowedRootId || null,
            allowed_root_name: acc.allowed_root_name || "",
            logged_in_at: new Date().toISOString()
        };

        const sessionStr = JSON.stringify(this.currentSession);
        try { sessionStorage.setItem(this.SESSION_KEY, sessionStr); } catch (e) {}
        try { localStorage.setItem(this.SESSION_KEY, sessionStr); } catch (e) {}

        await this.logAudit({
            action: "Đăng nhập",
            branch: this.currentSession.scope_branch,
            target: this.currentSession.holder,
            details: `Đăng nhập bằng tài khoản ${acc.username}`
        });

        return { success: true, account: this.currentSession };
    }

    logout() {
        if (this.currentSession) {
            this.logAudit({
                action: "Đăng xuất",
                branch: this.currentSession.scope_branch,
                target: this.currentSession.holder,
                details: "Đăng xuất khỏi trang quản trị"
            });
        }
        this.clearSessionStorage();
    }

    getCurrentSession() {
        return this.currentSession;
    }

    isLoggedIn() {
        return !!this.currentSession;
    }

    isTongQuan() {
        return !!(
            this.currentSession &&
            (this.currentSession.role === "tong_quan" || this.currentSession.role === "super_admin")
        );
    }

    /**
     * PHÂN QUYỀN BẢO MẬT 3 CẤP CHO NGƯỜI CÒN SỐNG (Ngày sinh, SĐT, Địa chỉ):
     * - Người đã khuất (con_song === false): Luôn hiển thị công khai 100% cho mọi người tri ân.
     * - Cấp 1 (Khách chưa đăng nhập): Ẩn hoàn toàn ngày/tháng/năm sinh, SĐT, địa chỉ của mọi người còn sống.
     * - Cấp 2 (Tài khoản Cành / Quản trị Cành): Duyệt cây từ allowed_root_id xuống toàn bộ hậu duệ (con, cháu, chắt, chút)
     *   để hiển thị đầy đủ ngày sinh trong Cành được giao; các Cành khác vẫn ẩn bảo mật.
     * - Cấp 3 (Tổng Quản Trị 0977181611): Xem đầy đủ toàn bộ mọi đời, mọi chi, mọi cành.
     */
    canViewLivingMemberPrivateInfo(member) {
        if (!member) return false;
        if (!member.con_song) return true;
        if (window.isPrivacyMode) return false;
        if (!this.currentSession) return false;
        if (this.isTongQuan()) return true;

        const rootId = this.currentSession.allowed_root_id || this.currentSession.allowedRootId || "";
        if (rootId) {
            if (window.familyDataManager && typeof window.familyDataManager.isDescendantOrSelf === "function") {
                return window.familyDataManager.isDescendantOrSelf(member.id, rootId);
            }
            return member.id === rootId;
        }

        if (this.currentSession.scope_branch === "Tất cả") return true;
        return this.canManageBranch(member.chi_nhanh);
    }

    /**
     * Kiểm tra tài khoản hiện tại có quyền thao tác trên Chi/Nhánh này không
     */
    canManageBranch(branchName) {
        if (!this.currentSession) return false;
        if (this.isTongQuan() || this.currentSession.scope_branch === "Tất cả") return true;
        const scope = String(this.currentSession.scope_branch || "");
        const target = String(branchName || "");
        if (!target) return false;
        if (target === scope) return true;
        if (window.familyDataManager && typeof window.familyDataManager.isMemberInBranch === "function") {
            return window.familyDataManager.isMemberInBranch({ chi_nhanh: target, doi_thu: 99 }, scope);
        }
        return target.includes(scope);
    }

    canManageMember(member) {
        if (!member || !this.currentSession) return false;
        if (this.isTongQuan()) return true;
        const rootId = this.currentSession.allowed_root_id || this.currentSession.allowedRootId || "";
        if (rootId) {
            if (window.familyDataManager && typeof window.familyDataManager.isDescendantOrSelf === "function") {
                return window.familyDataManager.isDescendantOrSelf(member.id, rootId);
            }
            return member.id === rootId;
        }
        return this.canManageBranch(member.chi_nhanh);
    }

    /**
     * Đổi mật khẩu cá nhân
     */
    async changePassword(oldPassword, newPassword) {
        await this.init();
        if (!this.currentSession) {
            return { success: false, message: "Vui lòng đăng nhập trước khi đổi mật khẩu." };
        }

        const cleanNew = String(newPassword || "").trim();
        if (cleanNew.length < 4 || cleanNew.length > 30) {
            return { success: false, message: "Mật khẩu mới cần từ 4 đến 30 ký tự." };
        }

        const accounts = await this.getAllAccounts();
        const acc = accounts.find(a => a.id === this.currentSession.id);
        if (!acc) return { success: false, message: "Không tìm thấy tài khoản hiện tại." };

        const oldHash = await this.hashPassword(oldPassword);
        if (acc.pin_hash !== oldHash) {
            return { success: false, message: "Mật khẩu hiện tại không đúng!" };
        }

        acc.pin_hash = await this.hashPassword(cleanNew);
        acc.is_default_pin = false;
        acc.updated_at = new Date().toISOString();
        await this.saveAllAccounts(accounts);

        await this.logAudit({
            action: "Đổi mật khẩu",
            branch: acc.scope_branch,
            target: acc.holder,
            details: "Tự đổi mật khẩu cá nhân thành công"
        });

        return { success: true, message: "Đã đổi mật khẩu thành công! Vui lòng nhớ mật khẩu mới." };
    }

    /**
     * Cấp quyền cho Trưởng Cành / Người phụ trách Chi (Chỉ Tổng Quản Trị mới được thực hiện)
     */
    async addBranchAccount({ holder, phone, scopeBranch, allowedRootId = "", allowedRootName = "", password }) {
        await this.init();
        if (!this.isTongQuan()) {
            return { success: false, message: "Chỉ Tổng Quản Trị Trần Văn Thuần mới có quyền cấp tài khoản phụ trách Cành/Chi!" };
        }

        const cleanHolder = String(holder || "").trim();
        const cleanPhone = this.formatPhoneDisplay(phone);
        const uNorm = this.normalizeUsername(cleanPhone);
        const cleanPw = String(password || "").trim();
        const cleanBranch = String(scopeBranch || "").trim();
        const cleanRootId = String(allowedRootId || "").trim();
        const cleanRootName = String(allowedRootName || "").trim();

        if (!cleanHolder) return { success: false, message: "Vui lòng nhập Họ và tên người phụ trách!" };
        if (!uNorm || uNorm.length < 4) return { success: false, message: "Vui lòng nhập Số điện thoại hợp lệ để làm tên đăng nhập!" };
        if (!cleanPw || cleanPw.length < 4) return { success: false, message: "Mật khẩu cần ít nhất 4 ký tự dễ nhớ!" };
        if (!cleanBranch && !cleanRootId) return { success: false, message: "Vui lòng chọn Chi hoặc Phạm vi Cành phụ trách!" };

        const accounts = await this.getAllAccounts();
        const existed = accounts.find(a => {
            const au = this.normalizeUsername(a.username);
            const al = Array.isArray(a.aliases) && a.aliases.some(x => this.normalizeUsername(x) === uNorm);
            return au === uNorm || al;
        });

        if (existed) {
            return { success: false, message: `Số điện thoại / Tên đăng nhập "${cleanPhone}" đã được cấp cho ${existed.holder}!` };
        }

        const pwHash = await this.hashPassword(cleanPw);
        const scopeLabel = cleanRootId && cleanRootName
            ? `Cành ${cleanRootName}`
            : cleanBranch;

        const newAcc = {
            id: "chi_" + Date.now().toString(36),
            holder: cleanHolder,
            username: cleanPhone,
            aliases: [uNorm],
            role: "branch_admin",
            role_title: `${cleanHolder} (Phụ trách: ${scopeLabel})`,
            scope_branch: cleanBranch || "Chi Họ Trần Lãng Nam",
            allowed_root_id: cleanRootId || null,
            allowedRootId: cleanRootId || null,
            allowed_root_name: cleanRootName || "",
            pin_hash: pwHash,
            password_hint: cleanPw, // Chỉ lưu phục vụ Tổng Quản Trị tra cứu nhắc lại cho bà con khi quên
            is_default_pin: false,
            created_at: new Date().toISOString(),
            status: "active"
        };

        accounts.push(newAcc);
        await this.saveAllAccounts(accounts);

        await this.logAudit({
            action: "Cấp quyền",
            branch: scopeLabel,
            target: `${cleanHolder} (${cleanPhone})`,
            details: `Cấp quyền [${scopeLabel}] cho ${cleanHolder} — SĐT đăng nhập: ${cleanPhone}`
        });

        return { success: true, account: newAcc };
    }

    /**
     * Thu hồi quyền hoặc Mở lại quyền cho người phụ trách Chi (Chỉ Tổng Quản Trị)
     */
    async toggleAccountStatus(accountId) {
        await this.init();
        if (!this.isTongQuan()) {
            return { success: false, message: "Chỉ Tổng Quản Trị mới có quyền thu hồi hoặc mở lại tài khoản!" };
        }
        if (accountId === "admin_tong_quan") {
            return { success: false, message: "Không thể thu hồi tài khoản Tổng Quản Trị!" };
        }

        const accounts = await this.getAllAccounts();
        const acc = accounts.find(a => a.id === accountId);
        if (!acc) return { success: false, message: "Không tìm thấy tài khoản cần thao tác." };

        acc.status = acc.status === "revoked" ? "active" : "revoked";
        acc.updated_at = new Date().toISOString();
        await this.saveAllAccounts(accounts);

        const isRevoked = acc.status === "revoked";
        await this.logAudit({
            action: isRevoked ? "Thu hồi quyền" : "Mở lại quyền",
            branch: acc.scope_branch,
            target: `${acc.holder} (${acc.username})`,
            details: `${isRevoked ? "Đã thu hồi quyền" : "Đã khôi phục quyền"} phụ trách [${acc.scope_branch}] của ${acc.holder}`
        });

        return {
            success: true,
            status: acc.status,
            message: isRevoked
                ? `Đã thu hồi quyền đăng nhập của ${acc.holder} (${acc.username}).`
                : `Đã mở lại quyền đăng nhập cho ${acc.holder} (${acc.username}).`
        };
    }

    /**
     * Xóa hẳn tài khoản người phụ trách Chi (Chỉ Tổng Quản Trị)
     */
    async deleteBranchAccount(accountId) {
        await this.init();
        if (!this.isTongQuan()) {
            return { success: false, message: "Chỉ Tổng Quản Trị mới có quyền xóa tài khoản!" };
        }
        if (accountId === "admin_tong_quan") {
            return { success: false, message: "Không thể xóa tài khoản Tổng Quản Trị!" };
        }

        const accounts = await this.getAllAccounts();
        const acc = accounts.find(a => a.id === accountId);
        if (!acc) return { success: false, message: "Không tìm thấy tài khoản." };

        const remaining = accounts.filter(a => a.id !== accountId);
        await this.saveAllAccounts(remaining);

        await this.logAudit({
            action: "Xóa tài khoản",
            branch: acc.scope_branch,
            target: `${acc.holder} (${acc.username})`,
            details: `Xóa hẳn tài khoản phụ trách [${acc.scope_branch}] của ${acc.holder}`
        });

        return { success: true, message: `Đã xóa tài khoản của ${acc.holder} (${acc.username}).` };
    }

    /**
     * Tổng Quản Trị đặt lại mật khẩu mới cho người phụ trách Chi khi họ quên
     */
    async resetBranchPassword(accountId, newPassword) {
        await this.init();
        if (!this.isTongQuan()) {
            return { success: false, message: "Chỉ Tổng Quản Trị mới có quyền đặt lại mật khẩu!" };
        }
        const cleanPw = String(newPassword || "").trim();
        if (cleanPw.length < 4) {
            return { success: false, message: "Mật khẩu mới cần từ 4 ký tự trở lên!" };
        }

        const accounts = await this.getAllAccounts();
        const acc = accounts.find(a => a.id === accountId);
        if (!acc) return { success: false, message: "Không tìm thấy tài khoản." };

        acc.pin_hash = await this.hashPassword(cleanPw);
        if (acc.role !== "tong_quan") {
            acc.password_hint = cleanPw;
        }
        acc.status = "active";
        acc.updated_at = new Date().toISOString();
        await this.saveAllAccounts(accounts);

        await this.logAudit({
            action: "Cấp lại mật khẩu",
            branch: acc.scope_branch,
            target: `${acc.holder} (${acc.username})`,
            details: `Tổng Quản Trị đặt lại mật khẩu mới cho ${acc.holder}`
        });

        return { success: true, message: `Đã đặt mật khẩu mới cho ${acc.holder} (${acc.username})!` };
    }

    /**
     * Ghi nhật ký giám sát trực tiếp vào localStorage (và sao lưu dự phòng vào IndexedDB)
     * Hỗ trợ cả cú pháp object chuẩn { action, branch, target, details } và cú pháp cũ (action, details, target)
     */
    async logAudit(actionOrObj, details = "", target = "", branch = "") {
        try {
            let entryAction = "";
            let entryBranch = "";
            let entryTarget = "";
            let entryDetails = "";

            if (typeof actionOrObj === "object" && actionOrObj !== null) {
                entryAction = actionOrObj.action || "Thao tác";
                entryBranch = actionOrObj.branch || (this.currentSession ? this.currentSession.scope_branch : "Tất cả");
                entryTarget = actionOrObj.target || "—";
                entryDetails = actionOrObj.details || "";
            } else {
                entryAction = String(actionOrObj || "Thao tác");
                entryDetails = String(details || "");
                entryTarget = String(target || "—");
                entryBranch = String(branch || (this.currentSession ? this.currentSession.scope_branch : "Tất cả"));
            }

            const logs = await this.readRawAuditLogs();
            const actorName = this.currentSession
                ? `${this.currentSession.holder}${this.currentSession.username ? " (" + this.currentSession.username + ")" : ""}`
                : "Hệ thống";

            logs.unshift({
                id: "log_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
                timestamp: new Date().toISOString(),
                actor: actorName,
                actor_role: this.currentSession ? this.currentSession.role : "system",
                action: entryAction,
                branch: entryBranch,
                target: entryTarget,
                details: entryDetails
            });

            if (logs.length > 500) logs.length = 500;

            try {
                localStorage.setItem(this.AUDIT_LOG_KEY, JSON.stringify(logs));
            } catch (e) {}

            if (window.IDBStorage) {
                try {
                    await window.IDBStorage.setSetting(this.AUDIT_LOG_KEY, logs);
                } catch (e) {}
            }
        } catch (e) {
            console.warn("Audit log warning:", e);
        }
    }

    async readRawAuditLogs() {
        try {
            const raw = localStorage.getItem(this.AUDIT_LOG_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch (e) {}

        if (window.IDBStorage) {
            try {
                const logs = await window.IDBStorage.getSetting(this.AUDIT_LOG_KEY, []);
                if (Array.isArray(logs)) return logs;
            } catch (e) {}
        }
        return [];
    }

    /**
     * Chỉ Tổng Quản Trị mới được đọc toàn bộ Nhật ký giám sát của mọi Chi
     */
    async getAuditLogs() {
        await this.init();
        if (!this.isTongQuan()) return [];
        return await this.readRawAuditLogs();
    }
}

window.authManager = new HoTranAuthManager();
