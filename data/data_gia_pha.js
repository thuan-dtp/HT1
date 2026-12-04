/**
 * CƠ SỞ DỮ LIỆU & TRÌNH QUẢN LÝ PHẢ HỆ TOÀN DIỆN — GIA PHẢ HỌ TRẦN VIỆT NAM
 * - Khẩu hiệu: Tinh Hoa Truyền Thừa & Kết Nối Các Chi Phái Toàn Quốc • Hào Khí Đông A
 * - Khởi xướng & Số hóa: Trần Văn Thuần — Hậu duệ Đời 23 • Chi Họ Trần Lãng Nam • ĐT/Zalo: 0977.181.611
 * - Từ đường hành lễ: Từ Đường Chi Họ Trần Lãng Nam & Từ Đường Đại Tộc Họ Trần Việt Nam
 * - Hợp nhất Trục Chính Thống Triều Trần, Chi 1 (An Sinh Vương & Hưng Đạo Vương),
 *   Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương) và Chi Họ Trần Lãng Nam (Đời 1 -> Đời 24).
 * - Lưu trữ ngoại tuyến độc lập bằng IndexedDB: GiaPhaHoTranVN2111DB
 */

window.GIA_PHA_CONFIG = {
    ten_dai_toc: "GIA PHẢ HỌ TRẦN VIỆT NAM",
    ten_chi_phai: "Chi Họ Trần Lãng Nam",
    tieu_de_day_du: "GIA PHẢ HỌ TRẦN VIỆT NAM — Tinh Hoa Truyền Thừa & Kết Nối Các Chi Phái Toàn Quốc • Hào Khí Đông A",
    an_chu_han: "陳",
    khau_hieu: "Tinh Hoa Truyền Thừa & Kết Nối Các Chi Phái Toàn Quốc • Hào Khí Đông A",
    noi_hanh_le: "Từ Đường Chi Họ Trần Lãng Nam & Từ Đường Đại Tộc Họ Trần Việt Nam",
    que_quan: "Từ Đường Chi Họ Trần Lãng Nam (Đồng Thái, Ninh Cường / Trực Cường, Trực Ninh, Nam Định) & Đền Trần Thiên Trường (Nam Định)",
    tu_duong_chi_query: "Từ đường họ Trần Lãng Nam, Đồng Thái, Ninh Cường, Trực Ninh, Nam Định",
    tu_duong_chi_url: "https://www.google.com/maps/search/?api=1&query=T%E1%BB%AB+%C4%91%C6%B0%E1%BB%9Dng+h%E1%BB%8D+Tr%E1%BA%A7n+%C4%90%E1%BB%93ng+Th%C3%A1i,+Ninh+C%C6%B0%E1%BB%9Dng,+Tr%E1%BB%B1c+Ninh,+Nam+%C4%90%E1%BB%8Bnh",
    tu_duong_daitoc_query: "Khu di tích Đền Trần, Phường Lộc Vượng, Thành phố Nam Định",
    tu_duong_daitoc_url: "https://www.google.com/maps/search/?api=1&query=Khu+di+t%C3%ADch+%C4%90%E1%BB%81n+Tr%E1%BA%A7n,+L%E1%BB%99c+V%C6%B0%E1%BB%A3ng,+Nam+%C4%90%E1%BB%8Bnh",
    ngay_gio_to_daitoc: "18 tháng Giêng Âm lịch (Giỗ Thủy Tổ Trần Kinh & Lễ Khai Ấn Đền Trần) • 20 tháng 8 Âm lịch (Đại lễ Đức Thánh Trần Hưng Đạo)",
    ngay_gio_to_chi: "15 tháng 5 Âm lịch (Kỵ nhật Cụ Ông Quyền Tự — Chi Họ Trần Lãng Nam)",
    tac_gia: {
        ho_ten: "Trần Văn Thuần",
        doi_thu: 23,
        chi_phai: "Chi Họ Trần Lãng Nam",
        vai_tro: "Khởi xướng & Số hóa",
        dien_thoai: "0977.181.611",
        dien_thoai_raw: "0977181611",
        zalo_url: "https://zalo.me/0977181611",
        chu_trien_han: "純",
        chu_trien_phu: "THUẦN"
    },
    db_name: "GiaPhaHoTranVN2111DB",
    storage_prefix: "hotran_vn2111_",
    data_version: "2026.12.04-v6-card-clean-sibling-order"
};

/**
 * SỬ KÝ & LÝ LỊCH TRÍCH NGANG 12 ĐỜI VUA CHÍNH THỐNG TRIỀU TRẦN (1225 – 1400) & 2 VUA HẬU TRẦN (1407 – 1413)
 */
window.SU_KY_VUONG_TRIEU_TRAN = {
    khai_quat: "Vương triều Trần trị vì 175 năm chính thống (1225 – 1400) với 12 đời Hoàng đế và 6 năm Hậu Trần (1407 – 1413) với 2 vị Hoàng đế kháng Minh — đỉnh cao rực rỡ của văn minh Đại Việt: Vừa có Phật Hoàng Trần Nhân Tông, vừa có Đức Thánh Trần Hưng Đạo Đại Vương.",
    chinh_su: [
        { stt: 1, ten_sach: "Đại Việt Sử Ký Toàn Thư", tac_gia: "Lê Văn Hưu, Phan Phu Tiên, Ngô Sĩ Liên", ghi_chu: "Bộ quốc sử chính thống chép trọn vẹn thế thứ từ Thủy Tổ Trần Kinh (Ý Tổ Hoàng Đế), niên biểu, chiếu chế và võ công 12 đời vua Trần cùng 3 lần đại thắng Nguyên Mông." },
        { stt: 2, ten_sach: "Khâm Định Việt Sử Thông Giám Cương Mục", tac_gia: "Quốc sử quán triều Nguyễn", ghi_chu: "Bộ sử biên niên khảo cứu, đối chiếu chi tiết các điển chương, cương vực, địa danh và nhân vật lịch sử thời Trần." },
        { stt: 3, ten_sach: "An Nam Chí Lược", tac_gia: "Lê Tắc", ghi_chu: "Tư liệu đương thời thế kỷ XIII – XIV ghi nhận phong tục, văn chương, bang giao và tiềm lực Đại Việt thời Trần." },
        { stt: 4, ten_sach: "Việt Sử Tiêu Án", tac_gia: "Ngô Thì Sĩ", ghi_chu: "Bộ sử bình luận sắc sảo về phép trị nước, trọng hiền tài và hào khí quân dân thời Đông A." },
        { stt: 5, ten_sach: "Lịch Triều Hiến Chương Loại Chí", tac_gia: "Phan Huy Chú", ghi_chu: "Bộ bách khoa toàn thư đầu tiên của Việt Nam biên khảo sâu về quan chức, khoa cử, binh chế, hình luật và văn tịch triều Trần." },
        { stt: 6, ten_sach: "Đại Việt Sử Lược", tac_gia: "Khuyết danh thời Trần", ghi_chu: "Bộ sử cổ biên soạn ngay dưới triều Trần, lưu giữ tư liệu gốc về buổi đầu dựng nghiệp và phụ lục niên hiệu các vua Trần." },
        { stt: 7, ten_sach: "Dư Địa Chí & Bình Ngô Đại Cáo", tac_gia: "Nguyễn Trãi (ngoại tôn Đại tư đồ Trần Nguyên Đán)", ghi_chu: "Khẳng định cương vực văn hiến Đại Việt và lưu danh chiến công 'Cửa Hàm Tử bắt sống Toa Đô, sông Bạch Đằng giết tươi Ô Mã'." }
    ],
    vua_chinh_thong: [
        { stt: 1, member_id: "TT_05", mieu_hieu: "Trần Thái Tông", ten_huy: "Trần Cảnh", nam_sinh_mat: "1218 – 1277", tri_vi: "1225 – 1258", so_nam: "33 năm", thuong_hoang: "1258 – 1277", nien_hieu: "Kiến Trung, Thiên Ứng Chính Bình, Nguyên Phong", cong_nghiep: "Vua khai quốc, đại thắng Nguyên Mông lần 1 (1258), định chế độ Thái thượng hoàng, đặt lệ thi Tam khôi (1247)." },
        { stt: 2, member_id: "TST_06", mieu_hieu: "Trần Thánh Tông", ten_huy: "Trần Hoảng", nam_sinh_mat: "1240 – 1290", tri_vi: "1258 – 1278", so_nam: "20 năm", thuong_hoang: "1278 – 1290", nien_hieu: "Thiệu Long, Bảo Phù", cong_nghiep: "Nhân từ thương dân, lập Quốc Tử Viện, chỉ đạo biên soạn bộ quốc sử Đại Việt Sử Ký (1272), cùng đánh thắng Nguyên Mông." },
        { stt: 3, member_id: "TNT_07", mieu_hieu: "Trần Nhân Tông (Đức Phật Hoàng)", ten_huy: "Trần Khâm", nam_sinh_mat: "1258 – 1308", tri_vi: "1278 – 1293", so_nam: "15 năm", thuong_hoang: "1293 – 1308", nien_hieu: "Thiệu Bảo, Trùng Hưng", cong_nghiep: "Tổ chức Hội nghị Diên Hồng, đại thắng Nguyên Mông lần 2 & 3 (1285, 1288), sáng lập Thiền phái Trúc Lâm Yên Tử (Đức Phật Hoàng)." },
        { stt: 4, member_id: "TAT_08", mieu_hieu: "Trần Anh Tông", ten_huy: "Trần Thuyên", nam_sinh_mat: "1276 – 1320", tri_vi: "1293 – 1314", so_nam: "21 năm", thuong_hoang: "1314 – 1320", nien_hieu: "Hưng Long", cong_nghiep: "Giữ vững thái bình thịnh trị, mở mang bờ cõi phía Nam (Châu Ô, Châu Lý năm 1306)." },
        { stt: 5, member_id: "TMT_09", mieu_hieu: "Trần Minh Tông", ten_huy: "Trần Mạnh", nam_sinh_mat: "1300 – 1357", tri_vi: "1314 – 1329", so_nam: "15 năm", thuong_hoang: "1329 – 1357", nien_hieu: "Đại Khánh, Khai Thái", cong_nghiep: "Duy trì kỷ cương văn hiến, trọng dụng danh nho Chu Văn An cùng các bậc hiền thần." },
        { stt: 6, member_id: "THT_10", mieu_hieu: "Trần Hiến Tông", ten_huy: "Trần Vượng", nam_sinh_mat: "1319 – 1341", tri_vi: "1329 – 1341", so_nam: "12 năm", thuong_hoang: "—", nien_hieu: "Khai Hựu", cong_nghiep: "Giữ yên bờ cõi, phát triển nông nghiệp và giáo dục thái bình." },
        { stt: 7, member_id: "TDuT_10", mieu_hieu: "Trần Dụ Tông", ten_huy: "Trần Hạo", nam_sinh_mat: "1336 – 1369", tri_vi: "1341 – 1369", so_nam: "28 năm", thuong_hoang: "—", nien_hieu: "Thiệu Phong, Đại Định", cong_nghiep: "Thời kỳ đầu thịnh trị, cuối đời triều chính bắt đầu suy yếu.", note_after: "Ghi chú lịch sử (1369 – 1370): Hôn Đức Công Dương Nhật Lễ (1369 – 1370, 1 năm) là nhân vật ngoại tộc cướp ngôi, mưu đổi quốc tính sang họ Dương; các bộ chính sử Việt Nam không tính vào 12 đời vua chính thống họ Trần." },
        { stt: 8, member_id: "TNT_10", mieu_hieu: "Trần Nghệ Tông", ten_huy: "Trần Phủ", nam_sinh_mat: "1321 – 1394", tri_vi: "1370 – 1372", so_nam: "2 năm", thuong_hoang: "1372 – 1394", nien_hieu: "Thiệu Khánh", cong_nghiep: "Dẹp loạn Dương Nhật Lễ, trung hưng khôi phục cơ nghiệp họ Trần." },
        { stt: 9, member_id: "TDT2_10", mieu_hieu: "Trần Duệ Tông", ten_huy: "Trần Kính", nam_sinh_mat: "1337 – 1377", tri_vi: "1372 – 1377", so_nam: "5 năm", thuong_hoang: "—", nien_hieu: "Long Khánh", cong_nghiep: "Trực tiếp cầm quân nam chinh bảo vệ biên cương, hy sinh nơi trận mạc." },
        { stt: 10, member_id: "TPD_11", mieu_hieu: "Trần Phế Đế", ten_huy: "Trần Hiện", nam_sinh_mat: "1361 – 1388", tri_vi: "1377 – 1388", so_nam: "11 năm", thuong_hoang: "—", nien_hieu: "Xương Phù", cong_nghiep: "Giai đoạn đối phó với nhiều biến động biên cương và nội chính cuối thế kỷ XIV." },
        { stt: 11, member_id: "TThuanT_11", mieu_hieu: "Trần Thuận Tông", ten_huy: "Trần Ngung", nam_sinh_mat: "1378 – 1399", tri_vi: "1388 – 1398", so_nam: "10 năm", thuong_hoang: "1398 – 1399", nien_hieu: "Quang Thái", cong_nghiep: "Triều chính từng bước bị quyền thần Hồ Quý Ly chi phối." },
        { stt: 12, member_id: "TTD_12", mieu_hieu: "Trần Thiếu Đế", ten_huy: "Trần Án (Trần An)", nam_sinh_mat: "1396 – ?", tri_vi: "1398 – 1400", so_nam: "2 năm", thuong_hoang: "—", nien_hieu: "Kiến Tân", cong_nghiep: "Vị vua cuối cùng của chính triều nhà Trần trước khi chuyển giao sang nhà Hồ (1400)." }
    ],
    vua_hau_tran: [
        { stt: 1, member_id: "TGDD_11", mieu_hieu: "Giản Định Đế", ten_huy: "Trần Ngỗi", quan_he: "Con thứ vua Trần Nghệ Tông (Đời 11)", tri_vi: "1407 – 1409", so_nam: "2 năm", nien_hieu: "Hưng Khánh", cong_nghiep: "Dựng cờ khởi nghĩa tại Mô Độ (Ninh Bình) lập nhà Hậu Trần kháng chiến chống quân xâm lược nhà Minh, đại thắng trận Bô Cô (1408)." },
        { stt: 2, member_id: "TTQD_12", mieu_hieu: "Trùng Quang Đế", ten_huy: "Trần Quý Khoáng", quan_he: "Cháu nội vua Trần Nghệ Tông, con Trang Định Vương Trần Ngạc (Đời 12)", tri_vi: "1409 – 1413", so_nam: "4 năm", nien_hieu: "Trùng Quang", cong_nghiep: "Kiên cường lãnh đạo cuộc kháng chiến chống quân Minh suốt 4 năm; khi sa vào tay giặc quyết tuẫn tiết giữ trọn khí phách đế vương Đông A." }
    ],
    di_san_thoi_tran: [
        {
            stt: 1,
            icon: "⚔️",
            tieu_de: "Võ Công Vang Dội Hoàn Cầu: Ba Lần Đại Thắng Đế Quốc Nguyên Mông (1258, 1285, 1288)",
            noi_dung: "Quân dân Đại Việt dưới sự lãnh đạo của các Vua Trần và Quốc Công Tiết Chế Hưng Đạo Đại Vương Trần Quốc Tuấn đã ba lần đánh tan đội quân xâm lược hùng mạnh bậc nhất thế giới thế kỷ XIII với các chiến công bất hủ tại Đông Bộ Đầu (1258), Chương Dương — Hàm Tử — Tây Kết — Vạn Kiếp (1285) và đại thắng Bạch Đằng Giang lịch sử (1288), giữ vững nền độc lập tự chủ của dân tộc."
        },
        {
            stt: 2,
            icon: "🌾",
            tieu_de: "Quốc Kế Dân Sinh Ưu Việt: Chính Sách 'Ngụ Binh Ư Nông', 'Khoan Thư Sức Dân' & Trị Thủy Đê Đỉnh Nhĩ",
            noi_dung: "Thực thi phép 'Ngụ binh ư nông' (thời bình cho quân lính luân phiên về quê cày cấy, khi có biến toàn dân thành đại quân tinh nhuệ), lấy phương châm 'Khoan thư sức dân để làm kế sâu rễ bền gốc' làm thượng sách giữ nước, đồng thời tổ chức đắp hệ thống đê quai vạc 'Đỉnh Nhĩ' quy mô lớn từ đầu nguồn sông Hồng đến tận cửa biển để trị thủy, bảo vệ mùa màng và mở rộng điền trang thái ấp."
        },
        {
            stt: 3,
            icon: "📜",
            tieu_de: "Nền Quốc Học Rực Rỡ: Bộ Quốc Sử 'Đại Việt Sử Ký' (1272), Khoa Thi Tam Khôi (1247) & Chữ Nôm",
            noi_dung: "Mở khoa thi Thái học sinh đầu tiên (1232), đặt danh hiệu Tam khôi (Trạng nguyên, Bảng nhãn, Thám hoa) năm 1247 để tuyển chọn hiền tài, thành lập Quốc Tử Viện và Quốc Học Viện; hoàn thành bộ quốc sử chính thống đầu tiên của dân tộc là 'Đại Việt Sử Ký' gồm 30 quyển do Lê Văn Hưu biên soạn năm 1272, và thúc đẩy sự phát triển rực rỡ của chữ Nôm cùng thơ phú tiếng Việt."
        },
        {
            stt: 4,
            icon: "🪷",
            tieu_de: "Kết Tinh Tư Tưởng & Văn Hóa Dân Tộc: Thiền Phái Trúc Lâm Yên Tử & Tinh Thần Trung Nghĩa Đông A",
            noi_dung: "Hội tụ hài hòa giữa đỉnh cao triết lý nhập thế từ bi 'Cư trần lạc đạo' của Thiền phái Trúc Lâm Yên Tử do Đức Phật Hoàng Trần Nhân Tông sáng lập với hào khí Đông A thượng võ, ý chí đại đoàn kết toàn dân tại Hội nghị Diên Hồng và tấm lòng đại trung nghĩa vì nước quên thân của Đức Thánh Trần Hưng Đạo Đại Vương."
        }
    ]
};

/**
 * DỮ LIỆU GỐC 24 ĐỜI GIA PHẢ HỌ TRẦN VIỆT NAM & CHI HỌ TRẦN LÃNG NAM
 */
window.DEFAULT_MEMBERS_HO_TRAN = [
    /* =================== ĐỜI 1 -> ĐỜI 4: CỘI NGUỒN ĐẠI TỘC =================== */
    {
        id: "TK_01",
        parent_id: null,
        doi_thu: 1,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Kinh",
        ten_hieu: "Thủy Tổ Trần Tự Kinh — Ý Tổ Hoàng Đế (Truy tôn)",
        gioi_tinh: "Nam",
        ngay_sinh: "Đầu thế kỷ XII",
        con_song: false,
        ngay_mat_am: "18/01",
        ngay_mat_duong: "",
        vo_chong: "Mục Từ Hoàng Thái Hậu (Chính thất Phu nhân)",
        mo_phan: "Hương Tức Mặc, phủ Thiên Trường (nay thuộc phường Lộc Vượng, TP. Nam Định)",
        danh_hieu: "Đức Thủy Tổ Họ Trần Việt Nam — Ý Tổ Hoàng Đế",
        so_vang: true,
        tieu_su: "Theo Đại Việt Sử Ký Toàn Thư và Khâm Định Việt Sử Thông Giám Cương Mục, Đức Thủy Tổ Trần Kinh nguyên quán vùng Mân, sang định cư tại hương Tức Mặc, phủ Thiên Trường (Nam Định ngày nay), làm nghề đánh cá, tính tình chất phác hào sảng, tích đức hành thiện, đặt nền phúc đức sâu dày cho dòng họ Trần. Khi lập triều đại nhà Trần, Ngài được vua Trần Thái Tông truy tôn miếu hiệu là Ý Tổ Hoàng Đế.",
        cong_duc: "Khai sáng cội nguồn Đại Tộc Họ Trần Việt Nam tại Tức Mặc — Thiên Trường; được vua Trần Thái Tông truy tôn là Ý Tổ Hoàng Đế."
    },
    {
        id: "TH_02",
        parent_id: "TK_01",
        doi_thu: 2,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Hấp",
        ten_hieu: "Đệ Nhị Thế Tổ — Cung Tổ Hoàng Đế (Truy tôn)",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1130",
        con_song: false,
        ngay_mat_am: "15/04",
        ngay_mat_duong: "",
        vo_chong: "Ninh Từ Hoàng Thái Hậu (Phu nhân họ Vũ)",
        mo_phan: "Vùng đất Tam Đường, Lưu Xá, phủ Long Hưng (nay là huyện Hưng Hà, Thái Bình)",
        danh_hieu: "Cung Tổ Hoàng Đế — Đệ Nhị Thế Cao Tổ",
        so_vang: true,
        tieu_su: "Con trưởng Thủy Tổ Trần Kinh, tiếp nối nghiệp gia tộc tại vùng Hải Ấp — Tức Mặc, nổi tiếng nhân hậu hiếu nghĩa, chọn thế đất quý phát vương tại Tam Đường (Hưng Hà, Thái Bình ngày nay) để an táng thân phụ, từ đó gia tộc họ Trần phát tích rực rỡ. Được vương triều Trần truy tôn miếu hiệu là Cung Tổ Hoàng Đế.",
        cong_duc: "Quy tụ dân cư vùng Hải Ấp — Tam Đường, bồi đắp cơ nghiệp và thế đức dòng họ; được truy tôn là Cung Tổ Hoàng Đế."
    },
    {
        id: "TL_03",
        parent_id: "TH_02",
        doi_thu: 3,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Lý",
        ten_hieu: "Chiêu Tổ Hoàng Đế (Nguyên Tổ Chiêu Vương) — Minh Tự Trần Lý",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1155",
        con_song: false,
        ngay_mat_am: "10/08",
        ngay_mat_duong: "1210",
        vo_chong: "Thánh Từ Hoàng Thái Hậu Tô Thị (chị em với Tô Trung Từ)",
        mo_phan: "Thái Đường Lăng, xã Tiến Đức, huyện Hưng Hà, tỉnh Thái Bình",
        danh_hieu: "Chiêu Tổ Hoàng Đế (Truy tôn)",
        so_vang: true,
        tieu_su: "Con trưởng Cụ Trần Hấp, gây dựng thế lực hào kiệt hùng mạnh vùng Hải Ấp. Năm Kỷ Tỵ (1209), Cụ đón rước và gả con gái là Trần Thị Dung cho Thái tử Lý Sảm (vua Lý Huệ Tông), đem quân dẹp loạn Quách Bốc khôi phục kinh thành Thăng Long, được vua Lý phong tước Minh Tự và anh dũng hy sinh năm Canh Ngọ (1210). Được vương triều Trần truy tôn là Chiêu Tổ Hoàng Đế (Nguyên Tổ Hoàng Đế).",
        cong_duc: "Dẹp loạn Quách Bốc cứu yên kinh thành Thăng Long, đặt nền móng chính trị — quân sự vững chắc đưa Họ Trần bước lên vũ đài lịch sử dân tộc."
    },
    {
        id: "TT_04",
        parent_id: "TL_03",
        doi_thu: 4,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Thừa",
        ten_hieu: "Thượng Hoàng Trần Thừa — Thái Tổ Hoàng Đế (1184 – 1234)",
        gioi_tinh: "Nam",
        ngay_sinh: "1184",
        con_song: false,
        ngay_mat_am: "03/05",
        ngay_mat_duong: "17/06/1234",
        vo_chong: "Thuận Từ Quốc Mẫu Lê Thị Thuận",
        mo_phan: "Thọ Lăng, Tam Đường, xã Tiến Đức, huyện Hưng Hà, tỉnh Thái Bình",
        danh_hieu: "Thượng Hoàng Trần Thừa — Thái Tổ Hoàng Đế",
        so_vang: true,
        tieu_su: "Con trưởng Cụ Trần Lý (1184–1234). Giữ chức Phụ Quốc Thái Úy triều Lý, cùng Thái sư Trần Thủ Độ (em họ) mở đầu triều đại nhà Trần năm Ất Dậu (1225). Ngài làm Thái Thượng Hoàng nhiếp chính đầu tiên, định luật lệ Quốc triều Thông chế, chia cả nước làm 12 lộ, lập sổ hộ tịch và mở khoa thi Thái học sinh đầu tiên của nhà Trần (năm Nhâm Thìn 1232). Được tôn miếu hiệu là Thái Tổ Hoàng Đế.",
        cong_duc: "Mở đầu vương triều Trần năm 1225, định lập kỷ cương pháp chế, chia 12 lộ và mở khoa thi Thái học sinh đầu tiên (1232)."
    },
    {
        id: "TK_04",
        parent_id: "TL_03",
        doi_thu: 4,
        thu_tu: 2,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: false,
        ho_ten: "Trần Tự Khánh",
        ten_hieu: "Kiến Quốc Đại Vương — Phụ Quốc Thái Úy",
        gioi_tinh: "Nam",
        ngay_sinh: "1186",
        con_song: false,
        ngay_mat_am: "15/12",
        ngay_mat_duong: "1223",
        vo_chong: "Thục phi Phu nhân",
        mo_phan: "Khu lăng mộ Tam Đường, Hưng Hà, Thái Bình",
        danh_hieu: "Kiến Quốc Đại Vương",
        so_vang: true,
        tieu_su: "Con thứ hai Cụ Trần Lý, em ruột Thái Tổ Trần Thừa. Danh tướng kiệt xuất giữ chức Phụ quốc Thái úy, thống lĩnh đại quân bình định loạn lạc khắp các lộ, rước vua Lý Huệ Tông về kinh đô trị nước.",
        cong_duc: "Công thần quân sự hàng đầu tạo tiền đề chuyển giao triều chính hòa bình sang nhà Trần."
    },
    {
        id: "TD_04",
        parent_id: "TL_03",
        doi_thu: 4,
        thu_tu: 3,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: false,
        ho_ten: "Trần Thị Dung",
        ten_hieu: "Linh Từ Quốc Mẫu",
        gioi_tinh: "Nữ",
        ngay_sinh: "1194",
        con_song: false,
        ngay_mat_am: "28/01",
        ngay_mat_duong: "1259",
        vo_chong: "Lý Huệ Tông (Nguyên phối); Thái sư Trần Thủ Độ (Kế phối)",
        mo_phan: "Khu di tích Lăng mộ Hoàng tộc, Hưng Hà, Thái Bình",
        danh_hieu: "Linh Từ Quốc Mẫu",
        so_vang: true,
        tieu_su: "Con gái Cụ Trần Lý. Trong cuộc kháng chiến chống quân Mông Cổ lần thứ nhất (1258), Bà lo toan sơ tán hoàng gia, tổ chức thu gom vũ khí, đốc thúc lương thảo tiếp tế cho tiền tuyến Đông Bộ Đầu thắng lợi vẻ vang.",
        cong_duc: "Bậc nữ lưu kiệt xuất trong lịch sử dân tộc, được sử thần Ngô Sĩ Liên ca ngợi công đức hộ quốc an dân."
    },
    {
        id: "TTD_04",
        parent_id: "TL_03",
        doi_thu: 4,
        thu_tu: 4,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: false,
        ho_ten: "Trần Thủ Độ",
        ten_hieu: "Thống Quốc Thái Sư — Trung Vũ Đại Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "1194",
        con_song: false,
        ngay_mat_am: "27/01",
        ngay_mat_duong: "1264",
        vo_chong: "Linh Từ Quốc Mẫu Trần Thị Dung",
        mo_phan: "Xã Độc Lập, huyện Hưng Hà, tỉnh Thái Bình",
        danh_hieu: "Thống Quốc Thái Sư — Khai Quốc Công Thần",
        so_vang: true,
        tieu_su: "Cháu gọi Cụ Trần Lý bằng bác (con Cụ Trần Hoằng Nghị). Nhà chính trị — quân sự đại tài, kiến trúc sư trưởng sáng lập vương triều Trần. Câu nói bất hủ năm 1258 trước giặc Mông Cổ: 'Đầu thần chưa rơi xuống đất, xin Bệ hạ đừng lo!' mãi khắc ghi hào khí Đông A.",
        cong_duc: "Giữ chức Thống quốc Thái sư 40 năm, chí công vô tư, định chế luật pháp và quốc phòng Đại Việt cực thịnh."
    },

    /* =================== ĐỜI 5 -> ĐỜI 12: TRỤC CHÍNH 12 ĐỜI HOÀNG ĐẾ TRIỀU TRẦN & 2 VUA HẬU TRẦN =================== */
    {
        id: "TL_05",
        parent_id: "TT_04",
        doi_thu: 5,
        thu_tu: 1,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: true,
        ho_ten: "An Sinh Vương Trần Liễu",
        ten_hieu: "An Sinh Vương — Khâm Minh Đại Vương (1211 – 1251)",
        gioi_tinh: "Nam",
        ngay_sinh: "1211",
        con_song: false,
        ngay_mat_am: "01/04",
        ngay_mat_duong: "23/04/1251",
        vo_chong: "Thiện Đạo Quốc Mẫu; Thuận Thiên Công Chúa Lý Thị Oanh",
        mo_phan: "Đền Cao An Phụ, thị xã Kinh Môn, tỉnh Hải Dương & Khu lăng mộ Yên Sinh (An Sinh), Đông Triều, Quảng Ninh",
        danh_hieu: "An Sinh Vương — Thượng Tổ Nhánh Lãng Nam & Nhánh Vạn Kiếp",
        so_vang: true,
        tieu_su: "Con trưởng Thượng hoàng Trần Thừa (1211–1251), anh ruột vua Trần Thái Tông. Ngài được phong thực ấp tại vùng Yên Sinh (Đông Triều, Quảng Ninh ngày nay), mở mang điền trang dựng nên phên giậu Đông Bắc, giữ trọn đại nghĩa quốc gia và dốc lòng tìm bậc kỳ tài nuôi dạy con trai là Trần Quốc Tuấn trở thành bậc đại anh hùng văn võ song toàn; đồng thời là thân phụ của Tuệ Trung Thượng Sĩ Trần Tung và Cụ Tổ Trần Trí (Thượng tổ Chi Họ Trần Lãng Nam).",
        cong_duc: "Khai cơ vùng Yên Sinh — Đông Bắc, giữ trọn đại nghĩa tông miếu, sinh thành và giáo dưỡng Đức Thánh Trần Hưng Đạo Đại Vương."
    },
    {
        id: "TT_05",
        parent_id: "TT_04",
        doi_thu: 5,
        thu_tu: 2,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Thái Tông (Trần Cảnh)",
        ten_hieu: "Vua thứ 1 Triều Trần (Trị vì 33 năm: 1225–1258) • Niên hiệu Kiến Trung, Thiên Ứng Chính Bình, Nguyên Phong",
        gioi_tinh: "Nam",
        ngay_sinh: "1218",
        con_song: false,
        ngay_mat_am: "01/04",
        ngay_mat_duong: "05/05/1277",
        vo_chong: "Chiêu Thánh Hoàng Hậu (Lý Chiêu Hoàng); Thuận Thiên Hoàng Hậu (Lý Thị Oanh)",
        mo_phan: "Chiêu Lăng, Tam Đường, xã Tiến Đức, huyện Hưng Hà, tỉnh Thái Bình",
        danh_hieu: "Hoàng Đế Khai Quốc Vương Triều Trần (1218 – 1277)",
        so_vang: true,
        tieu_su: "Vị vua khai quốc vương triều Trần, tên húy Trần Cảnh (1218–1277), trị vì 33 năm (1225–1258) và làm Thái Thượng Hoàng 19 năm (1258–1277). Ngài cùng Thái sư Trần Thủ Độ lãnh đạo đại thắng quân xâm lược Nguyên Mông lần thứ nhất (1258), định ra chế độ Thái thượng hoàng ưu việt, ban bộ Quốc triều Hình luật, đắp đê Đỉnh Nhĩ trị thủy và đặt lệ thi Tam khôi (Trạng nguyên, Bảng nhãn, Thám hoa) năm Đinh Mùi (1247); tác giả kiệt tác thiền học 'Khóa Hư Lục'.",
        cong_duc: "Khai quốc triều Trần, đại thắng Nguyên Mông lần thứ nhất (1258), định chế độ Thái thượng hoàng và đặt lệ thi Tam khôi (1247)."
    },
    {
        id: "TST_06",
        parent_id: "TT_05",
        doi_thu: 6,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Thánh Tông (Trần Hoảng)",
        ten_hieu: "Vua thứ 2 Triều Trần (Trị vì 20 năm: 1258–1278) • Niên hiệu Thiệu Long, Bảo Phù",
        gioi_tinh: "Nam",
        ngay_sinh: "1240",
        con_song: false,
        ngay_mat_am: "25/05",
        ngay_mat_duong: "03/07/1290",
        vo_chong: "Nguyên Thánh Thiên Cảm Hoàng Hậu Trần Thị Thiều",
        mo_phan: "Dụ Lăng, Thái Đường, huyện Hưng Hà, tỉnh Thái Bình",
        danh_hieu: "Hoàng Đế Nhân Hiếu — Lập Quốc Tử Viện & Đại Việt Sử Ký (1240 – 1290)",
        so_vang: true,
        tieu_su: "Vua thứ 2 triều Trần, tên húy Trần Hoảng (1240–1290), trị vì 20 năm (1258–1278) và làm Thái Thượng Hoàng 12 năm (1278–1290). Ngài nổi tiếng nhân từ, thương dân, hòa mục tôn thất, thành lập Quốc Tử Viện giảng dạy kinh sử, chỉ đạo Hàn lâm viện học sĩ Lê Văn Hưu biên soạn bộ quốc sử đầu tiên là 'Đại Việt Sử Ký' (hoàn thành năm 1272), và cùng Thượng hoàng, vua Nhân Tông, Hưng Đạo Vương đánh thắng giặc Nguyên Mông (1285, 1288).",
        cong_duc: "Lập Quốc Tử Viện, chỉ đạo hoàn thành bộ quốc sử 'Đại Việt Sử Ký' (1272) và lãnh đạo thắng lợi kháng chiến chống Nguyên Mông."
    },
    {
        id: "TNT_07",
        parent_id: "TST_06",
        doi_thu: 7,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Nhân Tông (Trần Khâm)",
        ten_hieu: "Vua thứ 3 Triều Trần (Trị vì 15 năm: 1278–1293) • Đức Phật Hoàng — Điều Ngự Giác Hoàng",
        gioi_tinh: "Nam",
        ngay_sinh: "1258",
        con_song: false,
        ngay_mat_am: "03/11",
        ngay_mat_duong: "16/12/1308",
        vo_chong: "Khâm Từ Bảo Thánh Hoàng Hậu Trần Thị Trinh (con gái Hưng Đạo Đại Vương)",
        mo_phan: "Đức Lăng (Hưng Hà, Thái Bình) & Tháp Huệ Quang, Chùa Hoa Yên, Yên Tử, Quảng Ninh",
        danh_hieu: "Phật Hoàng Trần Nhân Tông — Sơ Tổ Thiền Phái Trúc Lâm Yên Tử (1258 – 1308)",
        so_vang: true,
        tieu_su: "Vua thứ 3 triều Trần, tên húy Trần Khâm (1258–1308), trị vì 15 năm (1278–1293, niên hiệu Thiệu Bảo, Trùng Hưng) và làm Thái Thượng Hoàng 15 năm. Ngài tổ chức Hội nghị Diên Hồng biểu trưng ý chí toàn dân đoàn kết, hai lần trực tiếp cầm quân đại thắng đế quốc Nguyên Mông (1285, 1288). Khi đất nước thái bình, Ngài nhường ngôi xuất gia tu hành tại núi Yên Tử, hợp nhất các dòng thiền sáng lập Thiền phái Trúc Lâm Yên Tử ('Cư trần lạc đạo') — vị Phật Hoàng của Việt Nam.",
        cong_duc: "Tổ chức Hội nghị Diên Hồng, hai lần đại thắng Nguyên Mông (1285, 1288) và sáng lập Thiền phái Trúc Lâm Yên Tử."
    },
    {
        id: "TAT_08",
        parent_id: "TNT_07",
        doi_thu: 8,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Anh Tông (Trần Thuyên)",
        ten_hieu: "Vua thứ 4 Triều Trần (Trị vì 21 năm: 1293–1314) • Niên hiệu Hưng Long",
        gioi_tinh: "Nam",
        ngay_sinh: "1276",
        con_song: false,
        ngay_mat_am: "16/03",
        ngay_mat_duong: "21/04/1320",
        vo_chong: "Thuận Thánh Bảo Từ Hoàng Hậu",
        mo_phan: "Thái Lăng, xã An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Hoàng Đế Hưng Long Thịnh Trị (1293 – 1314)",
        so_vang: true,
        tieu_su: "Vị Hoàng đế thứ tư triều Trần, tên húy Trần Thuyên (1276–1320), con trưởng Đức Phật Hoàng Trần Nhân Tông; trị vì 21 năm (1293–1314, niên hiệu Hưng Long) và làm Thái Thượng Hoàng 6 năm. Ngài giữ vững vận nước thái bình thịnh trị, pháp luật nghiêm minh, trọng dụng các hiền thần Phạm Ngũ Lão, Trương Hán Siêu, Đoàn Nhữ Hài và mở mang bờ cõi phía Nam (tiếp nhận Châu Ô, Châu Lý năm 1306).",
        cong_duc: "Giữ vững nền thái bình Hưng Long và mở rộng cương vực Đại Việt về phương Nam."
    },
    {
        id: "TMT_09",
        parent_id: "TAT_08",
        doi_thu: 9,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Minh Tông (Trần Mạnh)",
        ten_hieu: "Vua thứ 5 Triều Trần (Trị vì 15 năm: 1314–1329) • Niên hiệu Đại Khánh, Khai Thái",
        gioi_tinh: "Nam",
        ngay_sinh: "1300",
        con_song: false,
        ngay_mat_am: "19/02",
        ngay_mat_duong: "10/03/1357",
        vo_chong: "Hiến Từ Tuyên Thánh Hoàng Hậu",
        mo_phan: "Mục Lăng, xã An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Hoàng Đế Văn Hiến — Trọng Dụng Hiền Tài (1314 – 1329)",
        so_vang: true,
        tieu_su: "Vị Hoàng đế thứ năm triều Trần, tên húy Trần Mạnh (1300–1357), con vua Trần Anh Tông; trị vì 15 năm (1314–1329, niên hiệu Đại Khánh, Khai Thái) và làm Thái Thượng Hoàng 28 năm (1329–1357). Ngài nổi tiếng nhân hậu, chí công vô tư, duy trì kỷ cương văn hiến cực thịnh và đặc biệt trọng dụng Vạn thế sư biểu Chu Văn An cùng các danh thần Mạc Đĩnh Chi, Trương Hán Siêu, Nguyễn Trung Ngạn.",
        cong_duc: "Đưa nền học thuật, giáo dục Quốc Tử Giám và lễ nhạc pháp trị triều Trần lên đỉnh cao thanh bình."
    },
    {
        id: "THT_10",
        parent_id: "TMT_09",
        doi_thu: 10,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Hiến Tông (Trần Vượng)",
        ten_hieu: "Vua thứ 6 Triều Trần (Trị vì 12 năm: 1329–1341) • Niên hiệu Khai Hựu",
        gioi_tinh: "Nam",
        ngay_sinh: "1319",
        con_song: false,
        ngay_mat_am: "11/06",
        ngay_mat_duong: "1341",
        vo_chong: "Hiển Từ Hoàng Hậu",
        mo_phan: "Xương Lăng, xã An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Hoàng Đế Khai Hựu Thái Bình (1329 – 1341)",
        so_vang: true,
        tieu_su: "Vị Hoàng đế thứ sáu triều Trần, tên húy Trần Vượng (1319–1341), con vua Trần Minh Tông; trị vì 12 năm (1329–1341, niên hiệu Khai Hựu) dưới sự dìu dắt của Thượng hoàng Minh Tông. Sinh thời Ngài tư chất thông tuệ mẫn tiệp, giữ yên bờ cõi, chăm lo khuyến nông và phát triển giáo dục khoa cử.",
        cong_duc: "Giữ yên cương vực biên thùy, phát triển nông nghiệp và nền giáo dục Đại Việt."
    },
    {
        id: "TDuT_10",
        parent_id: "TMT_09",
        doi_thu: 10,
        thu_tu: 2,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Dụ Tông (Trần Hạo)",
        ten_hieu: "Vua thứ 7 Triều Trần (Trị vì 28 năm: 1341–1369) • Niên hiệu Thiệu Phong, Đại Định",
        gioi_tinh: "Nam",
        ngay_sinh: "1336",
        con_song: false,
        ngay_mat_am: "25/05",
        ngay_mat_duong: "1369",
        vo_chong: "Nghi Thánh Hoàng Hậu",
        mo_phan: "Phụ Lăng, xã An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Trần Dụ Tông Hoàng Đế (1341 – 1369)",
        so_vang: false,
        tieu_su: "Vị Hoàng đế thứ bảy triều Trần, tên húy Trần Hạo (1336–1369), con thứ mười vua Trần Minh Tông, em vua Trần Hiến Tông; trị vì 28 năm (1341–1369, niên hiệu Thiệu Phong, Đại Định). Thời kỳ đầu (Thiệu Phong) nhờ Thượng hoàng Minh Tông coi sóc nên đất nước thịnh trị, định rõ quan chế và pháp luật; cuối đời triều chính bắt đầu suy yếu, sau khi vua băng hà xảy ra biến cố ngoại tộc Dương Nhật Lễ tiếm ngôi 1 năm (1369–1370).",
        cong_duc: "Chỉnh đốn pháp luật và tiếp nối bang giao ổn định suốt những năm đầu niên hiệu Thiệu Phong."
    },
    {
        id: "TNT_10",
        parent_id: "TMT_09",
        doi_thu: 10,
        thu_tu: 3,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Nghệ Tông (Trần Phủ)",
        ten_hieu: "Vua thứ 8 Triều Trần (Trị vì 2 năm: 1370–1372) • Niên hiệu Thiệu Khánh",
        gioi_tinh: "Nam",
        ngay_sinh: "1321",
        con_song: false,
        ngay_mat_am: "15/12",
        ngay_mat_duong: "1394",
        vo_chong: "Thục Đức Hoàng Hậu",
        mo_phan: "Nguyên Lăng, xã An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Hoàng Đế Trung Hưng Cơ Nghiệp Họ Trần (1370 – 1372)",
        so_vang: true,
        tieu_su: "Vị Hoàng đế thứ tám triều Trần, tên húy Trần Phủ (1321–1394), con thứ ba vua Trần Minh Tông; trị vì 2 năm (1370–1372, niên hiệu Thiệu Khánh) và làm Thái Thượng Hoàng 22 năm (1372–1394). Mùa thu năm Canh Tuất (1370), trước họa ngoại tộc Hôn Đức Công Dương Nhật Lễ cướp ngôi và mưu sát tôn thất, Ngài cùng các vương hầu họ Trần dấy quân dẹp loạn Dương Nhật Lễ, khôi phục trọn vẹn cơ nghiệp và tôn miếu nhà Trần.",
        cong_duc: "Dẹp loạn ngoại tộc Dương Nhật Lễ, trung hưng xã tắc và giữ gìn chính thống vương triều Trần."
    },
    {
        id: "TDT2_10",
        parent_id: "TMT_09",
        doi_thu: 10,
        thu_tu: 4,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Duệ Tông (Trần Kính)",
        ten_hieu: "Vua thứ 9 Triều Trần (Trị vì 5 năm: 1372–1377) • Niên hiệu Long Khánh",
        gioi_tinh: "Nam",
        ngay_sinh: "1337",
        con_song: false,
        ngay_mat_am: "23/01",
        ngay_mat_duong: "1377",
        vo_chong: "Gia Từ Hoàng Hậu Lê Thị",
        mo_phan: "Hy Lăng, xã An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Dũng Liệt Quân Vương — Vị Vua Thân Chinh Nơi Trận Mạc (1372 – 1377)",
        so_vang: true,
        tieu_su: "Vị Hoàng đế thứ chín triều Trần, tên húy Trần Kính (1337–1377), con thứ mười một vua Trần Minh Tông, được anh là vua Trần Nghệ Tông nhường ngôi; trị vì 5 năm (1372–1377, niên hiệu Long Khánh). Ngài có chí khí cương nghị quả cảm, chăm rèn luyện quân ngũ, củng cố biên phòng và trực tiếp thân chinh cầm quân nam chinh bảo vệ bờ cõi, anh dũng hy sinh nơi trận mạc năm Đinh Tỵ (1377).",
        cong_duc: "Chấn chỉnh quân lực quốc gia, nêu gương dũng liệt vì nước quên thân nơi chiến trường biên viễn."
    },
    {
        id: "TPD_11",
        parent_id: "TDT2_10",
        doi_thu: 11,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Phế Đế (Trần Hiện)",
        ten_hieu: "Vua thứ 10 Triều Trần (Trị vì 11 năm: 1377–1388) • Niên hiệu Xương Phù",
        gioi_tinh: "Nam",
        ngay_sinh: "1361",
        con_song: false,
        ngay_mat_am: "06/12",
        ngay_mat_duong: "1388",
        vo_chong: "Quang Loan Hoàng Hậu",
        mo_phan: "Khu lăng tẩm An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Hoàng Đế Triều Trần Đời Thứ 10 (1377 – 1388)",
        so_vang: false,
        tieu_su: "Vị Hoàng đế thứ mười triều Trần, tên húy Trần Hiện (1361–1388), con vua Trần Duệ Tông; nối ngôi sau khi phụ hoàng hy sinh nơi chiến trận và trị vì 11 năm (1377–1388, niên hiệu Xương Phù). Trong giai đoạn đất nước đối phó với nhiều cuộc chiến bảo vệ biên cương phía Nam và những biến động nội trị cuối thế kỷ XIV, Ngài nỗ lực cùng các tướng lĩnh tôn thất như Trần Khát Chân giữ yên kinh thành Thăng Long.",
        cong_duc: "Chèo chống quốc gia qua giai đoạn đầy thử thách cuối thế kỷ XIV."
    },
    {
        id: "TThuanT_11",
        parent_id: "TNT_10",
        doi_thu: 11,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Thuận Tông (Trần Ngung)",
        ten_hieu: "Vua thứ 11 Triều Trần (Trị vì 10 năm: 1388–1398) • Niên hiệu Quang Thái",
        gioi_tinh: "Nam",
        ngay_sinh: "1378",
        con_song: false,
        ngay_mat_am: "22/04",
        ngay_mat_duong: "1399",
        vo_chong: "Khâm Thánh Hoàng Hậu",
        mo_phan: "An Sinh, thị xã Đông Triều, tỉnh Quảng Ninh",
        danh_hieu: "Trần Thuận Tông Hoàng Đế (1388 – 1398)",
        so_vang: false,
        tieu_su: "Vị Hoàng đế thứ mười một triều Trần, tên húy Trần Ngung (1378–1399), con út vua Trần Nghệ Tông; trị vì 10 năm (1388–1398, niên hiệu Quang Thái). Dưới thời Ngài, Thượng tướng Trần Khát Chân lập đại công đánh bại quân Chiêm Thành trên sông Hải Triều (1390), song sau khi Thượng hoàng Nghệ Tông băng hà (1394), quyền bính triều đình ngày càng bị quyền thần Hồ Quý Ly thâu tóm.",
        cong_duc: "Gìn giữ chính thống nhà Trần suốt 10 năm niên hiệu Quang Thái."
    },
    {
        id: "TGDD_11",
        parent_id: "TNT_10",
        doi_thu: 11,
        thu_tu: 2,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Giản Định Đế (Trần Ngỗi)",
        ten_hieu: "Hoàng Đế Khai Sáng Nhà Hậu Trần (Trị vì 2 năm: 1407–1409) • Niên hiệu Hưng Khánh",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1370",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "1409",
        vo_chong: "Hoàng hậu nhà Hậu Trần",
        mo_phan: "Vùng kháng chiến Trường Yên — Nghệ An",
        danh_hieu: "Giản Định Hoàng Đế — Khởi Xướng Kháng Chiến Chống Quân Minh",
        so_vang: true,
        tieu_su: "Con thứ vua Trần Nghệ Tông, tước Giản Định Vương. Tháng 10 năm Đinh Hợi (1407), khi giặc Minh đô hộ nước ta, Ngài dựng cờ khởi nghĩa tại bến Mô Độ (Ninh Bình), xưng là Giản Định Hoàng Đế (niên hiệu Hưng Khánh, 1407–1409), lập ra nhà Hậu Trần quy tụ hào kiệt cả nước như Đặng Tất, Nguyễn Cảnh Chân đánh tan hàng vạn quân Minh trong đại thắng Bô Cô (1408).",
        cong_duc: "Khôi phục ngọn cờ độc lập Đông A, mở đầu 6 năm kháng chiến oanh liệt của nhà Hậu Trần chống giặc Minh xâm lược."
    },
    {
        id: "TMV_11",
        parent_id: "TNT_10",
        doi_thu: 11,
        thu_tu: 3,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trang Định Vương Trần Ngạc",
        ten_hieu: "Thái Úy Trang Định Đại Vương — Mẫn Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1355",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "1391",
        vo_chong: "Vương phi Hoàng tộc",
        mo_phan: "An Sinh, Đông Triều, Quảng Ninh",
        danh_hieu: "Thái Úy Trang Định Vương — Thân Phụ Vua Trùng Quang Đế",
        so_vang: false,
        tieu_su: "Con trưởng vua Trần Nghệ Tông, giữ trọng trách Thái úy thống lĩnh việc quân quốc triều Trần, hết lòng bảo vệ xã tắc họ Trần và sinh thành Hoàng đế Hậu Trần Trùng Quang Đế Trần Quý Khoáng.",
        cong_duc: "Trung kiên bảo vệ vương quyền nhà Trần và nối truyền huyết mạch sang vua Trùng Quang Đế."
    },
    {
        id: "TTD_12",
        parent_id: "TThuanT_11",
        doi_thu: 12,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trần Thiếu Đế (Trần Án / Trần An)",
        ten_hieu: "Vua thứ 12 Cuối Cùng Chính Triều Trần (Trị vì 2 năm: 1398–1400) • Niên hiệu Kiến Tân",
        gioi_tinh: "Nam",
        ngay_sinh: "1396",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Kinh thành Đại Việt",
        danh_hieu: "Trần Thiếu Đế — Hoàng Đế Thứ 12 Vương Triều Trần (1398 – 1400)",
        so_vang: false,
        tieu_su: "Vị Hoàng đế thứ mười hai và cuối cùng của chính triều nhà Trần (1225–1400), tên húy Trần Án (sử cũng chép là Trần An, sinh năm 1396), con trưởng vua Trần Thuận Tông; lên ngôi lúc nhỏ tuổi, trị vì 2 năm (1398–1400, niên hiệu Kiến Tân) trước khi ngoại thích Hồ Quý Ly ép nhường ngôi chuyển giao sang nhà Hồ vào tháng 2 năm Canh Thìn (1400), khép lại 175 năm chính triều Đông A rực rỡ.",
        cong_duc: "Đánh dấu mốc kết thúc 12 đời vua chính thống kéo dài 175 năm (1225–1400) của Vương triều Trần trong lịch sử Việt Nam."
    },
    {
        id: "TTQD_12",
        parent_id: "TMV_11",
        doi_thu: 12,
        thu_tu: 1,
        chi_nhanh: "Trục Chính Thống",
        truc_chinh: true,
        ho_ten: "Trùng Quang Đế (Trần Quý Khoáng)",
        ten_hieu: "Hoàng Đế Hậu Trần (Trị vì 4 năm: 1409–1413) • Niên hiệu Trùng Quang",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1388",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "1414",
        vo_chong: "Hoàng hậu nhà Hậu Trần",
        mo_phan: "Tuẫn tiết giữ khí tiết trên đường bị giải sang phương Bắc (1414)",
        danh_hieu: "Trùng Quang Hoàng Đế — Biểu Tượng Khí Tiết Bất Khuất Hậu Trần",
        so_vang: true,
        tieu_su: "Cháu nội vua Trần Nghệ Tông, con trai Thái úy Trang Định Vương Trần Ngạc. Lên ngôi năm Kỷ Sửu (1409) tại Chi La (Hà Tĩnh), lấy niên hiệu Trùng Quang (trị vì 1409–1413, 4 năm), cùng các trung thần Đặng Dung, Nguyễn Cảnh Dị, Nguyễn Súy kiên cường lãnh đạo nhân dân kháng chiến chống quân xâm lược nhà Minh từ Hoan — Ái ra tới đồng bằng Bắc Bộ. Năm 1413 khi thế cô sa vào tay giặc, Ngài nhảy xuống nước tuẫn tiết giữ trọn khí phách bất khuất của bậc đế vương họ Trần.",
        cong_duc: "Thắp sáng ngọn lửa yêu nước quật cường Đông A suốt giai đoạn Hậu Trần (1407–1413), mở đường cho khởi nghĩa Lam Sơn toàn thắng sau này."
    },

    /* =================== CHI 1: NHÁNH AN SINH VƯƠNG & ĐỨC THÁNH TRẦN HƯNG ĐẠO =================== */
    {
        id: "TQKhang_06",
        parent_id: "TL_05",
        doi_thu: 6,
        thu_tu: 1,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Quốc Khang",
        ten_hieu: "Tĩnh Quốc Đại Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "1237",
        con_song: false,
        ngay_mat_am: "15/07",
        ngay_mat_duong: "1300",
        vo_chong: "Phu nhân Vương tộc",
        mo_phan: "Diễn Châu, tỉnh Nghệ An",
        danh_hieu: "Tĩnh Quốc Đại Vương",
        so_vang: false,
        tieu_su: "Con trưởng An Sinh Vương Trần Liễu, trấn thủ vùng Hoan — Diễn, khuyến nông lập ấp, giữ yên miền biên viễn.",
        cong_duc: "An dân mở đất vùng Nghệ — Tĩnh."
    },
    {
        id: "TTT_06",
        parent_id: "TL_05",
        doi_thu: 6,
        thu_tu: 2,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Tung (Tuệ Trung Thượng Sĩ)",
        ten_hieu: "Tuệ Trung Thượng Sĩ — Hưng Ninh Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "1230",
        con_song: false,
        ngay_mat_am: "01/04",
        ngay_mat_duong: "1291",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Dưỡng Chân trang, ấp Tịnh Bang (nay thuộc Vĩnh Bảo, Hải Phòng)",
        danh_hieu: "Tuệ Trung Thượng Sĩ — Đại Thiền Sư Triều Trần",
        so_vang: true,
        tieu_su: "Con An Sinh Vương Trần Liễu, anh ruột Hưng Đạo Đại Vương. Võ tướng dũng lược trong 3 lần đánh thắng quân Nguyên Mông và bậc đại sư Thiền học khai tâm cho Phật Hoàng Trần Nhân Tông.",
        cong_duc: "Trước tác 'Tuệ Trung Thượng Sĩ Ngữ Lục' — ngọn đuốc dẫn đường cho Thiền phái Trúc Lâm."
    },
    {
        id: "TQT_06",
        parent_id: "TL_05",
        doi_thu: 6,
        thu_tu: 3,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: true,
        ho_ten: "Trần Quốc Tuấn (Hưng Đạo Đại Vương)",
        ten_hieu: "Quốc Công Tiết Chế Nhân Vũ Hưng Đạo Đại Vương — Đức Thánh Trần (Cửu Thiên Vũ Đế)",
        gioi_tinh: "Nam",
        ngay_sinh: "1228",
        con_song: false,
        ngay_mat_am: "20/08",
        ngay_mat_duong: "03/10/1300",
        vo_chong: "Thiên Thành Công Chúa Trần Thị Dung",
        mo_phan: "Đền Kiếp Bạc (TP. Chí Linh, Hải Dương) & Đền Bảo Lộc (Mỹ Lộc, Nam Định)",
        danh_hieu: "Đức Thánh Trần — Thiên Tài Quân Sự Kiệt Xuất Nhân Loại",
        so_vang: true,
        tieu_su: "Con trai An Sinh Vương Trần Liễu (1228–1300). Quốc Công Tiết Chế thống lĩnh toàn quân Đại Việt đánh tan đế quốc Nguyên Mông năm 1285 (chiến thắng Chương Dương, Hàm Tử, Tây Kết, Vạn Kiếp) và năm 1288 (đại thắng Bạch Đằng Giang lịch sử), đồng thời góp công lớn từ cuộc kháng chiến lần thứ nhất (1258); tác giả thiên cổ hùng văn 'Hịch Tướng Sĩ' và bộ binh pháp 'Binh Thư Yếu Lược'. Cả cuộc đời Ngài đặt lợi ích quốc gia dân tộc lên trên hết, gạt bỏ hiềm khích riêng tư để giữ vững đoàn kết hoàng tộc và quân dân, được nhân dân Việt Nam muôn đời tôn phụng là Đức Thánh Trần (Cửu Thiên Vũ Đế).",
        cong_duc: "Ba lần đánh thắng đế quốc Nguyên Mông bảo toàn giang sơn Đại Việt, nêu gương đại đoàn kết và đại trung nghĩa muôn đời cho con cháu họ Trần và dân tộc Việt Nam."
    },
    {
        id: "TQN_07",
        parent_id: "TQT_06",
        doi_thu: 7,
        thu_tu: 1,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Quốc Nghiễn",
        ten_hieu: "Hưng Vũ Đại Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1250",
        con_song: false,
        ngay_mat_am: "24/04",
        ngay_mat_duong: "",
        vo_chong: "Vương phi",
        mo_phan: "Đền Đức Ông Trần Quốc Nghiễn, chân núi Bài Thơ, TP. Hạ Long, Quảng Ninh",
        danh_hieu: "Hưng Vũ Đại Vương",
        so_vang: true,
        tieu_su: "Con trưởng Hưng Đạo Đại Vương, dũng tướng tiên phong lập đại công chống Nguyên Mông và trấn giữ vùng biển Đông Bắc.",
        cong_duc: "Giữ yên bờ cõi vùng biển Hạ Long — Đông Bắc."
    },
    {
        id: "TQU_07",
        parent_id: "TQT_06",
        doi_thu: 7,
        thu_tu: 2,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Quốc Uất",
        ten_hieu: "Hưng Hiến Đại Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1252",
        con_song: false,
        ngay_mat_am: "18/06",
        ngay_mat_duong: "",
        vo_chong: "Vương phi",
        mo_phan: "Vạn Kiếp, Chí Linh, Hải Dương",
        danh_hieu: "Hưng Hiến Vương",
        so_vang: true,
        tieu_su: "Con thứ hai Hưng Đạo Đại Vương, lập nhiều chiến công tại Vạn Kiếp và Lục Đầu Giang.",
        cong_duc: "Danh tướng hộ quốc triều Trần."
    },
    {
        id: "TQTang_07",
        parent_id: "TQT_06",
        doi_thu: 7,
        thu_tu: 3,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Quốc Tảng",
        ten_hieu: "Hưng Nhượng Đại Vương — Tiết Độ Sứ",
        gioi_tinh: "Nam",
        ngay_sinh: "1252",
        con_song: false,
        ngay_mat_am: "16/08",
        ngay_mat_duong: "1313",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Đền Cửa Ông, phường Cửa Ông, TP. Cẩm Phả, tỉnh Quảng Ninh",
        danh_hieu: "Hưng Nhượng Đại Vương — Đức Ông Đền Cửa Ông",
        so_vang: true,
        tieu_su: "Con thứ ba Hưng Đạo Đại Vương, Tiết độ sứ trấn thủ biên ải duyên hải Đông Bắc suốt nhiều thập kỷ.",
        cong_duc: "Được nhân dân suy tôn Đức Ông Cửa Ông, lập đền thờ uy nghi bên vịnh Bái Tử Long."
    },
    {
        id: "TQH_07",
        parent_id: "TQT_06",
        doi_thu: 7,
        thu_tu: 4,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Quốc Hiện",
        ten_hieu: "Hưng Trí Đại Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1254",
        con_song: false,
        ngay_mat_am: "12/10",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân họ Đỗ",
        mo_phan: "Vùng duyên hải Hải Phòng — Quảng Ninh",
        danh_hieu: "Hưng Trí Vương",
        so_vang: true,
        tieu_su: "Con thứ tư Hưng Đạo Đại Vương, lập công lớn trên sông Bạch Đằng năm 1288 và khai hoang lập ấp vùng ven biển.",
        cong_duc: "Quai đê lấn biển, dạy dân nghề nông và làm muối."
    },
    {
        id: "TBT_07",
        parent_id: "TQT_06",
        doi_thu: 7,
        thu_tu: 5,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Thị Trinh",
        ten_hieu: "Khâm Từ Bảo Thánh Hoàng Thái Hậu",
        gioi_tinh: "Nữ",
        ngay_sinh: "1259",
        con_song: false,
        ngay_mat_am: "13/09",
        ngay_mat_duong: "1293",
        vo_chong: "Đức Phật Hoàng Trần Nhân Tông",
        mo_phan: "Đức Lăng, Hưng Hà, Thái Bình",
        danh_hieu: "Khâm Từ Bảo Thánh Hoàng Hậu",
        so_vang: true,
        tieu_su: "Con gái trưởng Hưng Đạo Đại Vương, Hoàng hậu của vua Trần Nhân Tông, thân mẫu vua Trần Anh Tông.",
        cong_duc: "Mẫu nghi thiên hạ từ bi hiền đức."
    },
    {
        id: "TAN_07",
        parent_id: "TQT_06",
        doi_thu: 7,
        thu_tu: 6,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Anh Nguyên Quận Chúa",
        ten_hieu: "Anh Nguyên Quận Chúa Phu nhân",
        gioi_tinh: "Nữ",
        ngay_sinh: "Khoảng 1262",
        con_song: false,
        ngay_mat_am: "06/06",
        ngay_mat_duong: "",
        vo_chong: "Điện Tiền Chỉ Huy Sứ Phạm Ngũ Lão",
        mo_phan: "Làng Phù Ủng, huyện Ân Thi, tỉnh Hưng Yên",
        danh_hieu: "Anh Nguyên Quận Chúa",
        so_vang: true,
        tieu_su: "Con gái Hưng Đạo Đại Vương, kết duyên cùng danh tướng Phạm Ngũ Lão, trọn đạo hiền nội trợ quốc.",
        cong_duc: "Góp sức nâng đỡ bậc danh tướng bách chiến bách thắng của triều Trần."
    },
    {
        id: "TQTr_08",
        parent_id: "TQTang_07",
        doi_thu: 8,
        thu_tu: 1,
        chi_nhanh: "Chi 1 (An Sinh Vương & Hưng Đạo Vương)",
        truc_chinh: false,
        ho_ten: "Trần Quang Triều",
        ten_hieu: "Văn Huệ Vương — Bích Động Thi Xã",
        gioi_tinh: "Nam",
        ngay_sinh: "1286",
        con_song: false,
        ngay_mat_am: "15/08",
        ngay_mat_duong: "1325",
        vo_chong: "Thượng Chân Công Chúa",
        mo_phan: "Chùa Quỳnh Lâm, Đông Triều, Quảng Ninh",
        danh_hieu: "Nhập Nội Kiểm Hiệu Tư Đồ — Văn Huệ Vương",
        so_vang: true,
        tieu_su: "Con trai Hưng Nhượng Vương Trần Quốc Tảng, sáng lập Bích Động Thi Xã tại chùa Quỳnh Lâm.",
        cong_duc: "Tác giả 'Cúc Đường Di Thảo', chấn hưng thi ca tao đàn thời Trần."
    },

    /* =================== CHI 2: NHÁNH CHIÊU MINH ĐẠI VƯƠNG & CHIÊU VĂN VƯƠNG =================== */
    {
        id: "TQK_06",
        parent_id: "TT_05",
        doi_thu: 6,
        thu_tu: 2,
        chi_nhanh: "Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương)",
        truc_chinh: false,
        ho_ten: "Trần Quang Khải (Chiêu Minh Đại Vương)",
        ten_hieu: "Thượng Tướng Thái Sư — Chiêu Minh Đại Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "1241",
        con_song: false,
        ngay_mat_am: "03/07",
        ngay_mat_duong: "26/07/1294",
        vo_chong: "Phụng Dương Công Chúa",
        mo_phan: "Đền thờ Thượng Tướng Trần Quang Khải, huyện Ý Yên / Lộc Vượng, Nam Định",
        danh_hieu: "Thượng Tướng Thái Sư — Tể Tướng Đầu Triều",
        so_vang: true,
        tieu_su: "Con thứ ba vua Trần Thái Tông, Thượng tướng Thái sư văn võ toàn tài, chỉ huy đại thắng Chương Dương Độ (1285) và để lại bài thơ bất hủ 'Tụng Giá Hoàn Kinh Sư'.",
        cong_duc: "Tể tướng trụ cột suốt hai triều Thánh Tông — Nhân Tông, cùng Hưng Đạo Vương kết chặt tình đoàn kết tông tộc."
    },
    {
        id: "TND_06",
        parent_id: "TT_05",
        doi_thu: 6,
        thu_tu: 3,
        chi_nhanh: "Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương)",
        truc_chinh: false,
        ho_ten: "Trần Nhật Duật (Chiêu Văn Vương)",
        ten_hieu: "Tá Thánh Thái Sư — Chiêu Văn Đại Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "1255",
        con_song: false,
        ngay_mat_am: "26/05",
        ngay_mat_duong: "1330",
        vo_chong: "Trinh Huệ Phu nhân",
        mo_phan: "Vùng Lục Đầu Giang, Chí Linh, Hải Dương",
        danh_hieu: "Tá Thánh Thái Sư — Nhà Ngoại Giao & Văn Hóa Lỗi Lạc",
        so_vang: true,
        tieu_su: "Con thứ sáu vua Trần Thái Tông, danh tướng đại thắng Hàm Tử Quan (1285), thông thạo nhiều ngoại ngữ và tập quán các dân tộc, phò tá 4 đời vua Trần.",
        cong_duc: "Bình định biên cương bằng uy đức và ngoại giao hòa hiếu, xây dựng nhã nhạc cung đình."
    },
    {
        id: "TDT_07",
        parent_id: "TQK_06",
        doi_thu: 7,
        thu_tu: 1,
        chi_nhanh: "Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương)",
        truc_chinh: false,
        ho_ten: "Trần Đạo Tái",
        ten_hieu: "Văn Túc Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1270",
        con_song: false,
        ngay_mat_am: "08/11",
        ngay_mat_duong: "",
        vo_chong: "Bảo Huệ Phu nhân",
        mo_phan: "Côn Sơn, Chí Linh, Hải Dương",
        danh_hieu: "Văn Túc Vương",
        so_vang: false,
        tieu_su: "Con trưởng Chiêu Minh Đại Vương Trần Quang Khải, nổi tiếng văn chương nho nhã.",
        cong_duc: "Kế thừa truyền thống thi lễ gia phong."
    },
    {
        id: "TNQ_07",
        parent_id: "TND_06",
        doi_thu: 7,
        thu_tu: 1,
        chi_nhanh: "Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương)",
        truc_chinh: false,
        ho_ten: "Trần Nhật Quang",
        ten_hieu: "Cương Giản Vương",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1285",
        con_song: false,
        ngay_mat_am: "19/09",
        ngay_mat_duong: "",
        vo_chong: "Vương tộc Phu nhân",
        mo_phan: "Phủ Thiên Trường, Nam Định",
        danh_hieu: "Cương Giản Vương",
        so_vang: false,
        tieu_su: "Con trai Chiêu Văn Vương Trần Nhật Duật, cương trực khoan hòa, dự bàn chính sự triều Minh Tông.",
        cong_duc: "Phụng sự triều chính trung cần."
    },
    {
        id: "TNDan_08",
        parent_id: "TDT_07",
        doi_thu: 8,
        thu_tu: 1,
        chi_nhanh: "Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương)",
        truc_chinh: false,
        ho_ten: "Trần Nguyên Đán",
        ten_hieu: "Chương Túc Quốc Thượng Phụ — Băng Hồ Tướng Công",
        gioi_tinh: "Nam",
        ngay_sinh: "1325",
        con_song: false,
        ngay_mat_am: "15/11",
        ngay_mat_duong: "1390",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Động Thanh Hư, núi Côn Sơn, TP. Chí Linh, tỉnh Hải Dương",
        danh_hieu: "Đại Tư Đồ — Nhà Thiên Văn Lịch Pháp Đại Việt",
        so_vang: true,
        tieu_su: "Cháu nội Chiêu Minh Đại Vương Trần Quang Khải, quan Đại tư đồ triều Nghệ Tông, tác giả 'Bách Thế Thông Kỷ Thư' và 'Băng Hồ Ngọc Lập Tập', ông ngoại của Danh nhân văn hóa thế giới Nguyễn Trãi.",
        cong_duc: "Bảo tồn tinh hoa học thuật thời Trần và dưỡng dục anh hùng dân tộc Nguyễn Trãi."
    },
    {
        id: "TTThai_09",
        parent_id: "TNDan_08",
        doi_thu: 9,
        thu_tu: 1,
        chi_nhanh: "Chi 2 (Chiêu Minh Vương & Chiêu Văn Vương)",
        truc_chinh: false,
        ho_ten: "Trần Thị Thái",
        ten_hieu: "Trần Phu nhân — Thân mẫu Ức Trai Nguyễn Trãi",
        gioi_tinh: "Nữ",
        ngay_sinh: "Khoảng 1360",
        con_song: false,
        ngay_mat_am: "20/10",
        ngay_mat_duong: "1390",
        vo_chong: "Thái học sinh Nguyễn Phi Khanh (Nguyễn Ứng Long)",
        mo_phan: "Nhị Khê, huyện Thường Tín, Hà Nội",
        danh_hieu: "Thân Mẫu Danh Nhân Văn Hóa Thế Giới Nguyễn Trãi",
        so_vang: true,
        tieu_su: "Ái nữ Đại tư đồ Trần Nguyên Đán, truyền lại khí phách Đông A và tâm hồn nhân nghĩa cho người con kiệt xuất Nguyễn Trãi.",
        cong_duc: "Sinh thành và hun đúc nhân cách Đại anh hùng dân tộc Nguyễn Trãi."
    },

    /* =================== CHI HỌ TRẦN LÃNG NAM (ĐỜI 6 -> ĐỜI 24, NỐI TRỰC HỆ TỪ AN SINH VƯƠNG TL_05) =================== */
    {
        id: "LN_06_Tri",
        parent_id: "TL_05",
        doi_thu: 6,
        thu_tu: 4,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Trần Trí",
        ten_hieu: "Cụ Tổ Trần Trí — Thượng Tổ Chi Họ Trần Lãng Nam",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1235",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Khu lăng mộ An Sinh, Đông Triều, Quảng Ninh",
        danh_hieu: "Vương Tử Triều Trần — Thượng Tổ Nhánh Lãng Nam",
        so_vang: true,
        tieu_su: "Con trai An Sinh Vương Trần Liễu, anh em ruột với Hưng Đạo Đại Vương Trần Quốc Tuấn và Tuệ Trung Thượng Sĩ Trần Tung. Cụ phụng dưỡng phụ vương và trông coi điền trang duyên hải.",
        cong_duc: "Khởi nguồn huyết mạch truyền thừa xuống Chi Họ Trần Lãng Nam."
    },
    {
        id: "LN_07_QuocHien",
        parent_id: "LN_06_Tri",
        doi_thu: 7,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Trần Quốc Hiển",
        ten_hieu: "Cụ Quốc Hiển — Khởi Tổ Chi Họ Trần Lãng Nam",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1260",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Khu lăng tẩm Cồn Cả, xã Cát Thành, huyện Trực Ninh, tỉnh Nam Định",
        danh_hieu: "Khởi Tổ Chi Họ Trần Lãng Nam",
        so_vang: true,
        tieu_su: "Con trai Cụ Trần Trí. Qua biến cố lịch sử cuối thế kỷ XIV (1381), chi tộc tạm lánh nạn đổi chữ để bảo toàn huyết thống vương tộc, dời về vùng bãi bồi Cồn Cả (Trực Ninh, Nam Định) khai hoang lập ấp, mở đầu cơ nghiệp Chi Họ Trần Lãng Nam (nguyên thôn Lãng Nam, tổng Ninh Cường, xã Trực Cường, Trực Ninh, Nam Định — nay thuộc thôn Đồng Thái, xã Ninh Cường).",
        cong_duc: "Khai khẩn đất bãi phù sa ven sông Ninh Cơ, bảo tồn huyết mạch tông thất Đông A truyền đời tại quê hương Lãng Nam."
    },
    {
        id: "LN_07_QuocToan",
        parent_id: "LN_06_Tri",
        doi_thu: 7,
        thu_tu: 2,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: false,
        ho_ten: "Trần Quốc Toản",
        ten_hieu: "Vương tôn Quốc Toản",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1258",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân vương tộc",
        mo_phan: "Đất tổ An Sinh",
        danh_hieu: "Vương tôn Triều Trần",
        so_vang: false,
        tieu_su: "Con Cụ Trần Trí, anh em với Cụ Trần Quốc Hiển.",
        cong_duc: "Gìn giữ gia phong tôn thất."
    },
    {
        id: "LN_07_QuocUat",
        parent_id: "LN_06_Tri",
        doi_thu: 7,
        thu_tu: 3,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: false,
        ho_ten: "Trần Quốc Uất (Nhánh Cụ Trí)",
        ten_hieu: "Vương tôn Quốc Uất",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1262",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ An Sinh",
        danh_hieu: "Vương tôn Triều Trần",
        so_vang: false,
        tieu_su: "Con Cụ Trần Trí.",
        cong_duc: ""
    },
    {
        id: "LN_07_QuocTang",
        parent_id: "LN_06_Tri",
        doi_thu: 7,
        thu_tu: 4,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: false,
        ho_ten: "Trần Quốc Tảng (Nhánh Cụ Trí)",
        ten_hieu: "Vương tôn Quốc Tảng",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1264",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ An Sinh",
        danh_hieu: "Vương tôn Triều Trần",
        so_vang: false,
        tieu_su: "Con Cụ Trần Trí.",
        cong_duc: ""
    },
    {
        id: "LN_07_QuocNghia",
        parent_id: "LN_06_Tri",
        doi_thu: 7,
        thu_tu: 5,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: false,
        ho_ten: "Trần Quốc Nghĩa",
        ten_hieu: "Vương tôn Quốc Nghĩa",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1266",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ An Sinh",
        danh_hieu: "Vương tôn Triều Trần",
        so_vang: false,
        tieu_su: "Con Cụ Trần Trí.",
        cong_duc: ""
    },
    {
        id: "LN_07_CCTrinh",
        parent_id: "LN_06_Tri",
        doi_thu: 7,
        thu_tu: 6,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: false,
        ho_ten: "Công Chúa Trinh",
        ten_hieu: "Quận Chúa Hoàng Tộc",
        gioi_tinh: "Nữ",
        ngay_sinh: "Khoảng 1268",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phò mã Hoàng thất",
        mo_phan: "Khu lăng mộ hoàng tộc",
        danh_hieu: "Quận Chúa Triều Trần",
        so_vang: false,
        tieu_su: "Con gái Cụ Trần Trí, đoan trang hiền thục.",
        cong_duc: "Giữ trọn gia giáo vương môn."
    },
    {
        id: "LN_07_CCNguyen",
        parent_id: "LN_06_Tri",
        doi_thu: 7,
        thu_tu: 7,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: false,
        ho_ten: "Công Chúa Nguyên",
        ten_hieu: "Quận Chúa Phu nhân",
        gioi_tinh: "Nữ",
        ngay_sinh: "Khoảng 1270",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Danh tướng triều Trần",
        mo_phan: "Phù Ủng, Hưng Yên",
        danh_hieu: "Quận Chúa Triều Trần",
        so_vang: false,
        tieu_su: "Con gái Cụ Trần Trí.",
        cong_duc: "Phù trợ phu quân bảo quốc an dân."
    },
    {
        id: "LN_08_VoVi",
        parent_id: "LN_07_QuocHien",
        doi_thu: 8,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Vô Vi",
        ten_hieu: "Đệ Bát Thế Tổ Hiệu Vô Vi",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1290",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Vùng đất Cồn Cả, Trực Ninh, Nam Định",
        danh_hieu: "Đệ Bát Thế Tổ Chi Lãng Nam",
        so_vang: false,
        tieu_su: "Con trai trưởng Cụ Quốc Hiển. Tu dưỡng đạo đức thanh cao, lấy hiệu Vô Vi, truyền dạy con cháu lấy nông tang và hiếu đễ làm gốc.",
        cong_duc: "Kế thừa tông mạch Chi Họ Trần Lãng Nam."
    },
    {
        id: "LN_08_QuangHuy",
        parent_id: "LN_07_QuocHien",
        doi_thu: 8,
        thu_tu: 2,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: false,
        ho_ten: "Cụ Quang Huy",
        ten_hieu: "Tiền nhân Đời 8",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1292",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Khu mộ tổ Cồn Cả, Trực Ninh, Nam Định",
        danh_hieu: "Tiền Nhân Đời 8",
        so_vang: false,
        tieu_su: "Con Cụ Quốc Hiển, em ruột Cụ Tổ Vô Vi.",
        cong_duc: ""
    },
    {
        id: "LN_09_DucNghi",
        parent_id: "LN_08_VoVi",
        doi_thu: 9,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Đức Nghị",
        ten_hieu: "Đệ Cửu Thế Tổ",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1320",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Nghĩa trang cổ Họ Trần, Trực Ninh, Nam Định",
        danh_hieu: "Đệ Cửu Thế Tổ",
        so_vang: false,
        tieu_su: "Con Cụ Tổ Vô Vi, đức độ nghiêm nghị khoan hòa.",
        cong_duc: "Gìn giữ nếp nhà hiếu nghĩa."
    },
    {
        id: "LN_10_ChinhDao",
        parent_id: "LN_09_DucNghi",
        doi_thu: 10,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Chính Đạo",
        ten_hieu: "Đệ Thập Thế Tổ",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1350",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Chính thất Phu nhân",
        mo_phan: "Vùng đất cổ Trực Ninh, Nam Định",
        danh_hieu: "Đệ Thập Thế Tổ",
        so_vang: false,
        tieu_su: "Con Cụ Đức Nghị, lấy chính đạo làm gia huấn dạy con cháu.",
        cong_duc: ""
    },
    {
        id: "LN_11_ChanTu",
        parent_id: "LN_10_ChinhDao",
        doi_thu: 11,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Chân Tu",
        ten_hieu: "Thế Tổ Đời 11",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1380",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 11",
        so_vang: false,
        tieu_su: "Con Cụ Chính Đạo, cần lao chất phác, tích thiện tu nhân.",
        cong_duc: ""
    },
    {
        id: "LN_12_CungChinh",
        parent_id: "LN_11_ChanTu",
        doi_thu: 12,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Cung Chính",
        ten_hieu: "Thế Tổ Đời 12",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1410",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 12",
        so_vang: false,
        tieu_su: "Con Cụ Chân Tu, khiêm cung chính trực.",
        cong_duc: ""
    },
    {
        id: "LN_13_CungDung",
        parent_id: "LN_12_CungChinh",
        doi_thu: 13,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Cung Dũng",
        ten_hieu: "Thế Tổ Đời 13",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1440",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 13",
        so_vang: false,
        tieu_su: "Con Cụ Cung Chính, văn võ kiêm toàn, bảo vệ hương thôn.",
        cong_duc: ""
    },
    {
        id: "LN_14_QuangTa",
        parent_id: "LN_13_CungDung",
        doi_thu: 14,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Quang Tá",
        ten_hieu: "Thế Tổ Đời 14",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1470",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 14",
        so_vang: false,
        tieu_su: "Con Cụ Cung Dũng, mở mang điền trang bãi bồi ven sông.",
        cong_duc: ""
    },
    {
        id: "LN_15_DinhBa",
        parent_id: "LN_14_QuangTa",
        doi_thu: 15,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Đình Bá",
        ten_hieu: "Thế Tổ Đời 15",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1500",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 15",
        so_vang: false,
        tieu_su: "Con Cụ Quang Tá, bậc trưởng lão uy tín trong hương ước làng xã.",
        cong_duc: ""
    },
    {
        id: "LN_16_KimLan",
        parent_id: "LN_15_DinhBa",
        doi_thu: 16,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Kim Lan",
        ten_hieu: "Thế Tổ Đời 16",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1530",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 16",
        so_vang: false,
        tieu_su: "Con Cụ Đình Bá, gia đạo hòa mục, trọng nghĩa tình.",
        cong_duc: ""
    },
    {
        id: "LN_17_NghiPhon",
        parent_id: "LN_16_KimLan",
        doi_thu: 17,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Nghi Phồn",
        ten_hieu: "Thế Tổ Đời 17",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1560",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 17",
        so_vang: false,
        tieu_su: "Con Cụ Kim Lan, con cháu ngày một đông đúc phồn vinh.",
        cong_duc: ""
    },
    {
        id: "LN_18_HuyMao",
        parent_id: "LN_17_NghiPhon",
        doi_thu: 18,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Tổ Huy Mão",
        ten_hieu: "Thế Tổ Đời 18",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1590",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Phu nhân",
        mo_phan: "Đất tổ Lãng Nam, Trực Ninh, Nam Định",
        danh_hieu: "Thế Tổ Đời 18",
        so_vang: false,
        tieu_su: "Con Cụ Nghi Phồn; đương thời năm Kỷ Tỵ (1629) trong họ có bài thơ cổ ca ngợi vùng đất thôn Cường — Lãng Nam phù sa trù phú.",
        cong_duc: ""
    },
    {
        id: "LN_19_QuyenTu",
        parent_id: "LN_18_HuyMao",
        doi_thu: 19,
        thu_tu: 1,
        chi_nhanh: "Chi Họ Trần Lãng Nam",
        truc_chinh: true,
        ho_ten: "Cụ Ông Quyền Tự",
        ten_hieu: "Hiệu Tự Quân — Tiền Nhân Phụng Tự Đời 19",
        gioi_tinh: "Nam",
        ngay_sinh: "Cuối thế kỷ XVIII",
        con_song: false,
        ngay_mat_am: "15/05",
        ngay_mat_duong: "",
        vo_chong: "Cụ Bà Phu nhân (Kỵ nhật 22/01 Âm lịch)",
        mo_phan: "Nghĩa trang xứ Đồng Lãng Nam, xã Ninh Cường, Trực Ninh, Nam Định",
        danh_hieu: "Tiền Nhân Phụng Tự — Đời 19",
        so_vang: true,
        tieu_su: "Bậc tiền bối Đời thứ 19 của Chi Họ Trần Lãng Nam, giữ quyền tự phụng thờ hương hỏa tổ tiên. Ngày giỗ Cụ Ông là 15 tháng 5 Âm lịch, ngày giỗ Cụ Bà là 22 tháng Giêng Âm lịch hằng năm được toàn chi trang trọng hành lễ.",
        cong_duc: "Gìn giữ ngọn đèn hương hỏa Từ Đường Chi Họ Trần Lãng Nam truyền lại cho muôn đời sau."
    },
    {
        id: "LN_20_ChiHoa",
        parent_id: "LN_19_QuyenTu",
        doi_thu: 20,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa",
        truc_chinh: true,
        ho_ten: "Trần Văn Hòa (Cụ Chí Hòa)",
        ten_hieu: "Hiệu Chí Hòa — Tiền Chi Trần Văn Hòa",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1885",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà cả: Trần Quý Lương (Kỵ 12/04 ÂL); Bà hai: Trần Thị Yêm (Kỵ 16/02 ÂL)",
        mo_phan: "Khu lăng mộ Lãng Nam, xã Trực Cường, huyện Trực Ninh, tỉnh Nam Định",
        danh_hieu: "Cụ Tổ Phân Nhánh Chí Hòa — Đời 20",
        so_vang: true,
        tieu_su: "Cụ Chí Hòa (Trần Văn Hòa) là bậc Thủy tổ của Phân nhánh Cụ Chí Hòa thuộc Chi Họ Trần Lãng Nam. Cụ tính tình khoan hòa nhân hậu, cần kiệm gây dựng cơ nghiệp. Cụ Bà cả là Trần Quý Lương (kỵ 12/04 ÂL); Cụ Bà hai là Trần Thị Yêm (kỵ 16/02 ÂL). Cụ sinh hạ 3 người con trai lập thành 3 cành lớn: Cành ông Long, Cành ông Thịnh và Cành ông Vượng.",
        cong_duc: "Khởi dựng Phân nhánh Cụ Chí Hòa sum suê phúc ấm truyền cho 3 cành con cháu."
    },

    /* =================== ĐỜI 21: BA CÀNH CON CỤ CHÍ HÒA =================== */
    {
        id: "LN_21_Long",
        parent_id: "LN_20_ChiHoa",
        doi_thu: 21,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Long",
        truc_chinh: true,
        ho_ten: "Trần Đức Long",
        ten_hieu: "Cụ Cả Long — Trưởng Cành Đời 21",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1915",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Cụ Bà Long (Chính thất)",
        mo_phan: "Nghĩa trang Lãng Nam, Trực Cường, Trực Ninh, Nam Định",
        danh_hieu: "Trưởng Cành Cụ Chí Hòa — Đời 21",
        so_vang: false,
        tieu_su: "Con trai trưởng Cụ Chí Hòa, chăm lo phụng dưỡng cha mẹ và gìn giữ hương khói từ đường.",
        cong_duc: "Đứng đầu cành trưởng Phân nhánh Cụ Chí Hòa."
    },
    {
        id: "LN_21_Thinh",
        parent_id: "LN_20_ChiHoa",
        doi_thu: 21,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Thịnh",
        ten_hieu: "Cụ Hai Thịnh — Cành Thứ Hai Đời 21",
        gioi_tinh: "Nam",
        ngay_sinh: "Khoảng 1918",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Cụ Bà Thịnh (Chính thất)",
        mo_phan: "Nghĩa trang Lãng Nam, Trực Cường, Trực Ninh, Nam Định",
        danh_hieu: "Trưởng Cành Hai — Đời 21",
        so_vang: false,
        tieu_su: "Con trai thứ hai Cụ Chí Hòa, hiền lương chất phác, con cháu đông đúc thuận hòa.",
        cong_duc: "Gây dựng Cành ông Thịnh phát triển vững mạnh."
    },
    {
        id: "LN_21_Vuong",
        parent_id: "LN_20_ChiHoa",
        doi_thu: 21,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: true,
        ho_ten: "Trần Đức Vượng",
        ten_hieu: "Cụ Ba Vượng — Cành Thứ Ba Đời 21",
        gioi_tinh: "Nam",
        ngay_sinh: "1924",
        con_song: false,
        ngay_mat_am: "21/07",
        ngay_mat_duong: "29/08/1983",
        vo_chong: "Cụ Bà Phạm Thị Nguyệt Em (1930 – Kỵ 18/03 ÂL, thọ 69 tuổi)",
        mo_phan: "Nghĩa trang quê nhà Lãng Nam (Đồng Thái, Ninh Cường, Trực Ninh, Nam Định)",
        danh_hieu: "Trưởng Cành Ba — Đời 21 (Chi Họ Trần Lãng Nam)",
        so_vang: true,
        tieu_su: "Con trai thứ ba Cụ Chí Hòa (Chi Họ Trần Lãng Nam). Cụ sinh năm 1924, tạ thế ngày 21 tháng 7 năm Quý Hợi (1983), hưởng thọ 59 tuổi. Cụ Bà Phạm Thị Nguyệt Em sinh năm 1930, tạ thế ngày 18 tháng 3 năm Kỷ Mão (1999), hưởng thọ 69 tuổi. Hai Cụ trọn đạo phu thê nhân đức, sinh hạ và nuôi dạy 9 người con Đời thứ 22 theo thứ tự từ chị cả xuống em út gồm: Trần Thị Xuân, Trần Thị Yến, Trần Thị Thanh, Trần Văn Hưng, Trần Văn Cát, Trần Thị Bưởi, Trần Thị Xê, Trần Thị Đào và Trần Thị Mận.",
        cong_duc: "Đặt nền móng hiếu học, nghĩa tình cho 9 nhánh con cháu Cành Cụ Trần Đức Vượng thuộc Chi Họ Trần Lãng Nam."
    },

    /* =================== ĐỜI 22 =================== */
    {
        id: "LN_22_Cung",
        parent_id: "LN_21_Long",
        doi_thu: 22,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Long",
        truc_chinh: false,
        ho_ten: "Trần Văn Cung",
        ten_hieu: "Ông Cung",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Cung",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Nhánh ông Long",
        so_vang: false,
        tieu_su: "Con trai Cụ Trần Đức Long.",
        cong_duc: ""
    },
    {
        id: "LN_22_Khiem",
        parent_id: "LN_21_Long",
        doi_thu: 22,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Long",
        truc_chinh: false,
        ho_ten: "Trần Văn Khiêm",
        ten_hieu: "Ông Khiêm",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Khiêm",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Nhánh ông Long",
        so_vang: false,
        tieu_su: "Con trai Cụ Trần Đức Long.",
        cong_duc: ""
    },
    {
        id: "LN_22_Nhuan",
        parent_id: "LN_21_Thinh",
        doi_thu: 22,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Nhuận",
        ten_hieu: "Ông Nhuận",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Nhuận",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Nhánh ông Thịnh",
        so_vang: false,
        tieu_su: "Con trai Cụ Trần Văn Thịnh.",
        cong_duc: ""
    },
    {
        id: "LN_22_Khien",
        parent_id: "LN_21_Thinh",
        doi_thu: 22,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Khiên",
        ten_hieu: "Ông Khiên — Trưởng Cành Ông Trần Văn Khiên",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Khiên",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Thịnh)",
        so_vang: true,
        tieu_su: "Con trai thứ hai của Cụ Trần Văn Thịnh (Chi Họ Trần Lãng Nam). Sinh hạ và nuôi dạy 8 người con Đời thứ 23 (Trần Văn Đại, Trần Thị Chung, Trần Văn Thưởng, Trần Thị Phòng, Trần Văn Mạnh, Trần Văn Tuấn, Trần Văn Văn, Trần Văn Minh) cùng 16 cháu nội Đời 24 và 11 chắt nội Đời 25 sum vầy, hiếu thuận.",
        cong_duc: "Vun đắp Cành ông Trần Văn Khiên (35 hậu duệ Đời 23 – Đời 25) đoàn kết, giữ gìn gia phong Chi Họ Trần Lãng Nam."
    },
    {
        id: "LN_22_Hung_T",
        parent_id: "LN_21_Thinh",
        doi_thu: 22,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Hùng",
        ten_hieu: "Ông Hùng (Nhánh Thịnh)",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Hùng",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Nhánh ông Thịnh",
        so_vang: false,
        tieu_su: "Con trai Cụ Trần Văn Thịnh.",
        cong_duc: ""
    },
    /* ===== 9 NGƯỜI CON ĐỜI 22 CỦA CỤ TRẦN ĐỨC VƯỢNG (TỪ CHỊ CẢ THỨ 1 ĐẾN EM ÚT THỨ 9) ===== */
    {
        id: "LN_22_Xuan_V",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Xuân",
        ten_hieu: "Thứ 1 (Chị cả) — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Trực Ninh, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con gái cả (thứ 1) của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em — Chi Họ Trần Lãng Nam.",
        cong_duc: ""
    },
    {
        id: "LN_22_Yen_V",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Yến",
        ten_hieu: "Thứ 2 — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Nghĩa trang quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con gái thứ 2 của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em — Chi Họ Trần Lãng Nam (Đã mất, ngày kỵ nhật đang cập nhật).",
        cong_duc: ""
    },
    {
        id: "LN_22_Thanh_V",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Thanh",
        ten_hieu: "Thứ 3 — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Nghĩa trang quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con gái thứ 3 của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em — Chi Họ Trần Lãng Nam (Đã mất, ngày kỵ nhật đang cập nhật).",
        cong_duc: ""
    },
    {
        id: "LN_22_Hung",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 4,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: true,
        ho_ten: "Trần Văn Hưng",
        ten_hieu: "Thứ 4 (Trưởng nam) — Trưởng Cành Ông Vượng",
        gioi_tinh: "Nam",
        ngay_sinh: "1957",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Nguyễn Thị Hạt (Sinh năm 1959, quê Đồng Thái, Ninh Cường)",
        mo_phan: "Thôn Đồng Thái, xã Ninh Cường (Lãng Nam, Trực Cường, Trực Ninh, Nam Định)",
        danh_hieu: "Trưởng Cành Ông Vượng — Đời 22 (Chi Họ Trần Lãng Nam)",
        so_vang: true,
        tieu_su: "Con thứ 4 (trưởng nam) của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em, sinh năm 1957. Cùng Phu nhân là Bà Nguyễn Thị Hạt (sinh năm 1959) cần kiệm mẫu mực, nuôi dạy 4 người con Đời thứ 23 (Trần Văn Thoan, Trần Văn Thuần, Trần Văn Thế, Trần Thị Huyền) trưởng thành, hiếu thảo, thành đạt.",
        cong_duc: "Chăm lo việc họ, gắn kết con cháu Chi Họ Trần Lãng Nam hướng về cội nguồn Tiên Tổ."
    },
    {
        id: "LN_22_Cat",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 5,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Văn Cát",
        ten_hieu: "Thứ 5 (Thứ nam) — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nam",
        ngay_sinh: "1959",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "2015",
        vo_chong: "Bà Phạm Thị Biên",
        mo_phan: "Nghĩa trang quê nhà Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con thứ 5 (thứ nam) của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em, sinh năm 1959, mất năm 2015 (ngày kỵ nhật đang cập nhật). Hiền hòa chất phác, thương yêu con cháu họ hàng.",
        cong_duc: ""
    },
    {
        id: "LN_22_Buoi_V",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 6,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Bưởi",
        ten_hieu: "Thứ 6 — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Trực Ninh, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con gái thứ 6 của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em — Chi Họ Trần Lãng Nam.",
        cong_duc: ""
    },
    {
        id: "LN_22_Xe_V",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 7,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Xê",
        ten_hieu: "Thứ 7 — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Trực Ninh, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con gái thứ 7 của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em — Chi Họ Trần Lãng Nam.",
        cong_duc: ""
    },
    {
        id: "LN_22_Dao_V",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 8,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Đào",
        ten_hieu: "Thứ 8 — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam, Ninh Cường, Trực Ninh, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con gái thứ 8 của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em — Chi Họ Trần Lãng Nam.",
        cong_duc: ""
    },
    {
        id: "LN_22_Man_V",
        parent_id: "LN_21_Vuong",
        doi_thu: 22,
        thu_tu: 9,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Mận",
        ten_hieu: "Thứ 9 (Em út) — Cành Cụ Trần Đức Vượng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Nghĩa trang quê hương Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Đời thứ 22 — Chi Họ Trần Lãng Nam (Nhánh ông Vượng)",
        so_vang: false,
        tieu_su: "Con gái út (thứ 9) của Cụ Trần Đức Vượng và Cụ Bà Phạm Thị Nguyệt Em — Chi Họ Trần Lãng Nam (Đã mất, ngày kỵ nhật đang cập nhật).",
        cong_duc: ""
    },

    /* =================== ĐỜI 23 =================== */
    {
        id: "LN_23_Thanh",
        parent_id: "LN_22_Cung",
        doi_thu: 23,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Long",
        truc_chinh: false,
        ho_ten: "Trần Văn Thành",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Cung.",
        cong_duc: ""
    },
    {
        id: "LN_23_Khoa",
        parent_id: "LN_22_Khiem",
        doi_thu: 23,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Long",
        truc_chinh: false,
        ho_ten: "Trần Văn Khoa",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Khiêm.",
        cong_duc: ""
    },
    {
        id: "LN_23_Huynh",
        parent_id: "LN_22_Nhuan",
        doi_thu: 23,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Huỳnh",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Nhuận.",
        cong_duc: ""
    },
    {
        id: "LN_23_Hoang_N",
        parent_id: "LN_22_Nhuan",
        doi_thu: 23,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Hoằng",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Nhuận.",
        cong_duc: ""
    },
    {
        id: "LN_23_Huyen_N",
        parent_id: "LN_22_Nhuan",
        doi_thu: 23,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Huyến",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Nhuận.",
        cong_duc: ""
    },
    {
        id: "LN_23_Huan_N",
        parent_id: "LN_22_Nhuan",
        doi_thu: 23,
        thu_tu: 4,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Huấn",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Nhuận.",
        cong_duc: ""
    },
    {
        id: "LN_23_Huyen2_N",
        parent_id: "LN_22_Nhuan",
        doi_thu: 23,
        thu_tu: 5,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Huyên",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Nhuận.",
        cong_duc: ""
    },
    {
        id: "LN_23_Hoan_N",
        parent_id: "LN_22_Nhuan",
        doi_thu: 23,
        thu_tu: 6,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Hoan",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Nhuận.",
        cong_duc: ""
    },
    /* ===== CÀNH ÔNG TRẦN VĂN KHIÊN (ĐỜI 22) — ĐẦY ĐỦ 8 CON ĐỜI 23, 16 CHÁU ĐỜI 24 & 11 CHẮT ĐỜI 25 (35 VỊ) ===== */
    {
        id: "LN_23_Dai",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Đại",
        ten_hieu: "Con thứ 1 ông Trần Văn Khiên",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai cả của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam). Sinh hạ 4 người con Đời 24 gồm: Trần Thị Ngát, Trần Thị Nga, Trần Văn Dương và Trần Văn Dưỡng.",
        cong_duc: ""
    },
    {
        id: "LN_23_Chung_K",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Chung",
        ten_hieu: "Con thứ 2 ông Trần Văn Khiên",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái thứ hai của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_23_Thuong",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Thưởng",
        ten_hieu: "Con thứ 3 ông Trần Văn Khiên",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: false,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Nghĩa trang quê nhà Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai thứ ba của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam). Sinh hạ 2 người con gái Đời 24 là Trần Thị Hoa và Trần Thị Phượng.",
        cong_duc: ""
    },
    {
        id: "LN_23_Phong_K",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 4,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Phòng",
        ten_hieu: "Con thứ 4 ông Trần Văn Khiên",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái thứ tư của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_23_Manh",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 5,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Mạnh",
        ten_hieu: "Con thứ 5 ông Trần Văn Khiên",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai thứ năm của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam). Sinh hạ 2 người con trai Đời 24 là Trần Văn Chuẩn và Trần Văn Chỉnh.",
        cong_duc: ""
    },
    {
        id: "LN_23_Tuan",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 6,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Tuấn",
        ten_hieu: "Con thứ 6 ông Trần Văn Khiên",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai thứ sáu của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam). Sinh hạ 3 người con Đời 24 gồm: Trần Thị Thim, Trần Văn Công và Trần Văn Trình.",
        cong_duc: ""
    },
    {
        id: "LN_23_Van",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 7,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Văn",
        ten_hieu: "Con thứ 7 ông Trần Văn Khiên",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai thứ bảy của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam). Sinh hạ 3 người con Đời 24 gồm: Trần Văn Phóng, Trần Thị Lan và Trần Thị Vy.",
        cong_duc: ""
    },
    {
        id: "LN_23_Minh_K",
        parent_id: "LN_22_Khien",
        doi_thu: 23,
        thu_tu: 8,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Minh",
        ten_hieu: "Con thứ 8 ông Trần Văn Khiên",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai út của ông Trần Văn Khiên (Chi Họ Trần Lãng Nam). Sinh hạ 2 người con trai Đời 24 là Trần Văn Chính và Trần Văn Nghĩa.",
        cong_duc: ""
    },
    {
        id: "LN_23_Hiep",
        parent_id: "LN_22_Hung_T",
        doi_thu: 23,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Hiệp",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Hùng.",
        cong_duc: ""
    },
    {
        id: "LN_23_Dien1",
        parent_id: "LN_22_Hung_T",
        doi_thu: 23,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Điến",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Hùng.",
        cong_duc: ""
    },
    {
        id: "LN_23_Dien2",
        parent_id: "LN_22_Hung_T",
        doi_thu: 23,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Điển",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Hùng.",
        cong_duc: ""
    },
    {
        id: "LN_23_Thoan",
        parent_id: "LN_22_Hung",
        doi_thu: 23,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: true,
        ho_ten: "Trần Văn Thoan",
        ten_hieu: "Trưởng nam — Đời 23",
        gioi_tinh: "Nam",
        ngay_sinh: "10/05/1979",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Vũ Thị Thúy (Sinh năm 1987, Bảo Lộc, Lâm Đồng)",
        mo_phan: "Quê quán Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Hậu duệ Đời 23 — Trưởng nam ông Trần Văn Hưng",
        so_vang: true,
        tieu_su: "Con trai trưởng của ông Trần Văn Hưng và bà Nguyễn Thị Hạt, sinh ngày 10/05/1979. Cùng phu nhân Vũ Thị Thúy xây dựng gia đình hạnh phúc, sinh hạ 2 con là Trần Anh Đức và Trần Ngọc Trang.",
        cong_duc: "Đóng góp tích cực tôn tạo Từ Đường và kết nối việc họ."
    },
    {
        id: "LN_23_Thuan",
        parent_id: "LN_22_Hung",
        doi_thu: 23,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: true,
        ho_ten: "Trần Văn Thuần",
        ten_hieu: "Thứ nam — Khởi xướng & Số hóa Gia Phả Họ Trần Việt Nam",
        gioi_tinh: "Nam",
        ngay_sinh: "05/10/1981",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Tô Thị Mến (Sinh ngày 03/03/1983, Tam Hưng, Thanh Oai, Hà Nội)",
        mo_phan: "Hà Nội • Quê gốc: Chi Họ Trần Lãng Nam, Ninh Cường, Trực Ninh, Nam Định",
        danh_hieu: "Khởi Xướng & Số Hóa Gia Phả Họ Trần Việt Nam — Hậu Duệ Đời 23 (ĐT/Zalo: 0977.181.611)",
        so_vang: true,
        tieu_su: "Con trai thứ hai của ông Trần Văn Hưng và bà Nguyễn Thị Hạt, sinh ngày 05/10/1981. Là người tâm huyết khởi xướng, khảo cứu phả điệp và xây dựng trọn bộ Website Gia Phả Số đa nền tảng (Offline-first / PWA) cho GIA PHẢ HỌ TRẦN VIỆT NAM và Chi Họ Trần Lãng Nam. Phu nhân là bà Tô Thị Mến (sinh 03/03/1983, quê hương Nhân Lý, Tam Hưng, Thanh Oai, Hà Nội), vợ chồng hòa thuận, sinh hạ 3 người con gái chăm ngoan hiếu học: Trần Ngọc Anh, Trần Thúy Vân và Trần Kim Khánh.",
        cong_duc: "Khởi xướng & Số hóa trọn bộ Gia Phả Họ Trần Việt Nam chạy 100% ngoại tuyến lưu truyền vạn thế."
    },
    {
        id: "LN_23_The",
        parent_id: "LN_22_Hung",
        doi_thu: 23,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Văn Thế",
        ten_hieu: "Tam nam — Đời 23",
        gioi_tinh: "Nam",
        ngay_sinh: "12/01/1983",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Bà Mai Thanh Nga (Sinh năm 1983, Phú Lãm, Hà Đông, Hà Nội)",
        mo_phan: "Hà Nội • Quê gốc: Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: true,
        tieu_su: "Con trai thứ ba của ông Trần Văn Hưng và bà Nguyễn Thị Hạt, sinh ngày 12/01/1983. Kết duyên cùng bà Mai Thanh Nga, sinh hạ 2 con trai là Trần Quang Minh và Trần Phúc Nguyên.",
        cong_duc: "Chung tay phụng sự từ đường và gắn kết anh em nội tộc."
    },
    {
        id: "LN_23_Huyen",
        parent_id: "LN_22_Hung",
        doi_thu: 23,
        thu_tu: 4,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Huyền",
        ten_hieu: "Út nữ — Đời 23",
        gioi_tinh: "Nữ",
        ngay_sinh: "1988",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "Xuất giá tại Chúc Sơn, Chương Mỹ, Hà Nội",
        mo_phan: "Chúc Sơn, Chương Mỹ, Hà Nội",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con gái út của ông Trần Văn Hưng và bà Nguyễn Thị Hạt, sinh năm 1988, luôn thảo hiền hướng về quê cha đất tổ.",
        cong_duc: "Giữ trọn đạo hiếu với cha mẹ và gia tộc."
    },
    {
        id: "LN_23_Kien",
        parent_id: "LN_22_Cat",
        doi_thu: 23,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Văn Kiên",
        ten_hieu: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Cát và bà Phạm Thị Biên.",
        cong_duc: ""
    },
    {
        id: "LN_23_Trang_C",
        parent_id: "LN_22_Cat",
        doi_thu: 23,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thị Trang",
        ten_hieu: "",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 23",
        so_vang: false,
        tieu_su: "Con gái ông Trần Văn Cát và bà Phạm Thị Biên.",
        cong_duc: ""
    },

    /* =================== ĐỜI 24: THẾ HỆ MẦM XANH =================== */
    {
        id: "LN_24_AnhDuc",
        parent_id: "LN_23_Thoan",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: true,
        ho_ten: "Trần Anh Đức",
        ten_hieu: "Trưởng nam — Đời 24",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê gốc Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Hậu duệ Đời 24",
        so_vang: false,
        tieu_su: "Con trai ông Trần Văn Thoan và bà Vũ Thị Thúy.",
        cong_duc: "Thế hệ kế thừa Đời thứ 24."
    },
    {
        id: "LN_24_Trang",
        parent_id: "LN_23_Thoan",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Ngọc Trang",
        ten_hieu: "Ái nữ — Đời 24",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê gốc Lãng Nam, Ninh Cường, Nam Định",
        danh_hieu: "Hậu duệ Đời 24",
        so_vang: false,
        tieu_su: "Con gái ông Trần Văn Thoan và bà Vũ Thị Thúy.",
        cong_duc: ""
    },
    {
        id: "LN_24_NgocAnh",
        parent_id: "LN_23_Thuan",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Ngọc Anh",
        ten_hieu: "Trưởng nữ — Đời 24",
        gioi_tinh: "Nữ",
        ngay_sinh: "21/10/2008",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Hà Nội",
        danh_hieu: "Hậu duệ Đời 24",
        so_vang: false,
        tieu_su: "Con gái đầu lòng của ông Trần Văn Thuần và bà Tô Thị Mến, sinh ngày 21/10/2008. Chăm ngoan, hiếu học.",
        cong_duc: ""
    },
    {
        id: "LN_24_ThuyVan",
        parent_id: "LN_23_Thuan",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Thúy Vân",
        ten_hieu: "Thứ nữ — Đời 24",
        gioi_tinh: "Nữ",
        ngay_sinh: "26/09/2013",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Hà Nội",
        danh_hieu: "Hậu duệ Đời 24",
        so_vang: false,
        tieu_su: "Con gái thứ hai của ông Trần Văn Thuần và bà Tô Thị Mến, sinh ngày 26/09/2013. Ngoan ngoãn, lễ phép.",
        cong_duc: ""
    },
    {
        id: "LN_24_KimKhanh",
        parent_id: "LN_23_Thuan",
        doi_thu: 24,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Kim Khánh",
        ten_hieu: "Tam nữ — Đời 24",
        gioi_tinh: "Nữ",
        ngay_sinh: "24/12/2017",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Hà Nội",
        danh_hieu: "Hậu duệ Đời 24",
        so_vang: false,
        tieu_su: "Con gái út của ông Trần Văn Thuần và bà Tô Thị Mến, sinh ngày 24/12/2017. Thông minh, đáng yêu.",
        cong_duc: ""
    },
    {
        id: "LN_24_QuangMinh",
        parent_id: "LN_23_The",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Quang Minh",
        ten_hieu: "Trưởng nam — Đời 24",
        gioi_tinh: "Nam",
        ngay_sinh: "2009",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Hà Nội",
        danh_hieu: "Hậu duệ Đời 24",
        so_vang: false,
        tieu_su: "Con trai trưởng của ông Trần Văn Thế và bà Mai Thanh Nga, sinh năm 2009.",
        cong_duc: ""
    },
    {
        id: "LN_24_PhucNguyen",
        parent_id: "LN_23_The",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Vượng",
        truc_chinh: false,
        ho_ten: "Trần Phúc Nguyên",
        ten_hieu: "Thứ nam — Đời 24",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Hà Nội",
        danh_hieu: "Hậu duệ Đời 24",
        so_vang: false,
        tieu_su: "Con trai thứ của ông Trần Văn Thế và bà Mai Thanh Nga.",
        cong_duc: ""
    },

    /* =================== ĐỜI 24 & ĐỜI 25: HẬU DUỆ CÀNH ÔNG TRẦN VĂN KHIÊN (CHI HỌ TRẦN LÃNG NAM) =================== */
    // --- 4 con Đời 24 của ông Trần Văn Đại (LN_23_Dai) ---
    {
        id: "LN_24_Ngat_Dai",
        parent_id: "LN_23_Dai",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Ngát",
        ten_hieu: "Con thứ 1 ông Trần Văn Đại",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái đầu của ông Trần Văn Đại, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_24_Nga_Dai",
        parent_id: "LN_23_Dai",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Nga",
        ten_hieu: "Con thứ 2 ông Trần Văn Đại",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái thứ hai của ông Trần Văn Đại, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_24_Duong_Dai",
        parent_id: "LN_23_Dai",
        doi_thu: 24,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Dương",
        ten_hieu: "Con thứ 3 ông Trần Văn Đại",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai của ông Trần Văn Đại, cháu nội ông Trần Văn Khiên. Sinh hạ 2 người con Đời 25 là Trần Thị Ánh Nguyệt và Trần Đức Duy.",
        cong_duc: ""
    },
    {
        id: "LN_24_Duong2_Dai",
        parent_id: "LN_23_Dai",
        doi_thu: 24,
        thu_tu: 4,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Dưỡng",
        ten_hieu: "Con thứ 4 ông Trần Văn Đại",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai út của ông Trần Văn Đại, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },

    // --- 2 con Đời 24 của ông Trần Văn Thưởng (LN_23_Thuong) ---
    {
        id: "LN_24_Hoa_Thuong",
        parent_id: "LN_23_Thuong",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Hoa",
        ten_hieu: "Con thứ 1 ông Trần Văn Thưởng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái đầu của ông Trần Văn Thưởng, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_24_Phuong_Thuong",
        parent_id: "LN_23_Thuong",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Phượng",
        ten_hieu: "Con thứ 2 ông Trần Văn Thưởng",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái thứ hai của ông Trần Văn Thưởng, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },

    // --- 2 con Đời 24 của ông Trần Văn Mạnh (LN_23_Manh) ---
    {
        id: "LN_24_Chuan_Manh",
        parent_id: "LN_23_Manh",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Chuẩn",
        ten_hieu: "Trưởng nam ông Trần Văn Mạnh",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai cả của ông Trần Văn Mạnh, cháu nội ông Trần Văn Khiên. Sinh hạ 3 người con Đời 25 gồm: Trần Thu Giang, Trần Phương Thảo và Trần Tiến Đạt.",
        cong_duc: ""
    },
    {
        id: "LN_24_Chinh_Manh",
        parent_id: "LN_23_Manh",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Chỉnh",
        ten_hieu: "Thứ nam ông Trần Văn Mạnh",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai thứ hai của ông Trần Văn Mạnh, cháu nội ông Trần Văn Khiên. Sinh hạ 2 người con Đời 25 là Trần Quang Hiếu và Trần Minh Anh.",
        cong_duc: ""
    },

    // --- 3 con Đời 24 của ông Trần Văn Tuấn (LN_23_Tuan) ---
    {
        id: "LN_24_Thim_Tuan",
        parent_id: "LN_23_Tuan",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Thim",
        ten_hieu: "Con thứ 1 ông Trần Văn Tuấn",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái đầu của ông Trần Văn Tuấn, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_24_Cong_Tuan",
        parent_id: "LN_23_Tuan",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Công",
        ten_hieu: "Con thứ 2 ông Trần Văn Tuấn",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai của ông Trần Văn Tuấn, cháu nội ông Trần Văn Khiên. Sinh hạ 2 người con Đời 25 là Trần Gia Bảo và Trần Huyền My.",
        cong_duc: ""
    },
    {
        id: "LN_24_Trinh_Tuan",
        parent_id: "LN_23_Tuan",
        doi_thu: 24,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Trình",
        ten_hieu: "Con thứ 3 ông Trần Văn Tuấn",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai út của ông Trần Văn Tuấn, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },

    // --- 3 con Đời 24 của ông Trần Văn Văn (LN_23_Van) ---
    {
        id: "LN_24_Phong_Van",
        parent_id: "LN_23_Van",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Phóng",
        ten_hieu: "Con thứ 1 ông Trần Văn Văn",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai đầu của ông Trần Văn Văn, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_24_Lan_Van",
        parent_id: "LN_23_Van",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Lan",
        ten_hieu: "Con thứ 2 ông Trần Văn Văn",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái thứ hai của ông Trần Văn Văn, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },
    {
        id: "LN_24_Vy_Van",
        parent_id: "LN_23_Van",
        doi_thu: 24,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Vy",
        ten_hieu: "Con thứ 3 ông Trần Văn Văn",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái út của ông Trần Văn Văn, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },

    // --- 2 con Đời 24 của ông Trần Văn Minh (LN_23_Minh_K) ---
    {
        id: "LN_24_Chinh_Minh",
        parent_id: "LN_23_Minh_K",
        doi_thu: 24,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Chính",
        ten_hieu: "Trưởng nam ông Trần Văn Minh",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai cả của ông Trần Văn Minh, cháu nội ông Trần Văn Khiên. Sinh hạ 2 người con Đời 25 là Trần Phương Quỳnh và Trần Quốc Cường.",
        cong_duc: ""
    },
    {
        id: "LN_24_Nghia_Minh",
        parent_id: "LN_23_Minh_K",
        doi_thu: 24,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Văn Nghĩa",
        ten_hieu: "Thứ nam ông Trần Văn Minh",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 24 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai thứ hai của ông Trần Văn Minh, cháu nội ông Trần Văn Khiên (Chi Họ Trần Lãng Nam).",
        cong_duc: ""
    },

    /* =================== ĐỜI 25: 11 CHẮT NỘI CÀNH ÔNG TRẦN VĂN KHIÊN =================== */
    // --- 2 con Đời 25 của anh Trần Văn Dương (LN_24_Duong_Dai) ---
    {
        id: "LN_25_AnhNguyet",
        parent_id: "LN_24_Duong_Dai",
        doi_thu: 25,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thị Ánh Nguyệt",
        ten_hieu: "Con thứ 1 anh Trần Văn Dương — Đời 25",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái đầu của anh Trần Văn Dương, cháu nội ông Trần Văn Đại, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },
    {
        id: "LN_25_DucDuy",
        parent_id: "LN_24_Duong_Dai",
        doi_thu: 25,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Đức Duy",
        ten_hieu: "Con thứ 2 anh Trần Văn Dương — Đời 25",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai của anh Trần Văn Dương, cháu nội ông Trần Văn Đại, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },

    // --- 3 con Đời 25 của anh Trần Văn Chuẩn (LN_24_Chuan_Manh) ---
    {
        id: "LN_25_ThuGiang",
        parent_id: "LN_24_Chuan_Manh",
        doi_thu: 25,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Thu Giang",
        ten_hieu: "Con thứ 1 anh Trần Văn Chuẩn — Đời 25",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái đầu của anh Trần Văn Chuẩn, cháu nội ông Trần Văn Mạnh, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },
    {
        id: "LN_25_PhuongThao",
        parent_id: "LN_24_Chuan_Manh",
        doi_thu: 25,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Phương Thảo",
        ten_hieu: "Con thứ 2 anh Trần Văn Chuẩn — Đời 25",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái thứ hai của anh Trần Văn Chuẩn, cháu nội ông Trần Văn Mạnh, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },
    {
        id: "LN_25_TienDat",
        parent_id: "LN_24_Chuan_Manh",
        doi_thu: 25,
        thu_tu: 3,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Tiến Đạt",
        ten_hieu: "Con thứ 3 anh Trần Văn Chuẩn — Đời 25",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai út của anh Trần Văn Chuẩn, cháu nội ông Trần Văn Mạnh, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },

    // --- 2 con Đời 25 của anh Trần Văn Chỉnh (LN_24_Chinh_Manh) ---
    {
        id: "LN_25_QuangHieu",
        parent_id: "LN_24_Chinh_Manh",
        doi_thu: 25,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Quang Hiếu",
        ten_hieu: "Con thứ 1 anh Trần Văn Chỉnh — Đời 25",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai đầu của anh Trần Văn Chỉnh, cháu nội ông Trần Văn Mạnh, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },
    {
        id: "LN_25_MinhAnh",
        parent_id: "LN_24_Chinh_Manh",
        doi_thu: 25,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Minh Anh",
        ten_hieu: "Con thứ 2 anh Trần Văn Chỉnh — Đời 25",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con thứ hai của anh Trần Văn Chỉnh, cháu nội ông Trần Văn Mạnh, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },

    // --- 2 con Đời 25 của anh Trần Văn Công (LN_24_Cong_Tuan) ---
    {
        id: "LN_25_GiaBao",
        parent_id: "LN_24_Cong_Tuan",
        doi_thu: 25,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Gia Bảo",
        ten_hieu: "Con thứ 1 anh Trần Văn Công — Đời 25",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai đầu của anh Trần Văn Công, cháu nội ông Trần Văn Tuấn, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },
    {
        id: "LN_25_HuyenMy",
        parent_id: "LN_24_Cong_Tuan",
        doi_thu: 25,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Huyền My",
        ten_hieu: "Con thứ 2 anh Trần Văn Công — Đời 25",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái thứ hai của anh Trần Văn Công, cháu nội ông Trần Văn Tuấn, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },

    // --- 2 con Đời 25 của anh Trần Văn Chính (LN_24_Chinh_Minh) ---
    {
        id: "LN_25_PhuongQuynh",
        parent_id: "LN_24_Chinh_Minh",
        doi_thu: 25,
        thu_tu: 1,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Phương Quỳnh",
        ten_hieu: "Con thứ 1 anh Trần Văn Chính — Đời 25",
        gioi_tinh: "Nữ",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con gái đầu của anh Trần Văn Chính, cháu nội ông Trần Văn Minh, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    },
    {
        id: "LN_25_QuocCuong",
        parent_id: "LN_24_Chinh_Minh",
        doi_thu: 25,
        thu_tu: 2,
        chi_nhanh: "Chi Cụ Chí Hòa - Nhánh ông Thịnh",
        truc_chinh: false,
        ho_ten: "Trần Quốc Cường",
        ten_hieu: "Con thứ 2 anh Trần Văn Chính — Đời 25",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        con_song: true,
        ngay_mat_am: "",
        ngay_mat_duong: "",
        vo_chong: "",
        mo_phan: "Quê hương Lãng Nam",
        danh_hieu: "Hậu duệ Đời 25 — Cành ông Trần Văn Khiên",
        so_vang: false,
        tieu_su: "Con trai thứ hai của anh Trần Văn Chính, cháu nội ông Trần Văn Minh, chắt nội ông Trần Văn Khiên.",
        cong_duc: ""
    }
];

/**
 * LỚP LƯU TRỮ INDEXEDDB ĐỘC LẬP CHO GIA PHẢ HỌ TRẦN VIỆT NAM
 */
class HoTranIDBStorage {
    constructor() {
        this.dbName = window.GIA_PHA_CONFIG.db_name;
        this.dbVersion = 1;
        this.db = null;
    }

    async open() {
        if (this.db) return this.db;
        if (!window.indexedDB) return null;

        return new Promise((resolve) => {
            const req = indexedDB.open(this.dbName, this.dbVersion);
            req.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains("members")) {
                    db.createObjectStore("members", { keyPath: "id" });
                }
                if (!db.objectStoreNames.contains("guestbook")) {
                    db.createObjectStore("guestbook", { keyPath: "id", autoIncrement: true });
                }
                if (!db.objectStoreNames.contains("settings")) {
                    db.createObjectStore("settings", { keyPath: "key" });
                }
                if (!db.objectStoreNames.contains("contributions")) {
                    db.createObjectStore("contributions", { keyPath: "id", autoIncrement: true });
                }
            };
            req.onsuccess = (e) => {
                this.db = e.target.result;
                resolve(this.db);
            };
            req.onerror = () => resolve(null);
        });
    }

    async getAllMembers() {
        const db = await this.open();
        if (!db) return [];
        return new Promise((resolve) => {
            const tx = db.transaction("members", "readonly");
            const req = tx.objectStore("members").getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => resolve([]);
        });
    }

    async saveAllMembers(members) {
        const db = await this.open();
        if (!db) return false;
        return new Promise((resolve, reject) => {
            const tx = db.transaction("members", "readwrite");
            const store = tx.objectStore("members");
            store.clear();
            for (const m of members) store.put(m);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => reject(tx.error);
        });
    }

    async putMember(member) {
        const db = await this.open();
        if (!db) return false;
        return new Promise((resolve, reject) => {
            const tx = db.transaction("members", "readwrite");
            const req = tx.objectStore("members").put(member);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    }

    async deleteMember(id) {
        const db = await this.open();
        if (!db) return false;
        return new Promise((resolve, reject) => {
            const tx = db.transaction("members", "readwrite");
            const req = tx.objectStore("members").delete(id);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    }

    async addGuestbookEntry(entry) {
        const db = await this.open();
        if (!db) return false;
        return new Promise((resolve, reject) => {
            const tx = db.transaction("guestbook", "readwrite");
            entry.thoi_gian = entry.thoi_gian || new Date().toISOString();
            const req = tx.objectStore("guestbook").add(entry);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async putGuestbookEntry(entry) {
        const db = await this.open();
        if (!db || !entry) return false;
        return new Promise((resolve) => {
            const tx = db.transaction("guestbook", "readwrite");
            const req = tx.objectStore("guestbook").put(entry);
            req.onsuccess = () => resolve(true);
            req.onerror = () => resolve(false);
        });
    }

    async getAllGuestbook() {
        const db = await this.open();
        if (!db) return [];
        return new Promise((resolve) => {
            const tx = db.transaction("guestbook", "readonly");
            const req = tx.objectStore("guestbook").getAll();
            req.onsuccess = () => {
                const list = req.result || [];
                list.sort((a, b) => new Date(b.thoi_gian) - new Date(a.thoi_gian));
                resolve(list);
            };
            req.onerror = () => resolve([]);
        });
    }

    async addContribution(item) {
        const db = await this.open();
        if (!db) return false;
        return new Promise((resolve, reject) => {
            const tx = db.transaction("contributions", "readwrite");
            item.thoi_gian = item.thoi_gian || new Date().toISOString();
            const req = tx.objectStore("contributions").add(item);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async getAllContributions() {
        const db = await this.open();
        if (!db) return [];
        return new Promise((resolve) => {
            const tx = db.transaction("contributions", "readonly");
            const req = tx.objectStore("contributions").getAll();
            req.onsuccess = () => resolve((req.result || []).reverse());
            req.onerror = () => resolve([]);
        });
    }

    async getSetting(key, defaultValue = null) {
        const db = await this.open();
        if (!db) return defaultValue;
        return new Promise((resolve) => {
            const tx = db.transaction("settings", "readonly");
            const req = tx.objectStore("settings").get(key);
            req.onsuccess = () => {
                if (req.result && req.result.value !== undefined) resolve(req.result.value);
                else resolve(defaultValue);
            };
            req.onerror = () => resolve(defaultValue);
        });
    }

    async setSetting(key, value) {
        const db = await this.open();
        if (!db) return false;
        return new Promise((resolve, reject) => {
            const tx = db.transaction("settings", "readwrite");
            const req = tx.objectStore("settings").put({ key, value });
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    }
}

window.IDBStorage = new HoTranIDBStorage();

/**
 * BỘ QUẢN LÝ DỮ LIỆU GIA PHẢ HỌ TRẦN VIỆT NAM
 */
class FamilyDataManager {
    constructor() {
        this.members = [];
        this.initialized = false;
        this.SYNC_STORAGE_KEY = "hotran_vn2111_synced_members_v1";
    }

    readSyncedLocalStorage() {
        try {
            const raw = localStorage.getItem(this.SYNC_STORAGE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
        } catch (e) {
            return null;
        }
    }

    writeSyncedLocalStorage(list) {
        try {
            localStorage.setItem(this.SYNC_STORAGE_KEY, JSON.stringify(list));
            localStorage.setItem(window.GIA_PHA_CONFIG.storage_prefix + "last_sync_at", new Date().toISOString());
        } catch (e) {}
    }

    /**
     * Kiểm tra an toàn bộ dữ liệu:
     * Nếu thiếu Thủy Tổ (Đời 1), ít hơn số thành viên gốc trong DEFAULT_MEMBERS_HO_TRAN,
     * hoặc bị nhiễm dòng lỗi "Chưa rõ tên" -> coi là bộ nhớ tạm lỗi để tự động nạp lại bản chuẩn!
     */
    isDatasetHealthy(list) {
        if (!Array.isArray(list)) return false;
        const baseCount = Array.isArray(window.DEFAULT_MEMBERS_HO_TRAN) ? window.DEFAULT_MEMBERS_HO_TRAN.length : 1;
        if (list.length < baseCount) return false;
        const hasThuyTo = list.some(m =>
            m && (m.id === "TK_01" || (Number(m.doi_thu) === 1 && m.ho_ten && !String(m.ho_ten).includes("Chưa rõ tên")))
        );
        if (!hasThuyTo) return false;
        const hasCorruptRow = list.some(m => !m || !m.ho_ten || String(m.ho_ten).trim() === "Chưa rõ tên");
        if (hasCorruptRow) return false;
        return true;
    }

    async init() {
        if (this.initialized) return;
        const verKey = window.GIA_PHA_CONFIG.storage_prefix + "data_version";
        let localVer = null;
        try { localVer = localStorage.getItem(verKey); } catch (e) {}
        const syncedLocal = this.readSyncedLocalStorage();
        const storedVersion = localVer || (await window.IDBStorage.getSetting(verKey, null));
        const storedMembers = await window.IDBStorage.getAllMembers();
        const fileVersion = window.GIA_PHA_CONFIG.data_version;

        const oldLegacyTitle = "L\u00E0ng Nam";
        const oldLegacyUpper = "L\u00C0NG NAM";
        const oldLegacyLower = "l\u00E0ng Nam";
        const fixLangNamText = (val) => {
            if (typeof val !== "string" || !val) return val;
            return val
                .split(oldLegacyUpper).join("LÃNG NAM")
                .split(oldLegacyTitle).join("Lãng Nam")
                .split(oldLegacyLower).join("lãng Nam");
        };

        const fixMemberSpelling = (m) => {
            if (!m || typeof m !== "object") return m;
            ["chi_nhanh", "ho_ten", "ten_hieu", "mo_phan", "danh_hieu", "tieu_su", "cong_duc", "vo_chong"].forEach(k => {
                if (typeof m[k] === "string") m[k] = fixLangNamText(m[k]);
            });
            return m;
        };

        const resetToCleanDefault = async (preserveCustomFrom = null) => {
            try { localStorage.removeItem(this.SYNC_STORAGE_KEY); } catch (e) {}
            const baseList = JSON.parse(JSON.stringify(window.DEFAULT_MEMBERS_HO_TRAN));
            const baseIds = new Set(baseList.map(m => m.id));

            // Giữ lại các thành viên thêm mới & các thông tin chi nhánh do người dùng cập nhật trước đó (chuẩn hóa chính tả Lãng Nam)
            if (Array.isArray(preserveCustomFrom)) {
                const baseMap = new Map(baseList.map(m => [m.id, m]));
                preserveCustomFrom.forEach(m => {
                    if (!m || !m.id || !m.ho_ten || String(m.ho_ten).includes("Chưa rõ tên")) return;
                    if (!baseIds.has(m.id)) {
                        if (Number(m.doi_thu) > 1 && m.parent_id) {
                            baseList.push(fixMemberSpelling({ ...m }));
                            baseIds.add(m.id);
                        }
                    } else {
                        const target = baseMap.get(m.id);
                        const branchStr = String(target?.chi_nhanh || "");
                        if (target && (branchStr.includes("Lãng Nam") || branchStr.includes(oldLegacyTitle) || branchStr.includes("Chí Hòa"))) {
                            ["ngay_sinh", "ngay_mat_am", "ngay_mat_duong", "vo_chong", "mo_phan", "tieu_su", "cong_duc"].forEach(field => {
                                if (m[field] && !target[field]) {
                                    target[field] = fixLangNamText(m[field]);
                                }
                            });
                        }
                    }
                });
            }

            this.members = baseList;
            await window.IDBStorage.saveAllMembers(this.members);
            await window.IDBStorage.setSetting(verKey, fileVersion);
            try { localStorage.setItem(verKey, fileVersion); } catch (e) {}
            this.writeSyncedLocalStorage(this.members);
        };

        if (!storedVersion || storedVersion !== fileVersion) {
            await resetToCleanDefault(syncedLocal || storedMembers);
        } else if (this.isDatasetHealthy(syncedLocal)) {
            this.members = syncedLocal;
            await window.IDBStorage.saveAllMembers(this.members);
            await window.IDBStorage.setSetting(verKey, fileVersion);
            try { localStorage.setItem(verKey, fileVersion); } catch (e) {}
        } else if (this.isDatasetHealthy(storedMembers)) {
            this.members = storedMembers;
            try { localStorage.setItem(verKey, fileVersion); } catch (e) {}
            this.writeSyncedLocalStorage(this.members);
        } else {
            // Bộ nhớ tạm bị thiếu Thủy Tổ (Đời 1) hoặc ít hơn số lượng gốc -> Tự động xóa bộ nhớ lỗi & khôi phục chuẩn!
            console.warn("Phát hiện bộ nhớ tạm thiếu Thủy Tổ hoặc ít hơn dữ liệu gốc — Tự động khôi phục từ data_gia_pha.js!");
            await resetToCleanDefault(null);
        }

        // Tự động lắng nghe thay đổi từ tab Quản Trị để cập nhật trực tiếp sang Trang Chính mà không cần tải lại
        window.addEventListener("storage", (ev) => {
            if (ev.key === this.SYNC_STORAGE_KEY && ev.newValue) {
                try {
                    const updated = JSON.parse(ev.newValue);
                    if (Array.isArray(updated) && updated.length > 0) {
                        this.members = updated;
                        this.sortMembers();
                        if (typeof window.switchTab === "function" && window.currentTab) {
                            window.switchTab(window.currentTab);
                        }
                    }
                } catch (e) {}
            }
        });

        // Khởi tạo lưu bút mẫu trang trọng nếu sổ lưu bút đang trống (hoặc tự chuẩn hóa chính tả Lãng Nam cho lưu bút cũ)
        const gb = await window.IDBStorage.getAllGuestbook();
        if (!gb || gb.length === 0) {
            await window.IDBStorage.addGuestbookEntry({
                ten_nguoi_gui: "Trần Văn Thuần (Đời 23 — Chi Họ Trần Lãng Nam)",
                chi_nhanh: "Chi Họ Trần Lãng Nam • ĐT/Zalo: 0977.181.611",
                loi_chuc: "Con cháu đời thứ 23 thành kính dâng nén tâm hương bái vọng Đức Thủy Tổ Trần Kinh, Đức Thánh Trần Hưng Đạo Đại Vương cùng liệt vị Tiên Tổ Họ Trần Việt Nam và Chi Họ Trần Lãng Nam. Nguyện cầu Tổ đức trường tồn, vạn đại anh linh phù hộ toàn tộc đoàn kết, hưng thịnh muôn đời!",
                thoi_gian: new Date().toISOString()
            });
        } else if (typeof window.IDBStorage.putGuestbookEntry === "function") {
            for (const item of gb) {
                const updatedName = fixLangNamText(item.ten_nguoi_gui);
                const updatedBranch = fixLangNamText(item.chi_nhanh);
                const updatedWish = fixLangNamText(item.loi_chuc);
                if (updatedName !== item.ten_nguoi_gui || updatedBranch !== item.chi_nhanh || updatedWish !== item.loi_chuc) {
                    await window.IDBStorage.putGuestbookEntry({
                        ...item,
                        ten_nguoi_gui: updatedName,
                        chi_nhanh: updatedBranch,
                        loi_chuc: updatedWish
                    });
                }
            }
        }

        this.sortMembers();
        this.initialized = true;
    }

    /**
     * Trích xuất thứ bậc từ danh xưng truyền thống (Con trưởng, Chị cả, Thứ 1, Thứ 2, Tam nam, Em út...)
     */
    extractTitleRank(m) {
        if (!m) return null;
        const txt = this.normalizeVietnamese((m.ten_hieu || "") + " " + (m.thu_bac || ""));
        if (!txt) return null;
        const numMatch = txt.match(/\b(?:thu|con thu)\s*(\d{1,2})\b/);
        if (numMatch) return parseInt(numMatch[1], 10);
        if (/\b(?:con truong|truong nam|truong nu|chi ca|anh ca|con ca|thu nhat)\b/.test(txt)) return 1;
        if (/\b(?:thu hai|thu nam|thu nu|nhi nam|nhi nu)\b/.test(txt)) return 2;
        if (/\b(?:thu ba|tam nam|tam nu)\b/.test(txt)) return 3;
        if (/\b(?:thu tu|tu nam|tu nu)\b/.test(txt)) return 4;
        if (/\b(?:thu nam)\b/.test(txt)) return 5;
        if (/\b(?:thu sau)\b/.test(txt)) return 6;
        if (/\b(?:thu bay)\b/.test(txt)) return 7;
        if (/\b(?:thu tam)\b/.test(txt)) return 8;
        if (/\b(?:thu chin)\b/.test(txt)) return 9;
        if (/\b(?:em ut|con ut|ut nam|ut nu)\b/.test(txt)) return 900;
        return null;
    }

    /**
     * Trích xuất mốc thời gian sinh (YYYYMMDD) để xếp anh/chị sinh trước đứng trước em sinh sau
     */
    extractBirthSortValue(m) {
        if (!m || !m.ngay_sinh) return null;
        const s = String(m.ngay_sinh).trim();
        if (!s) return null;
        const dmy = s.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})\b/);
        if (dmy) {
            return parseInt(dmy[3], 10) * 10000 + parseInt(dmy[2], 10) * 100 + parseInt(dmy[1], 10);
        }
        const my = s.match(/\b(\d{1,2})[\/\-](\d{4})\b/);
        if (my) {
            return parseInt(my[2], 10) * 10000 + parseInt(my[1], 10) * 100 + 1;
        }
        const yOnly = s.match(/\b(1\d{3}|20\d{2})\b/);
        if (yOnly) {
            return parseInt(yOnly[1], 10) * 10000 + 601;
        }
        return null;
    }

    /**
     * Lấy vị trí khai báo gốc trong data_gia_pha.js để giữ nguyên 100% thứ tự khai báo khi cần
     */
    getDeclarationIndex(m) {
        if (!m) return 999999;
        if (typeof m._declIdx === "number") return m._declIdx;
        if (!this._defaultDeclMap && Array.isArray(window.DEFAULT_MEMBERS_HO_TRAN)) {
            this._defaultDeclMap = new Map();
            window.DEFAULT_MEMBERS_HO_TRAN.forEach((item, idx) => {
                if (item && item.id) this._defaultDeclMap.set(item.id, idx);
            });
        }
        if (this._defaultDeclMap && this._defaultDeclMap.has(m.id)) {
            return this._defaultDeclMap.get(m.id);
        }
        const curIdx = this.members ? this.members.indexOf(m) : -1;
        return curIdx >= 0 ? 100000 + curIdx : 999999;
    }

    /**
     * QUY TẮC KHÓA CỨNG SẮP XẾP ANH CHỊ EM CÙNG CHA/MẸ (TỪ CAO XUỐNG THẤP / TỪ TRÁI SANG PHẢI):
     * - Ưu tiên 1: Trường thứ tự con (thu_tu / childOrder / order / rank) & danh xưng thứ bậc (Con trưởng, Thứ 1, Thứ 2...)
     * - Ưu tiên 2: Ngày/năm sinh (sinh trước đứng trước)
     * - Ưu tiên 3: Đúng thứ tự khai báo trong mảng data_gia_pha.js (tuyệt đối không đảo lộn theo bảng chữ cái ID)
     */
    compareSiblings(a, b) {
        const rawOrderA = Number(a?.thu_tu ?? a?.childOrder ?? a?.order ?? a?.rank) || 0;
        const rawOrderB = Number(b?.thu_tu ?? b?.childOrder ?? b?.order ?? b?.rank) || 0;

        if (rawOrderA > 0 && rawOrderB > 0 && rawOrderA !== rawOrderB) {
            return rawOrderA - rawOrderB;
        }

        const titleRankA = this.extractTitleRank(a);
        const titleRankB = this.extractTitleRank(b);
        const effRankA = rawOrderA > 0 ? rawOrderA : titleRankA;
        const effRankB = rawOrderB > 0 ? rawOrderB : titleRankB;
        if (effRankA !== null && effRankB !== null && effRankA !== effRankB) {
            return effRankA - effRankB;
        }
        if (titleRankA !== null && titleRankB !== null && titleRankA !== titleRankB) {
            return titleRankA - titleRankB;
        }

        const birthA = this.extractBirthSortValue(a);
        const birthB = this.extractBirthSortValue(b);
        if (birthA !== null && birthB !== null && birthA !== birthB) {
            return birthA - birthB;
        }

        return this.getDeclarationIndex(a) - this.getDeclarationIndex(b);
    }

    /**
     * Kiểm tra một thành viên có thuộc cây hậu duệ (con, cháu, chắt, chút...) tính từ vị gốc rootId hay không
     */
    isDescendantOrSelf(memberId, rootId) {
        if (!memberId || !rootId) return false;
        if (memberId === rootId) return true;
        let cur = this.getMemberById(memberId);
        const visited = new Set();
        while (cur && !visited.has(cur.id)) {
            if (cur.id === rootId) return true;
            visited.add(cur.id);
            cur = cur.parent_id ? this.getMemberById(cur.parent_id) : null;
        }
        return false;
    }

    getSubtreeMembers(rootId) {
        if (!rootId) return [];
        return this.members.filter(m => this.isDescendantOrSelf(m.id, rootId));
    }

    /**
     * Xác định có cần ẩn thông tin riêng tư (ngày/năm sinh, SĐT, địa chỉ) của người còn sống hay không
     * theo 3 cấp phân quyền (Khách / Quản trị Cành / Tổng Quản Trị) + nút Ẩn tin nhanh trên thanh công cụ
     */
    shouldHideLivingDetails(member) {
        if (!member || !member.con_song) return false;
        if (window.isPrivacyMode) return true;
        if (window.authManager && typeof window.authManager.canViewLivingMemberPrivateInfo === "function") {
            return !window.authManager.canViewLivingMemberPrivateInfo(member);
        }
        return true;
    }

    /**
     * Lọc bỏ ngày tháng năm sinh, số điện thoại và địa chỉ riêng tư lồng trong chuỗi văn bản của người còn sống khi ẩn bảo mật
     */
    sanitizeLivingText(rawText) {
        if (!rawText) return "";
        const trimmed = String(rawText).trim();
        if (/^(?:xuất giá tại|cư ngụ tại|hiện ở tại)\b/i.test(trimmed)) {
            return "Đã lập gia đình";
        }
        return trimmed
            .replace(/\s*\([^)]*(?:sinh|đt|zalo|sđt|0\d{8,10}|hà nội|lâm đồng|bảo lộc|thanh oai|hà đông|chương mỹ)[^)]*\)/gi, "")
            .replace(/,?\s*sinh\s*(?:ngày\s*)?\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/gi, "")
            .replace(/,?\s*sinh\s*(?:năm\s*)?\d{4}/gi, "")
            .replace(/(?:[•\-–—]\s*)?(?:đt\/zalo|đt|sđt|zalo)?\s*:?\s*0\d{2,3}[\s.\-]?\d{3}[\s.\-]?\d{3,4}/gi, "")
            .replace(/\s+,/g, ",")
            .replace(/\s{2,}/g, " ")
            .trim();
    }

    /**
     * Chuẩn hóa dòng trạng thái trên thẻ thành viên toàn hệ thống:
     * - Người còn sống: KHÔNG hiện "Còn tại thế" / "Tại thế"; chỉ hiện "• Sinh ..." khi đủ quyền xem, ngược lại để trống ""
     * - Người đã mất: Hiện trang trọng "✦ Tiền nhân • Đã khuất" (kèm năm mất nếu có)
     */
    formatMemberCardStatus(member, forcePrivacy = undefined) {
        if (!member) return "";
        if (member.con_song) {
            const hide = this.shouldHideLivingDetails(member) || Boolean(forcePrivacy);
            if (hide) return "";
            const birth = String(member.ngay_sinh || "").trim();
            return birth ? `• Sinh ${birth}` : "";
        }
        const deathRaw = String(member.ngay_mat_duong || "").trim();
        const yearMatch = deathRaw.match(/\b(\d{4})\b/);
        const deathYear = yearMatch ? yearMatch[1] : deathRaw;
        return deathYear ? `✦ Tiền nhân • Đã khuất (${deathYear})` : "✦ Tiền nhân • Đã khuất";
    }

    /**
     * Rút gọn dòng phụ đề tự hiệu/danh hiệu trên thẻ sơ đồ, loại bỏ phần lặp tên nhánh ("Nhánh ông Vượng"...) để thẻ thoáng sạch
     */
    formatCleanCardSubtitle(member) {
        if (!member) return "";
        let raw = String(member.ten_hieu || member.danh_hieu || "").trim();
        if (!raw) return "";
        raw = raw
            .replace(/\s*[—–\-•]\s*(?:Cành|Nhánh|Chi Họ Trần|Phân Nhánh)[^;()]*/gi, "")
            .replace(/\s*\((?:Nhánh|Cành|Chi Họ Trần)[^)]*\)/gi, "")
            .replace(/^Đời\s*(?:thứ\s*)?\d+\s*(?:[—–\-•].*)?$/i, "")
            .replace(/^Hậu\s*duệ\s*Đời\s*(?:thứ\s*)?\d+\s*(?:[—–\-•].*)?$/i, "")
            .trim();
        return raw;
    }

    sortMembers() {
        if (!Array.isArray(this.members) || !this.members.length) return;

        // Ghi nhận chỉ số khai báo ban đầu nếu chưa có
        this.members.forEach((m, idx) => {
            if (m && typeof m._declIdx !== "number") {
                m._declIdx = this.getDeclarationIndex(m) < 100000 ? this.getDeclarationIndex(m) : (100000 + idx);
            }
        });

        // Dựng cây phân cấp tạm để gán thứ tự gia đình (_lineageOrder): Con cùng Cha/Mẹ luôn đứng liền nhau từ Anh/Chị cả xuống Em út
        const idMap = new Map();
        const childrenMap = new Map();
        this.members.forEach(m => {
            if (m && m.id) idMap.set(m.id, m);
        });

        const roots = [];
        this.members.forEach(m => {
            if (!m) return;
            if (m.parent_id && idMap.has(m.parent_id)) {
                if (!childrenMap.has(m.parent_id)) childrenMap.set(m.parent_id, []);
                childrenMap.get(m.parent_id).push(m);
            } else {
                roots.push(m);
            }
        });

        roots.sort((a, b) => {
            const gDiff = (Number(a.doi_thu) || 1) - (Number(b.doi_thu) || 1);
            if (gDiff !== 0) return gDiff;
            return this.compareSiblings(a, b);
        });

        childrenMap.forEach(list => {
            list.sort((a, b) => this.compareSiblings(a, b));
        });

        let seq = 0;
        const visited = new Set();
        const walk = (node) => {
            if (!node || visited.has(node.id)) return;
            visited.add(node.id);
            node._lineageOrder = seq++;
            const kids = childrenMap.get(node.id) || [];
            kids.forEach(walk);
        };
        roots.forEach(walk);
        this.members.forEach(m => {
            if (m && !visited.has(m.id)) m._lineageOrder = seq++;
        });

        this.members.sort((a, b) => {
            const genDiff = (Number(a.doi_thu) || 0) - (Number(b.doi_thu) || 0);
            if (genDiff !== 0) return genDiff;
            return (a._lineageOrder ?? 999999) - (b._lineageOrder ?? 999999);
        });
    }

    getAllMembers() {
        return this.members;
    }

    getMemberById(id) {
        return this.members.find(m => m.id === id) || null;
    }

    getChildren(parentId) {
        return this.members
            .filter(m => m.parent_id === parentId)
            .sort((a, b) => this.compareSiblings(a, b));
    }

    isMemberInBranch(member, branch) {
        if (!branch || branch === "Tất cả") return true;
        const cn = String(member.chi_nhanh || "");
        const bNorm = String(branch || "");
        const legacyLN = "L\u00E0ng Nam";
        if (bNorm === "Trục Chính Thống") {
            return cn === "Trục Chính Thống" || (member.truc_chinh && member.doi_thu <= 12 && !cn.includes("Lãng Nam") && !cn.includes(legacyLN));
        }
        if (bNorm === "Chi Họ Trần Lãng Nam" || bNorm === ("Chi Họ Trần " + legacyLN) || bNorm === "chi-lang-nam") {
            return cn.includes("Lãng Nam") || cn.includes(legacyLN) || cn.includes("Chí Hòa");
        }
        if (branch === "Chi Cụ Chí Hòa") {
            return cn.includes("Chí Hòa");
        }
        if (branch.includes("Nhánh ông Long")) return cn.includes("Nhánh ông Long");
        if (branch.includes("Nhánh ông Thịnh")) return cn.includes("Nhánh ông Thịnh");
        if (branch.includes("Nhánh ông Vượng")) return cn.includes("Nhánh ông Vượng");
        if (branch.startsWith("Chi 1")) return cn.startsWith("Chi 1");
        if (branch.startsWith("Chi 2")) return cn.startsWith("Chi 2");
        return cn === branch || cn.includes(branch);
    }

    getFilteredMembersWithAncestors(branchFilter = "Tất cả") {
        if (!branchFilter || branchFilter === "Tất cả") return this.members;
        const matchedIds = new Set();
        this.members.forEach(m => {
            if (this.isMemberInBranch(m, branchFilter)) {
                matchedIds.add(m.id);
                let cur = m;
                while (cur && cur.parent_id) {
                    matchedIds.add(cur.parent_id);
                    cur = this.getMemberById(cur.parent_id);
                }
            }
        });
        return this.members.filter(m => matchedIds.has(m.id));
    }

    buildTreeHierarchy(branchFilter = "Tất cả") {
        const filtered = this.getFilteredMembersWithAncestors(branchFilter);
        if (!filtered.length) return null;

        const map = new Map();
        filtered.forEach(m => map.set(m.id, { ...m, children: [] }));

        let root = null;
        filtered.forEach(m => {
            const node = map.get(m.id);
            if (m.parent_id && map.has(m.parent_id)) {
                map.get(m.parent_id).children.push(node);
            } else if (!root) {
                root = node;
            }
        });

        const sortTree = (node) => {
            if (node.children && node.children.length > 0) {
                node.children.sort((a, b) => this.compareSiblings(a, b));
                node.children.forEach(sortTree);
            }
        };
        if (root) sortTree(root);
        return root;
    }

    normalizeVietnamese(str) {
        if (!str) return "";
        return String(str)
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d")
            .replace(/\s+/g, " ")
            .trim();
    }

    searchMembers(query, isPrivacyMode = false) {
        const qNorm = this.normalizeVietnamese(query);
        if (!qNorm) return [];
        const tokens = qNorm.split(" ").filter(Boolean);

        return this.members.filter(m => {
            const hideLiving = this.shouldHideLivingDetails(m);
            const hay = this.normalizeVietnamese([
                m.ho_ten,
                m.ten_hieu,
                m.chi_nhanh,
                `doi ${m.doi_thu}`,
                `doi thu ${m.doi_thu}`,
                hideLiving ? this.sanitizeLivingText(m.danh_hieu) : m.danh_hieu,
                hideLiving ? this.sanitizeLivingText(m.vo_chong) : m.vo_chong,
                hideLiving ? "" : m.mo_phan,
                hideLiving ? this.sanitizeLivingText(m.tieu_su) : m.tieu_su,
                m.cong_duc,
                hideLiving ? "" : m.ngay_sinh
            ].join(" "));
            return tokens.every(t => hay.includes(t));
        });
    }

    getHonorList() {
        return this.members.filter(m => m.so_vang || m.doi_thu <= 3);
    }

    getAnniversaries() {
        const result = [];
        this.members.forEach(m => {
            if (!m.con_song && m.ngay_mat_am) {
                const match = String(m.ngay_mat_am).match(/(\d{1,2})\s*[\/\-]\s*(\d{1,2})/);
                if (match) {
                    const lunarDay = parseInt(match[1], 10);
                    const lunarMonth = parseInt(match[2], 10);
                    if (lunarDay >= 1 && lunarDay <= 30 && lunarMonth >= 1 && lunarMonth <= 12) {
                        result.push({
                            member: m,
                            lunarDay,
                            lunarMonth,
                            lunarDateStr: `${String(lunarDay).padStart(2, "0")}/${String(lunarMonth).padStart(2, "0")} ÂL`
                        });
                    }
                }
            }
        });
        return result;
    }

    getDeceasedWithoutDate() {
        return this.members.filter(m => !m.con_song && (!m.ngay_mat_am || !/\d{1,2}\s*[\/\-]\s*\d{1,2}/.test(m.ngay_mat_am)));
    }

    async saveMember(memberData) {
        const idx = this.members.findIndex(m => m.id === memberData.id);
        if (idx >= 0) {
            this.members[idx] = { ...this.members[idx], ...memberData };
        } else {
            memberData._declIdx = 100000 + this.members.length;
            this.members.push(memberData);
        }
        this.sortMembers();
        this.writeSyncedLocalStorage(this.members);
        await window.IDBStorage.putMember(this.getMemberById(memberData.id));
        return true;
    }

    /**
     * Đổi vị trí thứ bậc Lên (-1) hoặc Xuống (+1) giữa các anh chị em cùng Cha/Mẹ
     */
    async moveSiblingOrder(memberId, direction) {
        const target = this.getMemberById(memberId);
        if (!target) throw new Error("Không tìm thấy thành viên cần đổi thứ tự.");

        const siblings = this.members
            .filter(m => (m.parent_id || null) === (target.parent_id || null) && Number(m.doi_thu) === Number(target.doi_thu))
            .sort((a, b) => this.compareSiblings(a, b));

        const curIdx = siblings.findIndex(s => s.id === memberId);
        const swapIdx = curIdx + (direction < 0 ? -1 : 1);
        if (curIdx < 0 || swapIdx < 0 || swapIdx >= siblings.length) {
            return { moved: false, newOrder: curIdx + 1, totalSiblings: siblings.length };
        }

        const swappedSibling = siblings[swapIdx];
        siblings[curIdx] = swappedSibling;
        siblings[swapIdx] = target;

        for (let i = 0; i < siblings.length; i++) {
            siblings[i].thu_tu = i + 1;
            await window.IDBStorage.putMember(siblings[i]);
        }

        this.sortMembers();
        this.writeSyncedLocalStorage(this.members);
        return {
            moved: true,
            newOrder: swapIdx + 1,
            totalSiblings: siblings.length,
            swappedWith: swappedSibling
        };
    }

    async deleteMember(id) {
        const children = this.getChildren(id);
        if (children.length > 0) {
            throw new Error("Không thể xóa vị tiền nhân đang có con cháu trực thuộc. Vui lòng chuyển hoặc xóa các nút con trước.");
        }
        this.members = this.members.filter(m => m.id !== id);
        this.writeSyncedLocalStorage(this.members);
        await window.IDBStorage.deleteMember(id);
        return true;
    }

    /**
     * NỐI THÊM & HỢP NHẤT (APPEND / MERGE) thành viên từ Excel vào cây phả hệ hiện tại
     * Tuyệt đối KHÔNG xóa hay ghi đè mất danh sách thành viên gốc!
     */
    async mergeMembers(importedList) {
        if (!this.isDatasetHealthy(this.members)) {
            this.members = JSON.parse(JSON.stringify(window.DEFAULT_MEMBERS_HO_TRAN));
        }
        if (!Array.isArray(importedList) || !importedList.length) {
            return { addedCount: 0, updatedCount: 0, totalCount: this.members.length };
        }

        let addedCount = 0;
        let updatedCount = 0;

        for (const raw of importedList) {
            if (!raw || !raw.ho_ten) continue;
            const cleanName = String(raw.ho_ten).trim();
            if (!cleanName || cleanName === "Chưa rõ tên") continue;

            const normName = this.normalizeVietnamese(cleanName);
            const gen = Number(raw.doi_thu) || 0;

            // Tìm xem vị này đã có trong cây chưa (khớp theo ID, hoặc khớp Họ tên + Đời thứ + Cha/Mẹ)
            let existingIdx = -1;
            if (raw.id) {
                existingIdx = this.members.findIndex(m => m.id === raw.id);
            }
            if (existingIdx < 0 && gen > 0) {
                existingIdx = this.members.findIndex(m => {
                    if (Number(m.doi_thu) !== gen) return false;
                    if (this.normalizeVietnamese(m.ho_ten) !== normName) return false;
                    if (raw.parent_id && m.parent_id && raw.parent_id !== m.parent_id) return false;
                    return true;
                });
            }

            if (existingIdx >= 0) {
                const cur = this.members[existingIdx];
                const merged = { ...cur };
                if (raw.parent_id && !cur.parent_id && cur.doi_thu > 1) merged.parent_id = raw.parent_id;
                if (raw.ten_hieu) merged.ten_hieu = raw.ten_hieu;
                if (raw.gioi_tinh) merged.gioi_tinh = raw.gioi_tinh;
                if (raw.ngay_sinh) merged.ngay_sinh = raw.ngay_sinh;
                if (raw.ngay_mat_am) merged.ngay_mat_am = raw.ngay_mat_am;
                if (raw.vo_chong) merged.vo_chong = raw.vo_chong;
                if (raw.mo_phan) merged.mo_phan = raw.mo_phan;
                if (raw.danh_hieu) merged.danh_hieu = raw.danh_hieu;
                if (raw.tieu_su) merged.tieu_su = raw.tieu_su;
                if (raw.cong_duc) merged.cong_duc = raw.cong_duc;
                if (typeof raw.con_song === "boolean") merged.con_song = raw.con_song;
                if (raw.thu_tu) merged.thu_tu = Number(raw.thu_tu) || cur.thu_tu;
                this.members[existingIdx] = merged;
                updatedCount++;
            } else {
                // Chỉ thêm mới khi có số đời hợp lệ (tránh tạo gốc mồ côi Đời 1 lỗi)
                const safeGen = gen > 1 ? gen : (raw.parent_id ? ((this.getMemberById(raw.parent_id)?.doi_thu || 23) + 1) : 24);
                this.members.push({
                    id: raw.id || ("TR_" + Date.now().toString(36).toUpperCase() + "_" + Math.random().toString(36).slice(2, 6).toUpperCase()),
                    parent_id: raw.parent_id || null,
                    ho_ten: cleanName,
                    ten_hieu: String(raw.ten_hieu || ""),
                    gioi_tinh: raw.gioi_tinh === "Nữ" ? "Nữ" : "Nam",
                    doi_thu: safeGen,
                    thu_tu: Number(raw.thu_tu) || 1,
                    chi_nhanh: String(raw.chi_nhanh || "Chi Họ Trần Lãng Nam"),
                    truc_chinh: Boolean(raw.truc_chinh),
                    con_song: raw.con_song !== false,
                    ngay_sinh: String(raw.ngay_sinh || ""),
                    ngay_mat_am: String(raw.ngay_mat_am || ""),
                    ngay_mat_duong: String(raw.ngay_mat_duong || ""),
                    vo_chong: String(raw.vo_chong || ""),
                    mo_phan: String(raw.mo_phan || "Quê hương Lãng Nam"),
                    danh_hieu: String(raw.danh_hieu || `Hậu duệ Đời ${safeGen}`),
                    so_vang: Boolean(raw.so_vang),
                    tieu_su: String(raw.tieu_su || ""),
                    cong_duc: String(raw.cong_duc || "")
                });
                addedCount++;
            }
        }

        this.sortMembers();
        this.writeSyncedLocalStorage(this.members);
        await window.IDBStorage.saveAllMembers(this.members);
        return { addedCount, updatedCount, totalCount: this.members.length };
    }

    async replaceAllMembers(newList) {
        this.members = newList;
        this.sortMembers();
        this.writeSyncedLocalStorage(this.members);
        await window.IDBStorage.saveAllMembers(this.members);
        return true;
    }

    async resetToDefault() {
        this.members = JSON.parse(JSON.stringify(window.DEFAULT_MEMBERS_HO_TRAN));
        this.sortMembers();
        this.writeSyncedLocalStorage(this.members);
        await window.IDBStorage.saveAllMembers(this.members);
        return true;
    }

    /**
     * Xuất toàn bộ cơ sở dữ liệu hiện hành thành tệp `data_gia_pha.js` chuẩn để sao lưu / cập nhật trực tiếp vào thư mục data/
     */
    generateDataGiaPhaJsSource() {
        const cfgJson = JSON.stringify({
            ...window.GIA_PHA_CONFIG,
            data_version: "backup-" + new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-")
        }, null, 4);
        const cleanExportMembers = this.members.map(m => {
            const copy = { ...m };
            delete copy._declIdx;
            delete copy._lineageOrder;
            return copy;
        });
        const membersJson = JSON.stringify(cleanExportMembers, null, 4);

        const suKyJson = window.SU_KY_VUONG_TRIEU_TRAN
            ? `\nwindow.SU_KY_VUONG_TRIEU_TRAN = ${JSON.stringify(window.SU_KY_VUONG_TRIEU_TRAN, null, 4)};\n`
            : "";

        return `/**
 * TỆP SAO LƯU CƠ SỞ DỮ LIỆU GIA PHẢ HỌ TRẦN VIỆT NAM (data_gia_pha.js)
 * Xuất lúc: ${new Date().toLocaleString("vi-VN")}
 * Hướng dẫn: Chép đè tệp này vào thư mục data/data_gia_pha.js để cập nhật dữ liệu gốc vĩnh viễn.
 */

window.GIA_PHA_CONFIG = ${cfgJson};
${suKyJson}
window.DEFAULT_MEMBERS_HO_TRAN = ${membersJson};

` + HoTranIDBStorage.toString() + `\n\nwindow.IDBStorage = new HoTranIDBStorage();\n\n` + FamilyDataManager.toString() + `\n\nwindow.familyDataManager = new FamilyDataManager();\n`;
    }

    /**
     * Tính vai vế xưng hô tự động theo số đời & Tổ Phụ Chung Gần Nhất (LCA)
     */
    calculateKinship(idA, idB) {
        const a = this.getMemberById(idA);
        const b = this.getMemberById(idB);
        if (!a || !b) return { error: "Không tìm thấy thành viên cần tra cứu." };
        if (a.id === b.id) {
            return {
                personA: a,
                personB: b,
                lca: a,
                genDiff: 0,
                addressAtoB: "Chính bản thân",
                addressBtoA: "Chính bản thân",
                relationship: "Hai vị được chọn là cùng một thành viên trong gia phả."
            };
        }

        const getAncestors = (node) => {
            const path = [];
            let cur = node;
            const visited = new Set();
            while (cur && !visited.has(cur.id)) {
                visited.add(cur.id);
                path.push(cur);
                cur = cur.parent_id ? this.getMemberById(cur.parent_id) : null;
            }
            return path;
        };

        const pathA = getAncestors(a);
        const pathB = getAncestors(b);
        const setA = new Set(pathA.map(x => x.id));
        const lca = pathB.find(x => setA.has(x.id)) || null;

        const genA = Number(a.doi_thu) || 1;
        const genB = Number(b.doi_thu) || 1;
        const diff = genA - genB;
        const isDirect = pathA.some(x => x.id === b.id) || pathB.some(x => x.id === a.id);

        let addressAtoB = "";
        let addressBtoA = "";
        let relationship = "";

        if (diff === 0) {
            const sameParent = a.parent_id && a.parent_id === b.parent_id;
            let orderA = Number(a.thu_tu) || 99;
            let orderB = Number(b.thu_tu) || 99;
            if (!sameParent && lca) {
                const idxA = pathA.findIndex(x => x.id === lca.id);
                const idxB = pathB.findIndex(x => x.id === lca.id);
                if (idxA > 0 && idxB > 0) {
                    orderA = Number(pathA[idxA - 1].thu_tu) || 99;
                    orderB = Number(pathB[idxB - 1].thu_tu) || 99;
                }
            }
            const aIsSenior = orderA <= orderB;
            const kind = sameParent ? "ruột" : "họ đồng tông";
            if (aIsSenior) {
                addressAtoB = "Em";
                addressBtoA = a.gioi_tinh === "Nam" ? "Anh" : "Chị";
                relationship = `Cùng Đời thứ ${genA}. Theo thứ bậc tông chi, ${a.ho_ten} là bậc ${addressBtoA} (${kind}) của ${b.ho_ten}.`;
            } else {
                addressAtoB = b.gioi_tinh === "Nam" ? "Anh" : "Chị";
                addressBtoA = "Em";
                relationship = `Cùng Đời thứ ${genA}. Theo thứ bậc tông chi, ${b.ho_ten} là bậc ${addressAtoB} (${kind}) của ${a.ho_ten}.`;
            }
        } else if (diff === 1) {
            if (isDirect) {
                addressAtoB = b.gioi_tinh === "Nam" ? "Cha / Phụ thân" : "Mẹ / Mẫu thân";
                addressBtoA = "Con";
                relationship = `Quan hệ trực hệ: ${b.ho_ten} (Đời ${genB}) là bậc sinh thành của ${a.ho_ten} (Đời ${genA}).`;
            } else {
                const parentA = this.getMemberById(a.parent_id);
                let bIsOlder = parentA && (Number(b.thu_tu) || 99) < (Number(parentA.thu_tu) || 99);
                if (lca) {
                    const idxA = pathA.findIndex(x => x.id === lca.id);
                    const idxB = pathB.findIndex(x => x.id === lca.id);
                    if (idxA > 0 && idxB > 0) {
                        bIsOlder = (Number(pathB[idxB - 1].thu_tu) || 99) < (Number(pathA[idxA - 1].thu_tu) || 99);
                    }
                }
                if (b.gioi_tinh === "Nam") {
                    addressAtoB = bIsOlder ? "Bác" : "Chú";
                } else {
                    addressAtoB = bIsOlder ? "Bác / Bá mẫu" : "Cô";
                }
                addressBtoA = "Cháu";
                relationship = `${b.ho_ten} (Đời ${genB}) thuộc hàng trên 1 đời, là bậc ${addressAtoB} của ${a.ho_ten} (Đời ${genA}).`;
            }
        } else if (diff === -1) {
            const rev = this.calculateKinship(idB, idA);
            return { personA: a, personB: b, lca: rev.lca, genDiff: Math.abs(diff), addressAtoB: rev.addressBtoA, addressBtoA: rev.addressAtoB, relationship: rev.relationship };
        } else if (diff === 2) {
            addressAtoB = b.gioi_tinh === "Nam" ? (isDirect ? "Ông Nội" : "Ông (Họ)") : (isDirect ? "Bà Nội" : "Bà Cô / Bà Bác");
            addressBtoA = "Cháu";
            relationship = `${b.ho_ten} (Đời ${genB}) cách ${a.ho_ten} (Đời ${genA}) 2 đời (hàng Ông Bà — Cháu).`;
        } else if (diff === -2) {
            const rev = this.calculateKinship(idB, idA);
            return { personA: a, personB: b, lca: rev.lca, genDiff: Math.abs(diff), addressAtoB: rev.addressBtoA, addressBtoA: rev.addressAtoB, relationship: rev.relationship };
        } else if (diff === 3) {
            addressAtoB = b.gioi_tinh === "Nam" ? "Cụ Ông (Tằng Tổ)" : "Cụ Bà";
            addressBtoA = "Chắt";
            relationship = `${b.ho_ten} (Đời ${genB}) cách ${a.ho_ten} (Đời ${genA}) 3 đời (hàng Cụ — Chắt).`;
        } else if (diff === 4) {
            addressAtoB = b.gioi_tinh === "Nam" ? "Kỵ Ông (Cao Tổ)" : "Kỵ Bà";
            addressBtoA = "Chút";
            relationship = `${b.ho_ten} (Đời ${genB}) cách ${a.ho_ten} (Đời ${genA}) 4 đời (hàng Kỵ — Chút).`;
        } else if (diff >= 5) {
            addressAtoB = `Tiên Tổ Đời thứ ${genB}`;
            addressBtoA = `Hậu duệ Đời thứ ${genA} (cách ${diff} đời)`;
            relationship = `${b.ho_ten} (Đời ${genB}) là bậc Tiên Tổ cách hậu duệ ${a.ho_ten} (Đời ${genA}) ${diff} thế hệ.`;
        } else {
            const rev = this.calculateKinship(idB, idA);
            return { personA: a, personB: b, lca: rev.lca, genDiff: Math.abs(diff), addressAtoB: rev.addressBtoA, addressBtoA: rev.addressAtoB, relationship: rev.relationship };
        }

        return {
            personA: a,
            personB: b,
            lca,
            genDiff: Math.abs(diff),
            addressAtoB,
            addressBtoA,
            relationship
        };
    }
}

window.familyDataManager = new FamilyDataManager();
