// ============================================================================
// Advog.IA Segurança — Renderização, Gráficos Calculados e Interatividade
// ============================================================================

(function () {
  "use strict";

  const state = {
    priority: "Todas",
    search: ""
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeText(str) {
    return String(str)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function priorityIcon(priority) {
    if (priority === "Alta") {
      return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    }
    if (priority === "Média") {
      return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
    }
    return '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  }

  // --------------------------------------------------------------------------
  // 1. Calcular estatísticas reais a partir de PROPOSAL_DOCS
  // --------------------------------------------------------------------------
  function computeProposalStats() {
    const counts = { total: 0, Alta: 0, Média: 0, Baixa: 0 };
    const perDoc = PROPOSAL_DOCS.map((doc) => {
      const docCounts = { Alta: 0, Média: 0, Baixa: 0, total: doc.items.length };
      doc.items.forEach((item) => {
        counts.total += 1;
        counts[item.priority] += 1;
        docCounts[item.priority] += 1;
      });
      return {
        id: doc.id,
        name: doc.name,
        shortName: doc.shortName,
        ...docCounts
      };
    });
    return { counts, perDoc };
  }

  // --------------------------------------------------------------------------
  // 2. Renderizar 4 Pilares
  // --------------------------------------------------------------------------
  function renderPillars() {
    const container = document.getElementById("pillars-grid");
    container.innerHTML = PILLARS.map(
      (p) => `
      <article class="card pillar-card">
        <div class="pillar-card__top">
          <span class="pillar-letter" aria-hidden="true">${escapeHtml(p.code)}</span>
          <span class="pillar-tag">${escapeHtml(p.tag)}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
      </article>
    `
    ).join("");
  }

  // --------------------------------------------------------------------------
  // 3. Renderizar Entregas e Gates
  // --------------------------------------------------------------------------
  function renderDeliverablesAndGates() {
    const delivContainer = document.getElementById("deliverables-list");
    delivContainer.innerHTML = DELIVERABLES.map((item) => {
      const statusClass =
        item.status === "Em Execução"
          ? "status-pill--emerald"
          : item.status === "Ready"
          ? "status-pill--gold"
          : "status-pill--emerald";
      const urgencyClass =
        item.urgency === "Urgente" ? "status-pill--danger" : "status-pill--amber";

      return `
        <article class="card deliverable-card">
          <div class="deliverable-card__top">
            <span class="deliverable-id">${escapeHtml(item.id)}</span>
            <div class="badge-group">
              <span class="status-pill ${statusClass}">${escapeHtml(item.status)}</span>
              <span class="status-pill ${urgencyClass}">${escapeHtml(item.urgency)}</span>
            </div>
          </div>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.description)}</p>
          <p class="deliverable-owner">Responsável: ${escapeHtml(item.owner)}</p>
        </article>
      `;
    }).join("");

    const gatesContainer = document.getElementById("gates-list");
    gatesContainer.innerHTML = GATES.map(
      (gate) => `
      <article class="card gate-card">
        <h4>${escapeHtml(gate.name)}</h4>
        <p class="gate-card__owners">${escapeHtml(gate.owners)}</p>
        <ul class="gate-criteria">
          ${gate.criteria.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
        </ul>
      </article>
    `
    ).join("");
  }

  // --------------------------------------------------------------------------
  // 4. Renderizar Gráficos (Donut + Barras) calculados dos dados
  // --------------------------------------------------------------------------
  function renderCharts(stats) {
    const { counts, perDoc } = stats;

    // Atualizar contadores de KPI e filtros diretamente dos dados
    document.getElementById("kpi-total-proposals").textContent = counts.total;
    document.getElementById("kpi-high-proposals").textContent = counts.Alta;
    document.getElementById("kpi-total-docs").textContent = PROPOSAL_DOCS.length;
    document.getElementById("kpi-total-risks").textContent = RISKS.length;

    document.getElementById("chart-donut-total").textContent = `${counts.total} propostas`;
    document.getElementById("count-todas").textContent = counts.total;
    document.getElementById("count-alta").textContent = counts.Alta;
    document.getElementById("count-media").textContent = counts.Média;
    document.getElementById("count-baixa").textContent = counts.Baixa;

    // Donut SVG
    const segments = [
      { label: "Prioridade Alta", key: "Alta", value: counts.Alta, color: "#b42318" },
      { label: "Prioridade Média", key: "Média", value: counts.Média, color: "#d49b32" },
      { label: "Prioridade Baixa", key: "Baixa", value: counts.Baixa, color: "#15805d" }
    ];

    const r = 74;
    const cx = 98;
    const cy = 98;
    const circumference = 2 * Math.PI * r;
    let offset = 0;

    const arcsSvg = segments
      .map((seg) => {
        const fraction = seg.value / counts.total;
        const dash = fraction * circumference;
        const gap = circumference - dash;
        const svg = `<circle
          cx="${cx}" cy="${cy}" r="${r}"
          fill="none"
          stroke="${seg.color}"
          stroke-width="26"
          stroke-dasharray="${dash.toFixed(2)} ${gap.toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})"
        ><title>${seg.label}: ${seg.value} (${Math.round(fraction * 100)}%)</title></circle>`;
        offset += dash;
        return svg;
      })
      .join("");

    document.getElementById("donut-chart").innerHTML = `
      <svg viewBox="0 0 196 196" width="196" height="196" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee9dd" stroke-width="26" />
        ${arcsSvg}
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="30" font-weight="800" fill="#14221c">${counts.total}</text>
        <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#5d6f66">PROPOSTAS</text>
      </svg>
    `;

    document.getElementById("donut-legend").innerHTML = segments
      .map((seg) => {
        const pct = Math.round((seg.value / counts.total) * 100);
        return `
          <li>
            <span class="legend-left">
              <span class="legend-dot" style="background:${seg.color}" aria-hidden="true"></span>
              <span>${escapeHtml(seg.label)}</span>
            </span>
            <span class="legend-val">${seg.value} (${pct}%)</span>
          </li>
        `;
      })
      .join("");

    // Barras por documentação
    const maxDocCount = Math.max(...perDoc.map((d) => d.total));
    document.getElementById("bars-chart").innerHTML = perDoc
      .map((doc) => {
        const wAlta = (doc.Alta / maxDocCount) * 100;
        const wMedia = (doc.Média / maxDocCount) * 100;
        const wBaixa = (doc.Baixa / maxDocCount) * 100;
        const tooltip = `${doc.shortName}: ${doc.Alta} alta, ${doc.Média} média, ${doc.Baixa} baixa`;
        return `
          <div class="bar-row" title="${escapeHtml(tooltip)}">
            <div class="bar-row__meta">
              <span class="bar-row__label">${escapeHtml(doc.shortName)}</span>
              <span class="bar-row__count">${doc.total}</span>
            </div>
            <div class="bar-track">
              ${doc.Alta ? `<span class="bar-seg--alta" style="width:${wAlta.toFixed(1)}%"></span>` : ""}
              ${doc.Média ? `<span class="bar-seg--media" style="width:${wMedia.toFixed(1)}%"></span>` : ""}
              ${doc.Baixa ? `<span class="bar-seg--baixa" style="width:${wBaixa.toFixed(1)}%"></span>` : ""}
            </div>
          </div>
        `;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // 5. Renderizar 57 Propostas com Filtro de Prioridade e Busca
  // --------------------------------------------------------------------------
  function renderProposals() {
    const grid = document.getElementById("proposals-grid");
    const statusEl = document.getElementById("filter-status");
    const query = normalizeText(state.search.trim());

    let visibleProposals = 0;
    let visibleDocs = 0;

    const cardsHtml = PROPOSAL_DOCS.map((doc, idx) => {
      const docMatchesQuery = query && normalizeText(doc.name).includes(query);

      const filteredItems = doc.items.filter((item) => {
        const matchesPriority =
          state.priority === "Todas" || item.priority === state.priority;
        if (!matchesPriority) return false;
        if (!query) return true;
        if (docMatchesQuery) return true;
        const haystack = normalizeText(`${item.title} ${item.description} ${item.priority}`);
        return haystack.includes(query);
      });

      if (filteredItems.length === 0) return "";

      visibleDocs += 1;
      visibleProposals += filteredItems.length;

      const numStr = String(idx + 1).padStart(2, "0");

      return `
        <article class="card doc-card" id="doc-${escapeHtml(doc.id)}">
          <div class="doc-card__header">
            <h3 class="doc-card__title">
              <span class="doc-card__num">${numStr}</span>
              <span>${escapeHtml(doc.name)}</span>
            </h3>
            <span class="doc-card__count">${filteredItems.length} ${filteredItems.length === 1 ? "proposta" : "propostas"}</span>
          </div>
          <ul class="proposal-list">
            ${filteredItems
              .map((item) => {
                const textHtml = item.description
                  ? `<span class="proposal-item__title">${escapeHtml(item.title)}:</span> ${escapeHtml(item.description)}`
                  : `<span class="proposal-item__title">${escapeHtml(item.title)}</span>`;
                return `
                  <li class="proposal-item">
                    <div class="proposal-item__content">${textHtml}</div>
                    <span class="priority-badge priority-badge--${escapeHtml(item.priority)}">
                      ${priorityIcon(item.priority)}
                      <span>${escapeHtml(item.priority)}</span>
                    </span>
                  </li>
                `;
              })
              .join("")}
          </ul>
        </article>
      `;
    }).join("");

    if (visibleProposals === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p><strong>Nenhuma proposta encontrada</strong> para o filtro atual.</p>
          <p>Ajuste a prioridade selecionada ou limpe o campo de busca.</p>
        </div>
      `;
    } else {
      grid.innerHTML = cardsHtml;
    }

    const totalAll = PROPOSAL_DOCS.reduce((acc, d) => acc + d.items.length, 0);
    statusEl.innerHTML = `Exibindo <strong>${visibleProposals}</strong> de ${totalAll} propostas em <strong>${visibleDocs}</strong> ${visibleDocs === 1 ? "documentação" : "documentações"}.`;
  }

  // --------------------------------------------------------------------------
  // 6. Renderizar Top 5, Riscos, Checklist LGPD, Perguntas e Equipe
  // --------------------------------------------------------------------------
  function renderTopFive() {
    document.getElementById("top5-list").innerHTML = TOP_FIVE.map(
      (item) => `
      <li class="top5-card">
        <span class="top5-rank" aria-hidden="true">${escapeHtml(item.rank)}</span>
        <div class="top5-body">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.detail)}</p>
          <span class="top5-doc">Origem: ${escapeHtml(item.doc)}</span>
        </div>
      </li>
    `
    ).join("");
  }

  function renderRisks() {
    const counts = { Crítico: 0, Alto: 0, Médio: 0 };
    RISKS.forEach((r) => {
      counts[r.severity] = (counts[r.severity] || 0) + 1;
    });

    document.getElementById("severity-summary").innerHTML = `
      <div class="sev-chip sev-chip--critico">
        <span class="sev-chip__count">${counts["Crítico"]}</span>
        <span>Severidade Crítica</span>
      </div>
      <div class="sev-chip sev-chip--alto">
        <span class="sev-chip__count">${counts["Alto"]}</span>
        <span>Severidade Alta</span>
      </div>
      <div class="sev-chip sev-chip--medio">
        <span class="sev-chip__count">${counts["Médio"]}</span>
        <span>Severidade Média</span>
      </div>
      <div class="sev-chip">
        <span class="sev-chip__count">${RISKS.length}</span>
        <span>Total Registrado</span>
      </div>
    `;

    document.getElementById("risks-grid").innerHTML = RISKS.map((r) => {
      const badgeClass =
        r.severity === "Crítico"
          ? "status-pill--danger"
          : r.severity === "Alto"
          ? "status-pill--amber"
          : "status-pill--emerald";
      return `
        <article class="card risk-card">
          <div class="risk-card__top">
            <span class="risk-id">${escapeHtml(r.id)}</span>
            <span class="status-pill ${badgeClass}">${escapeHtml(r.severity)}</span>
          </div>
          <h3>${escapeHtml(r.title)}</h3>
          <p>${escapeHtml(r.detail)}</p>
        </article>
      `;
    }).join("");
  }

  function renderChecklist() {
    const claimed = CHECKLIST_CLAIMED.length;
    const gaps = CHECKLIST_GAPS.length;
    const total = claimed + gaps;
    const pct = Math.round((claimed / total) * 100);

    document.getElementById("checklist-progress-pct").textContent = `${pct}%`;
    document.getElementById("checklist-progress-desc").textContent =
      `${claimed} mecanismos alegados no projeto frente a ${gaps} lacunas identificadas (${total} itens avaliados no total).`;
    document.getElementById("checklist-progress-fill").style.width = `${pct}%`;
    document.getElementById("checklist-progressbar").setAttribute("aria-valuenow", String(pct));

    document.getElementById("claimed-count").textContent = `${claimed} itens`;
    document.getElementById("gaps-count").textContent = `${gaps} itens`;

    document.getElementById("claimed-list").innerHTML = CHECKLIST_CLAIMED.map(
      (item) => `
      <li>
        <span class="check-icon check-icon--ok" aria-hidden="true">✓</span>
        <span>${escapeHtml(item)}</span>
      </li>
    `
    ).join("");

    document.getElementById("gaps-list").innerHTML = CHECKLIST_GAPS.map(
      (item) => `
      <li>
        <span class="check-icon check-icon--gap" aria-hidden="true">!</span>
        <span>${escapeHtml(item)}</span>
      </li>
    `
    ).join("");
  }

  function renderQuestions() {
    document.getElementById("questions-grid").innerHTML = OPEN_QUESTIONS.map(
      (q) => `
      <article class="card question-card">
        <span class="question-num" aria-hidden="true">Q${escapeHtml(q.num)}</span>
        <div>
          <h3>${escapeHtml(q.title)}</h3>
          <p>${escapeHtml(q.detail)}</p>
        </div>
      </article>
    `
    ).join("");
  }

  function renderTeam() {
    document.getElementById("team-grid").innerHTML = TEAM.map(
      (member) => `
      <article class="card team-card ${member.highlight ? "team-card--me" : ""}">
        <div class="team-card__head">
          <span class="avatar" aria-hidden="true">${escapeHtml(member.initials)}</span>
          <div>
            <h3 class="team-card__name">${escapeHtml(member.name)}</h3>
            <p class="team-card__role">${escapeHtml(member.role)}</p>
          </div>
        </div>
        <p class="team-card__interface">
          <strong>${member.highlight ? "Escopo principal:" : "Interface com segurança:"}</strong>
          ${escapeHtml(member.interfaceSecurity)}
        </p>
      </article>
    `
    ).join("");
  }

  // --------------------------------------------------------------------------
  // 7. Eventos, Filtros, KPI Triggers, Scrollspy, Print e Copiar Link
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Priority filter pills
    const filterContainer = document.getElementById("priority-filters");
    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-priority]");
      if (!btn) return;
      setPriorityFilter(btn.dataset.priority);
    });

    // KPI click filter shortcut (e.g. clicking "28 de prioridade alta")
    document.querySelectorAll(".kpi-card[data-filter-trigger]").forEach((kpi) => {
      kpi.addEventListener("click", () => {
        const targetPriority = kpi.dataset.filterTrigger;
        if (targetPriority) {
          setPriorityFilter(targetPriority);
        }
      });
    });

    // Search input
    const searchInput = document.getElementById("proposal-search");
    const clearBtn = document.getElementById("btn-clear-search");

    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      clearBtn.hidden = state.search.length === 0;
      renderProposals();
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.search = "";
      clearBtn.hidden = true;
      searchInput.focus();
      renderProposals();
    });

    // Print button
    document.getElementById("btn-print").addEventListener("click", () => {
      window.print();
    });

    // Copy link button
    const copyBtn = document.getElementById("btn-copy-link");
    const copyLabel = document.getElementById("copy-link-label");
    copyBtn.addEventListener("click", async () => {
      const url = window.location.href.split("#")[0];
      try {
        await navigator.clipboard.writeText(url);
        copyLabel.textContent = "Link copiado!";
        setTimeout(() => {
          copyLabel.textContent = "Copiar link";
        }, 2200);
      } catch {
        window.prompt("Copie o link compartilhável:", url);
      }
    });

    // Active nav state via IntersectionObserver
    const navLinks = Array.from(document.querySelectorAll("#section-nav .nav-link"));
    const sectionIds = navLinks.map((a) => a.dataset.section);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible.length > 0) {
            const activeId = visible[0].target.id;
            navLinks.forEach((link) => {
              const isMatch = link.dataset.section === activeId;
              link.classList.toggle("active", isMatch);
              if (isMatch) link.setAttribute("aria-current", "true");
              else link.removeAttribute("aria-current");
            });
          }
        },
        { rootMargin: "-22% 0px -65% 0px", threshold: [0.05, 0.25, 0.5] }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  function setPriorityFilter(priority) {
    state.priority = priority;
    document.querySelectorAll("#priority-filters .filter-pill").forEach((pill) => {
      const active = pill.dataset.priority === priority;
      pill.classList.toggle("active", active);
      pill.setAttribute("aria-pressed", String(active));
    });
    renderProposals();
  }

  // --------------------------------------------------------------------------
  // Inicialização
  // --------------------------------------------------------------------------
  function init() {
    const stats = computeProposalStats();
    renderPillars();
    renderDeliverablesAndGates();
    renderCharts(stats);
    renderProposals();
    renderTopFive();
    renderRisks();
    renderChecklist();
    renderQuestions();
    renderTeam();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
