/**
 * TAB 4: TINH TÚ NGÂN HÀ — BẢN ĐỒ QUỸ ĐẠO CÁC THẾ HỆ TỎA RỘNG TỪ THỦY TỔ TRẦN KINH
 * - Trung tâm là ngôi sao chủ Đức Thủy Tổ Trần Kinh khắc chữ Hán "陳"
 * - 24 quỹ đạo đồng tâm tỏa rộng theo từng thế hệ + chế độ Mạng lưới trọng lực kéo thả
 */

class GalaxyOrbit {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.mode = "orbit";
        this.branchFilter = "Tất cả";
        this.svg = null;
        this.g = null;
        this.simulation = null;
        this.zoom = null;
    }

    init() {
        if (!this.container) return;
        this.render();
    }

    setFilter(branch) {
        this.branchFilter = branch || "Tất cả";
        this.render();
    }

    setMode(mode) {
        this.mode = mode;
        this.render();
    }

    zoomIn() {
        if (this.svg && this.zoom) this.svg.transition().duration(280).call(this.zoom.scaleBy, 1.3);
    }

    zoomOut() {
        if (this.svg && this.zoom) this.svg.transition().duration(280).call(this.zoom.scaleBy, 0.76);
    }

    resetZoom(animate = true) {
        if (!this.svg || !this.zoom || !this.g) return;
        const width = this.container.clientWidth || 1050;
        const height = this.container.clientHeight || 600;
        const bbox = this.g.node().getBBox();
        if (!bbox || !bbox.width) return;
        const scale = Math.min(1.05, 0.88 / Math.max(bbox.width / width, bbox.height / height));
        const midX = bbox.x + bbox.width / 2;
        const midY = bbox.y + bbox.height / 2;
        const transform = d3.zoomIdentity.translate(width / 2 - scale * midX, height / 2 - scale * midY).scale(scale);
        if (animate) this.svg.transition().duration(500).call(this.zoom.transform, transform);
        else this.svg.call(this.zoom.transform, transform);
    }

    render() {
        if (!window.d3 || !window.familyDataManager || !this.container) return;
        if (this.simulation) {
            this.simulation.stop();
            this.simulation = null;
        }

        this.container.innerHTML = "";
        const width = this.container.clientWidth || 1050;
        const height = this.container.clientHeight || 600;
        const members = window.familyDataManager.getFilteredMembersWithAncestors(this.branchFilter);
        if (!members.length) return;

        this.svg = d3.select(this.container)
            .append("svg")
            .attr("width", "100%")
            .attr("height", "100%")
            .attr("viewBox", [0, 0, width, height]);

        this.g = this.svg.append("g").attr("class", "galaxy-viewport");
        this.zoom = d3.zoom()
            .scaleExtent([0.18, 4])
            .on("zoom", (event) => this.g.attr("transform", event.transform));
        this.svg.call(this.zoom);

        // Bụi sao nền Đông A
        const bg = this.g.append("g");
        for (let i = 0; i < 140; i++) {
            bg.append("circle")
                .attr("cx", (Math.random() - 0.5) * width * 2.4 + width / 2)
                .attr("cy", (Math.random() - 0.5) * height * 2.4 + height / 2)
                .attr("r", Math.random() * 1.5 + 0.4)
                .attr("fill", i % 3 === 0 ? "#FFE49E" : "#FFFFFF")
                .attr("opacity", Math.random() * 0.55 + 0.15);
        }

        if (this.mode === "orbit") {
            this.renderOrbit(this.g, members, width, height);
            setTimeout(() => this.resetZoom(false), 60);
        } else {
            this.renderForce(this.g, members, width, height);
        }
    }

    renderOrbit(g, members, width, height) {
        const gCenter = g.append("g").attr("transform", `translate(${width / 2}, ${height / 2})`);
        const groups = {};
        members.forEach(m => {
            const gNum = Number(m.doi_thu) || 1;
            if (!groups[gNum]) groups[gNum] = [];
            groups[gNum].push(m);
        });
        const genList = Object.keys(groups).map(Number).sort((a, b) => a - b);
        const step = 62;

        genList.forEach((gen, ringIdx) => {
            if (ringIdx === 0) return;
            const r = ringIdx * step;
            gCenter.append("circle")
                .attr("r", r)
                .attr("fill", "none")
                .attr("stroke", "#D4AF37")
                .attr("stroke-width", 1)
                .attr("stroke-dasharray", "5,4")
                .attr("opacity", 0.34);

            gCenter.append("text")
                .attr("x", 6)
                .attr("y", -r + 13)
                .attr("fill", "#FFE49E")
                .attr("font-size", "9.5px")
                .attr("opacity", 0.72)
                .text(`ĐỜI ${gen}`);
        });

        const nodes = [];
        const nodeMap = new Map();
        genList.forEach((gen, ringIdx) => {
            const list = groups[gen];
            const r = ringIdx * step;
            const angleStep = (2 * Math.PI) / (list.length || 1);
            list.forEach((m, idx) => {
                const angle = idx * angleStep - Math.PI / 2 + (ringIdx * 0.18);
                const node = {
                    ...m,
                    x: r === 0 ? 0 : r * Math.cos(angle),
                    y: r === 0 ? 0 : r * Math.sin(angle),
                    radius: gen === 1 ? 26 : (m.truc_chinh ? 13 : 9.5)
                };
                nodes.push(node);
                nodeMap.set(m.id, node);
            });
        });

        const linksG = gCenter.append("g");
        nodes.forEach(t => {
            if (t.parent_id && nodeMap.has(t.parent_id)) {
                const s = nodeMap.get(t.parent_id);
                linksG.append("line")
                    .attr("x1", s.x)
                    .attr("y1", s.y)
                    .attr("x2", t.x)
                    .attr("y2", t.y)
                    .attr("stroke", (s.truc_chinh && t.truc_chinh) ? "#FFD700" : "#B91C1C")
                    .attr("stroke-width", (s.truc_chinh && t.truc_chinh) ? 2.2 : 1.2)
                    .attr("stroke-opacity", (s.truc_chinh && t.truc_chinh) ? 0.85 : 0.55);
            }
        });

        const starG = gCenter.selectAll(".orbit-star")
            .data(nodes)
            .enter().append("g")
            .attr("class", "orbit-star")
            .attr("transform", d => `translate(${d.x}, ${d.y})`)
            .style("cursor", "pointer")
            .on("click", (e, d) => {
                if (window.showMemberDetailModal) window.showMemberDetailModal(d.id);
            });

        starG.append("circle")
            .attr("r", d => d.radius + 5)
            .attr("fill", d => d.doi_thu === 1 ? "rgba(255, 215, 0, 0.35)" : "rgba(212, 175, 55, 0.16)");

        starG.append("circle")
            .attr("r", d => d.radius)
            .attr("fill", d => {
                if (d.doi_thu === 1) return "#FFD700";
                if (d.truc_chinh) return "#DC2626";
                return d.gioi_tinh === "Nữ" ? "#F59E0B" : "#7F1D1D";
            })
            .attr("stroke", "#FFE49E")
            .attr("stroke-width", d => d.doi_thu === 1 ? 2.5 : 1.5);

        starG.filter(d => d.doi_thu === 1).append("text")
            .attr("text-anchor", "middle")
            .attr("dy", "6px")
            .attr("fill", "#4A0808")
            .attr("font-family", "'KaiTi','STKaiti',serif")
            .attr("font-size", "18px")
            .attr("font-weight", "bold")
            .text("陳");

        starG.append("text")
            .attr("dy", d => d.radius + 13)
            .attr("text-anchor", "middle")
            .attr("fill", d => d.truc_chinh ? "#FFE49E" : "#F3DFC1")
            .attr("font-size", d => d.doi_thu <= 6 ? "10.5px" : "9.5px")
            .attr("font-weight", d => d.truc_chinh ? "700" : "500")
            .text(d => d.ho_ten);
    }

    renderForce(g, members, width, height) {
        const nodes = members.map(m => ({ ...m, radius: m.doi_thu === 1 ? 24 : (m.truc_chinh ? 13 : 9.5) }));
        const map = new Map(nodes.map(n => [n.id, n]));
        const links = [];
        nodes.forEach(n => {
            if (n.parent_id && map.has(n.parent_id)) {
                links.push({ source: n.parent_id, target: n.id, mainline: !!(n.truc_chinh && map.get(n.parent_id).truc_chinh) });
            }
        });

        this.simulation = d3.forceSimulation(nodes)
            .force("link", d3.forceLink(links).id(d => d.id).distance(78))
            .force("charge", d3.forceManyBody().strength(-240))
            .force("center", d3.forceCenter(width / 2, height / 2))
            .force("collision", d3.forceCollide().radius(d => d.radius + 16));

        const link = g.append("g")
            .selectAll("line")
            .data(links)
            .enter().append("line")
            .attr("stroke", d => d.mainline ? "#FFD700" : "#B91C1C")
            .attr("stroke-width", d => d.mainline ? 2.4 : 1.3)
            .attr("stroke-opacity", 0.78);

        const node = g.append("g")
            .selectAll("g")
            .data(nodes)
            .enter().append("g")
            .style("cursor", "grab")
            .call(d3.drag()
                .on("start", (event, d) => {
                    if (!event.active) this.simulation.alphaTarget(0.3).restart();
                    d.fx = d.x;
                    d.fy = d.y;
                })
                .on("drag", (event, d) => {
                    d.fx = event.x;
                    d.fy = event.y;
                })
                .on("end", (event, d) => {
                    if (!event.active) this.simulation.alphaTarget(0);
                    d.fx = null;
                    d.fy = null;
                })
            )
            .on("click", (e, d) => {
                if (window.showMemberDetailModal) window.showMemberDetailModal(d.id);
            });

        node.append("circle")
            .attr("r", d => d.radius)
            .attr("fill", d => d.doi_thu === 1 ? "#FFD700" : (d.truc_chinh ? "#DC2626" : "#7F1D1D"))
            .attr("stroke", "#FFE49E")
            .attr("stroke-width", 1.8);

        node.append("text")
            .attr("dy", d => d.radius + 12)
            .attr("text-anchor", "middle")
            .attr("fill", "#FFE49E")
            .attr("font-size", "10px")
            .text(d => d.ho_ten);

        this.simulation.on("tick", () => {
            link
                .attr("x1", d => d.source.x)
                .attr("y1", d => d.source.y)
                .attr("x2", d => d.target.x)
                .attr("y2", d => d.target.y);
            node.attr("transform", d => `translate(${d.x},${d.y})`);
        });
    }
}

window.GalaxyOrbit = GalaxyOrbit;
