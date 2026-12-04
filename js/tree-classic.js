/**
 * TAB 2: PHẢ ĐỒ CỔ ĐIỂN (D3.JS/SVG TREE ENGINE — SƠN SON THIẾP VÀNG)
 * - Nền đỏ sẫm huyết dụ (#2E0507 - #1A0304), thẻ thành viên sơn mài đỏ viền vàng kim xếp tầng rõ ràng
 * - Thanh công cụ phụ chuẩn:
 *   + Bên trái: [Cây Dạng Ngang] [Cây Dạng Dọc]
 *   + Bên phải: [Phóng to +] [Thu nhỏ -] [Về Thủy Tổ] [Căn Giữa] [Xuất Ảnh In Ấn]
 * - Tô đậm Trục Chính Thống bằng đường nối & khung viền vàng ròng (#FFD700 / 3.6px)
 * - Không dùng SVG filter trên đường nối (.tree-link) để đường thẳng đứng/ngang luôn hiển thị liền mạch 100%
 */

class ClassicTree {
    constructor(containerId) {
        this.containerId = containerId;
        this.container = document.getElementById(containerId);
        this.orientation = "horizontal"; // Hỗ trợ chuyển đổi mượt mà Ngang <-> Dọc
        this.branchFilter = "Tất cả";
        this.svg = null;
        this.g = null;
        this.linksLayer = null;
        this.nodesLayer = null;
        this.zoom = null;
        this.rootData = null;
        this.nodeWidth = 212;
        this.nodeHeight = 84;
        this.duration = 420;
        this.i = 0;
    }

    init() {
        if (!this.container) return;
        this.render();
    }

    setFilter(branch) {
        this.branchFilter = branch || "Tất cả";
        this.render();
    }

    setOrientation(orientation) {
        this.orientation = orientation;
        document.querySelectorAll("[data-tree-orient]").forEach(btn => {
            btn.classList.toggle("active", btn.dataset.treeOrient === orientation);
        });
        this.render();
    }

    render() {
        if (!window.d3 || !window.familyDataManager || !this.container) return;
        this.container.innerHTML = "";

        const width = this.container.clientWidth || 1100;
        const height = this.container.clientHeight || 660;

        const rawHierarchy = window.familyDataManager.buildTreeHierarchy(this.branchFilter);
        if (!rawHierarchy) {
            this.container.innerHTML = `<div style="padding: 40px; text-align: center; color: #FFE49E;">Chưa có dữ liệu phả hệ cho nhánh đang chọn.</div>`;
            return;
        }

        this.svg = d3.select(this.container)
            .append("svg")
            .attr("width", "100%")
            .attr("height", "100%")
            .attr("viewBox", [0, 0, width, height])
            .attr("class", "tree-svg");

        this.g = this.svg.append("g").attr("class", "tree-viewport");
        this.linksLayer = this.g.append("g").attr("class", "links-layer");
        this.nodesLayer = this.g.append("g").attr("class", "nodes-layer");

        this.zoom = d3.zoom()
            .scaleExtent([0.08, 3.2])
            .on("zoom", (event) => {
                this.g.attr("transform", event.transform);
            });

        this.svg.call(this.zoom);

        this.rootData = d3.hierarchy(rawHierarchy, d => d.children);
        if (this.orientation === "horizontal") {
            this.rootData.x0 = height / 2;
            this.rootData.y0 = 90;
        } else {
            this.rootData.x0 = width / 2;
            this.rootData.y0 = 70;
        }

        this.update(this.rootData, true);
        this.focusAncestorsView(false);
    }

    update(source, instant = false) {
        const isHorizontal = this.orientation === "horizontal";
        const dur = instant ? 0 : this.duration;

        const tree = isHorizontal
            ? d3.tree().nodeSize([this.nodeHeight + 36, this.nodeWidth + 82])
            : d3.tree().nodeSize([this.nodeWidth + 34, this.nodeHeight + 76]);

        tree(this.rootData);

        const nodes = this.rootData.descendants();
        const links = this.rootData.links();

        nodes.forEach(d => {
            if (isHorizontal) {
                d.y = d.depth * (this.nodeWidth + 82);
            } else {
                d.y = d.depth * (this.nodeHeight + 76);
            }
        });

        /* ================= VẼ ĐƯỜNG NỐI CHA - CON ================= */
        const isMainlineLink = (d) => Boolean(d.source.data.truc_chinh && d.target.data.truc_chinh);

        const link = this.linksLayer.selectAll("path.tree-link")
            .data(links, d => d.target.data.id);

        const linkEnter = link.enter().append("path")
            .attr("class", d => `tree-link ${isMainlineLink(d) ? "link-mainline" : "link-branch"}`)
            .attr("d", d => {
                if (instant) return this.connectorPath(d.source, d.target, isHorizontal);
                const o = { x: source.x0 || 0, y: source.y0 || 0 };
                return this.connectorPath(o, o, isHorizontal);
            })
            .attr("fill", "none")
            .attr("stroke", d => isMainlineLink(d) ? "#FFD700" : "#C9A23F")
            .attr("stroke-width", d => isMainlineLink(d) ? 3.6 : 2.1)
            .attr("stroke-opacity", d => isMainlineLink(d) ? 1 : 0.78);

        link.merge(linkEnter).transition().duration(dur)
            .attr("stroke", d => isMainlineLink(d) ? "#FFD700" : "#C9A23F")
            .attr("stroke-width", d => isMainlineLink(d) ? 3.6 : 2.1)
            .attr("d", d => this.connectorPath(d.source, d.target, isHorizontal));

        link.exit().transition().duration(dur)
            .attr("d", () => {
                const o = { x: source.x, y: source.y };
                return this.connectorPath(o, o, isHorizontal);
            })
            .remove();

        /* ================= VẼ THẺ THÀNH VIÊN SƠN SON THIẾP VÀNG ================= */
        const node = this.nodesLayer.selectAll("g.tree-node")
            .data(nodes, d => d.data.id || (d.id = ++this.i));

        const nodeEnter = node.enter().append("g")
            .attr("class", d => `tree-node ${d.data.truc_chinh ? "node-mainline" : ""}`)
            .attr("id", d => `tree-node-${d.data.id}`)
            .attr("data-id", d => d.data.id)
            .attr("transform", d => {
                if (instant) return isHorizontal ? `translate(${d.y},${d.x})` : `translate(${d.x},${d.y})`;
                return isHorizontal ? `translate(${source.y0},${source.x0})` : `translate(${source.x0},${source.y0})`;
            })
            .on("click", (event, d) => {
                if (window.showMemberDetailModal) {
                    window.showMemberDetailModal(d.data.id);
                }
            });

        // Bóng đổ thẻ bài
        nodeEnter.append("rect")
            .attr("x", -this.nodeWidth / 2 + 3)
            .attr("y", -this.nodeHeight / 2 + 4)
            .attr("width", this.nodeWidth)
            .attr("height", this.nodeHeight)
            .attr("rx", 8)
            .attr("ry", 8)
            .attr("fill", "rgba(0, 0, 0, 0.42)");

        // Nền thẻ Sơn mài đỏ son & viền vàng kim (Trục Chính Thống viền vàng ròng dày nổi bật)
        nodeEnter.append("rect")
            .attr("class", "card-bg")
            .attr("x", -this.nodeWidth / 2)
            .attr("y", -this.nodeHeight / 2)
            .attr("width", this.nodeWidth)
            .attr("height", this.nodeHeight)
            .attr("rx", 7)
            .attr("ry", 7)
            .attr("fill", d => {
                if (d.data.doi_thu === 1) return "#5C0606";
                if (d.data.truc_chinh) return "#6E0B0E";
                return d.data.con_song ? "#7A1619" : "#4E090C";
            })
            .attr("stroke", d => d.data.truc_chinh ? "#FFD700" : "#D4AF37")
            .attr("stroke-width", d => d.data.truc_chinh ? 2.8 : 1.7);

        // Chỉ vàng mảnh kép bên trong
        nodeEnter.append("rect")
            .attr("x", -this.nodeWidth / 2 + 3.5)
            .attr("y", -this.nodeHeight / 2 + 3.5)
            .attr("width", this.nodeWidth - 7)
            .attr("height", this.nodeHeight - 7)
            .attr("rx", 4.5)
            .attr("ry", 4.5)
            .attr("fill", "none")
            .attr("stroke", "#FFE49E")
            .attr("stroke-width", 0.75)
            .attr("stroke-opacity", d => d.data.truc_chinh ? 0.8 : 0.45);

        // Huy hiệu Đời thứ
        nodeEnter.append("rect")
            .attr("x", -this.nodeWidth / 2 + 7)
            .attr("y", -this.nodeHeight / 2 + 6)
            .attr("width", 48)
            .attr("height", 15)
            .attr("rx", 3.5)
            .attr("fill", d => d.data.truc_chinh ? "#FFD700" : "#D4AF37");

        nodeEnter.append("text")
            .attr("x", -this.nodeWidth / 2 + 31)
            .attr("y", -this.nodeHeight / 2 + 17)
            .attr("text-anchor", "middle")
            .attr("fill", "#260404")
            .attr("font-size", "9.5px")
            .attr("font-weight", "800")
            .text(d => `ĐỜI ${d.data.doi_thu}`);

        // Nhãn nhánh / Trục Chính góc phải
        nodeEnter.append("text")
            .attr("x", this.nodeWidth / 2 - 8)
            .attr("y", -this.nodeHeight / 2 + 17)
            .attr("text-anchor", "end")
            .attr("fill", d => d.data.truc_chinh ? "#FFE49E" : "#E6CE93")
            .attr("font-size", "9.2px")
            .attr("font-weight", "700")
            .text(d => {
                if (d.data.truc_chinh) return "★ Trục Chính";
                const b = String(d.data.chi_nhanh || "");
                if (b.includes(" - ")) return b.split(" - ").pop();
                if (b.includes("Lãng Nam") || b.includes("L\u00E0ng Nam")) return "Chi Lãng Nam";
                if (b.startsWith("Chi 1")) return "Chi 1 Đông A";
                if (b.startsWith("Chi 2")) return "Chi 2 Đông A";
                return b.length > 16 ? b.slice(0, 15) + "…" : b;
            });

        // Họ và tên
        nodeEnter.append("text")
            .attr("x", 0)
            .attr("y", 3)
            .attr("text-anchor", "middle")
            .attr("fill", "#FFFFFF")
            .attr("font-size", "13.2px")
            .attr("font-weight", "700")
            .text(d => {
                const name = d.data.ho_ten || "";
                return name.length > 23 ? name.substring(0, 21) + "…" : name;
            });

        // Tự hiệu / Danh hiệu ngắn
        nodeEnter.append("text")
            .attr("x", 0)
            .attr("y", 19)
            .attr("text-anchor", "middle")
            .attr("fill", "#F3D06B")
            .attr("font-size", "9.8px")
            .attr("font-style", "italic")
            .text(d => {
                const sub = d.data.ten_hieu || d.data.danh_hieu || "";
                return sub.length > 28 ? sub.substring(0, 26) + "…" : sub;
            });

        // Năm sinh / Kỵ nhật
        nodeEnter.append("text")
            .attr("x", 0)
            .attr("y", 33)
            .attr("text-anchor", "middle")
            .attr("fill", "#F7E6C4")
            .attr("font-size", "9.5px")
            .text(d => {
                if (d.data.con_song) {
                    if (window.isPrivacyMode) return "● Còn tại thế";
                    return d.data.ngay_sinh ? `● Sinh ${d.data.ngay_sinh} • Tại thế` : "● Còn tại thế";
                }
                const b = d.data.ngay_sinh ? `${d.data.ngay_sinh}` : "Tiền nhân";
                const k = d.data.ngay_mat_am ? ` • Kỵ ${d.data.ngay_mat_am} ÂL` : " • Đã khuất";
                return `✦ ${b}${k}`;
            });

        // Nút thu gọn / mở rộng nhánh (+ / -)
        const collapseBtn = nodeEnter.append("g")
            .attr("class", "collapse-btn")
            .attr("transform", () => isHorizontal ? `translate(${this.nodeWidth / 2 + 10}, 0)` : `translate(0, ${this.nodeHeight / 2 + 10})`)
            .style("cursor", "pointer")
            .style("display", d => (d.children || d._children) ? "block" : "none")
            .on("click", (event, d) => {
                event.stopPropagation();
                if (d.children) {
                    d._children = d.children;
                    d.children = null;
                } else {
                    d.children = d._children;
                    d._children = null;
                }
                this.update(d);
            });

        collapseBtn.append("circle")
            .attr("r", 9)
            .attr("fill", "#F3D06B")
            .attr("stroke", "#4A0808")
            .attr("stroke-width", 1.6);

        collapseBtn.append("text")
            .attr("text-anchor", "middle")
            .attr("dy", "3.5px")
            .attr("font-size", "11.5px")
            .attr("font-weight", "bold")
            .attr("fill", "#1C0505")
            .text(d => d.children ? "−" : "+");

        const nodeUpdate = node.merge(nodeEnter).transition().duration(dur)
            .attr("transform", d => isHorizontal ? `translate(${d.y},${d.x})` : `translate(${d.x},${d.y})`);

        nodeUpdate.select(".collapse-btn text")
            .text(d => d.children ? "−" : "+");

        node.exit().transition().duration(dur)
            .attr("transform", () => isHorizontal ? `translate(${source.y},${source.x})` : `translate(${source.x},${source.y})`)
            .remove();

        nodes.forEach(d => {
            d.x0 = d.x;
            d.y0 = d.y;
        });
    }

    /**
     * Đường nối vuông góc bo góc / Bezier mềm mại chuẩn phả đồ truyền thống
     */
    connectorPath(s, d, isHorizontal) {
        if (isHorizontal) {
            const sx = s.y + this.nodeWidth / 2;
            const sy = s.x;
            const dx = d.y - this.nodeWidth / 2;
            const dy = d.x;
            if (Math.abs(sy - dy) < 0.5) {
                return `M ${sx} ${sy} L ${dx} ${dy}`;
            }
            const midX = (sx + dx) / 2;
            return `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${dy}, ${dx} ${dy}`;
        } else {
            const sx = s.x;
            const sy = s.y + this.nodeHeight / 2;
            const dx = d.x;
            const dy = d.y - this.nodeHeight / 2;
            if (Math.abs(sx - dx) < 0.5) {
                return `M ${sx} ${sy} L ${dx} ${dy}`;
            }
            const midY = (sy + dy) / 2;
            return `M ${sx} ${sy} C ${sx} ${midY}, ${dx} ${midY}, ${dx} ${dy}`;
        }
    }

    computeNodesBounds(targetNodes) {
        if (!targetNodes || !targetNodes.length) return null;
        const isHorizontal = this.orientation === "horizontal";
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        targetNodes.forEach(d => {
            const px = isHorizontal ? d.y : d.x;
            const py = isHorizontal ? d.x : d.y;
            if (px - this.nodeWidth / 2 < minX) minX = px - this.nodeWidth / 2;
            if (px + this.nodeWidth / 2 > maxX) maxX = px + this.nodeWidth / 2;
            if (py - this.nodeHeight / 2 < minY) minY = py - this.nodeHeight / 2;
            if (py + this.nodeHeight / 2 > maxY) maxY = py + this.nodeHeight / 2;
        });
        return {
            x: minX,
            y: minY,
            width: Math.max(1, maxX - minX),
            height: Math.max(1, maxY - minY)
        };
    }

    zoomIn() {
        if (this.svg && this.zoom) {
            this.svg.transition().duration(280).call(this.zoom.scaleBy, 1.28);
        }
    }

    zoomOut() {
        if (this.svg && this.zoom) {
            this.svg.transition().duration(280).call(this.zoom.scaleBy, 0.78);
        }
    }

    /**
     * Về Thủy Tổ Trần Kinh (Đời 1 -> Đời 5 rõ nét để người cao tuổi đọc dễ dàng ngay khi mở trang)
     */
    focusAncestorsView(animate = true) {
        if (!this.svg || !this.rootData || !this.zoom) return;
        const width = this.container.clientWidth || 1100;
        const height = this.container.clientHeight || 660;
        const isMobile = width <= 768;

        const allNodes = this.rootData.descendants();
        const maxInitDepth = isMobile ? 2 : 4;
        const initNodes = allNodes.filter(d => d.depth <= maxInitDepth);
        const bounds = this.computeNodesBounds(initNodes.length ? initNodes : allNodes);
        if (!bounds) return;

        const midX = bounds.x + bounds.width / 2;
        const midY = bounds.y + bounds.height / 2;
        const rawScale = 0.86 / Math.max(bounds.width / width, bounds.height / height);
        const scale = Math.max(isMobile ? 0.55 : 0.65, Math.min(1.05, rawScale));

        const transform = d3.zoomIdentity
            .translate(width / 2 - scale * midX, height / 2 - scale * midY)
            .scale(scale);

        if (animate) {
            this.svg.transition().duration(550).call(this.zoom.transform, transform);
        } else {
            this.svg.call(this.zoom.transform, transform);
        }
    }

    /**
     * Căn giữa toàn cảnh 24 đời
     */
    resetZoom() {
        if (!this.svg || !this.rootData || !this.zoom) return;
        const width = this.container.clientWidth || 1100;
        const height = this.container.clientHeight || 660;
        const bounds = this.computeNodesBounds(this.rootData.descendants());
        if (!bounds) return;

        const midX = bounds.x + bounds.width / 2;
        const midY = bounds.y + bounds.height / 2;
        const scale = Math.max(0.1, Math.min(1.1, 0.88 / Math.max(bounds.width / width, bounds.height / height)));

        const transform = d3.zoomIdentity
            .translate(width / 2 - scale * midX, height / 2 - scale * midY)
            .scale(scale);

        this.svg.transition().duration(550).call(this.zoom.transform, transform);
    }

    /**
     * Xuất Ảnh In Ấn độ nét cao 2x nền Đỏ Sẫm Huyết Dụ Sơn Son Thiếp Vàng
     */
    exportHighResImage(filename = "Pha_Do_Ho_Tran_Viet_Nam.png") {
        if (!this.svg || !this.g) return;
        const svgElement = this.svg.node();
        const bbox = this.g.node().getBBox();
        const margin = 52;

        const clonedSvg = svgElement.cloneNode(true);
        const clonedG = clonedSvg.querySelector(".tree-viewport");
        if (clonedG) clonedG.removeAttribute("transform");

        const outW = Math.ceil(bbox.width + margin * 2);
        const outH = Math.ceil(bbox.height + margin * 2);
        clonedSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        clonedSvg.setAttribute("width", outW);
        clonedSvg.setAttribute("height", outH);
        clonedSvg.setAttribute("viewBox", `${bbox.x - margin} ${bbox.y - margin} ${outW} ${outH}`);

        const svgData = new XMLSerializer().serializeToString(clonedSvg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);

        img.onload = () => {
            canvas.width = outW * 2;
            canvas.height = outH * 2;
            ctx.scale(2, 2);
            ctx.fillStyle = "#2A0507";
            ctx.fillRect(0, 0, outW, outH);
            ctx.drawImage(img, 0, 0);

            const link = document.createElement("a");
            link.href = canvas.toDataURL("image/png");
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            if (window.showToast) window.showToast("Đã xuất ảnh Phả Đồ Họ Trần độ nét cao để in ấn!");
        };
        img.src = url;
    }

    focusMember(memberId) {
        if (!this.container || !window.familyDataManager) return;
        const dm = window.familyDataManager;
        const member = dm.getMemberById(memberId);
        if (!member) return;

        const visibleInCurrent = dm.getFilteredMembersWithAncestors(this.branchFilter).some(m => m.id === memberId);
        if (!visibleInCurrent) {
            this.branchFilter = "Tất cả";
            const sel = document.getElementById("global-branch-select");
            if (sel) sel.value = "Tất cả";
            this.render();
        }

        if (!this.rootData) return;

        const expandAncestors = (node) => {
            if (!node) return false;
            if (node.data && node.data.id === memberId) return true;
            const list = (node.children || []).concat(node._children || []);
            for (const c of list) {
                if (expandAncestors(c)) {
                    if (node._children) {
                        node.children = (node.children || []).concat(node._children);
                        node._children = null;
                    }
                    return true;
                }
            }
            return false;
        };

        expandAncestors(this.rootData);
        this.update(this.rootData);

        setTimeout(() => {
            const target = this.rootData.descendants().find(d => d.data.id === memberId);
            if (!target || !this.svg || !this.zoom) return;
            const isHorizontal = this.orientation === "horizontal";
            const tx = isHorizontal ? target.y : target.x;
            const ty = isHorizontal ? target.x : target.y;
            const w = this.container.clientWidth || 1100;
            const h = this.container.clientHeight || 660;
            const scale = 1.15;

            this.svg.transition().duration(650).call(
                this.zoom.transform,
                d3.zoomIdentity.translate(w / 2 - scale * tx, h / 2 - scale * ty).scale(scale)
            );

            this.nodesLayer.selectAll(".tree-node").classed("node-highlighted", false);
            const el = this.nodesLayer.selectAll(".tree-node").filter(d => d.data.id === memberId);
            el.classed("node-highlighted", true);
            setTimeout(() => el.classed("node-highlighted", false), 4500);
        }, 200);
    }
}

window.ClassicTree = ClassicTree;
