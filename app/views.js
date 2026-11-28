import { data } from './data.js';
import { charts } from './charts.js';

export const views = {
  overview() {
    const kpisHtml = data.kpis2024.map(k => `
      <div class="bps-card bps-kpi-card">
        <div class="bps-kpi-label">${k.label}</div>
        <div class="bps-kpi-value">${k.value}</div>
        <div class="bps-kpi-change">${k.change}</div>
        <div class="bps-source-tag">Source: ${k.source}</div>
      </div>
    `).join('');

    const gdpPoints = data.gdpGrowthYears.map(d => ({ label: String(d.year), value: d.growth }));
    const chartHtml = charts.bar(gdpPoints, { width: 600, height: 260, unit: '%' });

    return `
      <div class="bps-page-header">
        <h1>Arunika — Indonesia in Numbers</h1>
        <p class="bps-subtitle">Comprehensive official statistics from ${data.publisher}. Explore macroeconomic indicators, demographics, labor, prices, and regional data.</p>
      </div>

      <div class="bps-section-title">
        <h2>Key National Indicators (2024)</h2>
        <span class="bps-badge">Official BPS Release</span>
      </div>
      <div class="bps-grid-3">
        ${kpisHtml}
      </div>

      <div class="bps-card bps-chart-section">
        <div class="bps-card-header">
          <h3>Real GDP Growth Rate (2020–2024)</h3>
          <span class="bps-source-tag">Source: BPS National Accounts 2024</span>
        </div>
        <div class="bps-chart-container">
          ${chartHtml}
        </div>
      </div>

      <div class="bps-section-title">
        <h2>Explore Statistical Domains</h2>
      </div>
      <div class="bps-grid-3 bps-nav-cards">
        <a href="#/population" class="bps-card bps-nav-card">
          <h3>👥 Population & Demographics</h3>
          <p>Total population trends, age structure breakdown, and largest provinces.</p>
          <span class="bps-link-arrow">View Population →</span>
        </a>
        <a href="#/economy" class="bps-card bps-nav-card">
          <h3>📈 Economy & Production</h3>
          <p>GDP growth, sectoral shares, trade surplus, and economic sectors.</p>
          <span class="bps-link-arrow">View Economy →</span>
        </a>
        <a href="#/labour" class="bps-card bps-nav-card">
          <h3>💼 Labour & Workforce</h3>
          <p>Unemployment rates, labour force participation, and wage statistics.</p>
          <span class="bps-link-arrow">View Labour →</span>
        </a>
        <a href="#/prices" class="bps-card bps-nav-card">
          <h3>🪙 Prices & Inflation</h3>
          <p>Consumer Price Index, headline/food/core inflation, and regional variations.</p>
          <span class="bps-link-arrow">View Prices →</span>
        </a>
        <a href="#/regions" class="bps-card bps-nav-card">
          <h3>🗺️ Regions & Provinces</h3>
          <p>Searchable and sortable database of all 38 Indonesian provinces.</p>
          <span class="bps-link-arrow">View Regions →</span>
        </a>
        <a href="#/sources" class="bps-card bps-nav-card">
          <h3>📚 Sources & Methodology</h3>
          <p>Publisher information, statistical methodology, and dataset inventory.</p>
          <span class="bps-link-arrow">View Sources →</span>
        </a>
      </div>
    `;
  },

  population() {
    const popPoints = data.populationYears.map(d => ({ label: String(d.year), value: d.population }));
    const chartHtml = charts.line(popPoints, { width: 600, height: 260 });

    const ageRows = data.ageStructure.map(a => `
      <tr>
        <td><strong>${a.group}</strong></td>
        <td>${a.share}</td>
        <td>${a.total}</td>
      </tr>
    `).join('');

    const provRows = data.largestProvinces.map(p => `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.pop}</td>
        <td>${p.share}</td>
      </tr>
    `).join('');

    return `
      <div class="bps-page-header">
        <h1>Population & Demographics</h1>
        <p class="bps-subtitle">Indonesia population growth, age distribution, and most populous provinces.</p>
      </div>

      <div class="bps-grid-2">
        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Total Population (2020–2024)</h3>
            <span class="bps-source-tag">Source: BPS Population Census / Intercensal Survey</span>
          </div>
          <div class="bps-chart-container">
            ${chartHtml}
          </div>
          <p class="bps-note">In 2024, Indonesia's population reached 281.6 million people with an annual growth rate of +1.13%.</p>
        </div>

        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Age Structure (2024)</h3>
            <span class="bps-source-tag">Source: BPS 2024</span>
          </div>
          <table class="bps-table">
            <thead>
              <tr>
                <th>Age Group</th>
                <th>Percentage</th>
                <th>Total Population</th>
              </tr>
            </thead>
            <tbody>
              ${ageRows}
            </tbody>
          </table>
          <p class="bps-note" style="margin-top:16px;">Indonesia enjoys a demographic dividend with nearly 70% of the population in the working-age bracket (15–64 years).</p>
        </div>
      </div>

      <div class="bps-card" style="margin-top:24px;">
        <div class="bps-card-header">
          <h3>Largest Provinces by Population (2024)</h3>
          <span class="bps-source-tag">Source: BPS Regional Statistics 2024</span>
        </div>
        <table class="bps-table">
          <thead>
            <tr>
              <th>Province</th>
              <th>Population</th>
              <th>Share of National Total</th>
            </tr>
          </thead>
          <tbody>
            ${provRows}
          </tbody>
        </table>
      </div>
    `;
  },

  economy(state = { sectorMode: 'share' }) {
    const gdpPoints = data.gdpGrowthYears.map(d => ({ label: String(d.year), value: d.growth }));
    const chartHtml = charts.line(gdpPoints, { width: 600, height: 260 });

    const isShare = state.sectorMode === 'share';
    const sectorRows = data.gdpSectors2024.map(s => {
      const val = isShare ? s.share : s.growth;
      const barColor = isShare ? '#1b4332' : '#d97706';
      return `
        <tr>
          <td><strong>${s.sector}</strong></td>
          <td class="${isShare ? 'bps-highlight-col' : ''}">${s.share.toFixed(2)}%</td>
          <td class="${!isShare ? 'bps-highlight-col' : ''}">${s.growth.toFixed(2)}%</td>
          <td>
            <div class="bps-mini-bar-bg">
              <div class="bps-mini-bar-fill" style="width: ${Math.min(100, val * (isShare ? 4 : 8))}%; background: ${barColor};"></div>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    return `
      <div class="bps-page-header">
        <h1>Economy & Production</h1>
        <p class="bps-subtitle">Nominal GDP, economic growth trajectory, sector breakdown, and foreign trade.</p>
      </div>

      <div class="bps-grid-2">
        <div class="bps-card">
          <div class="bps-card-header">
            <h3>GDP Growth Rate (2020–2024)</h3>
            <span class="bps-source-tag">Source: BPS National Accounts</span>
          </div>
          <div class="bps-chart-container">
            ${chartHtml}
          </div>
          <p class="bps-note">Indonesia maintained steady post-pandemic economic expansion around 5.03% in 2024.</p>
        </div>

        <div class="bps-card">
          <div class="bps-card-header">
            <h3>International Trade (2024)</h3>
            <span class="bps-source-tag">Source: BPS Trade Statistics 2024</span>
          </div>
          <div class="bps-trade-box">
            <div class="bps-trade-item">
              <span class="bps-trade-label">Total Exports</span>
              <span class="bps-trade-val">${data.trade2024.exports}</span>
            </div>
            <div class="bps-trade-item">
              <span class="bps-trade-label">Total Imports</span>
              <span class="bps-trade-val">${data.trade2024.imports}</span>
            </div>
            <div class="bps-trade-item bps-trade-surplus">
              <span class="bps-trade-label">Trade Balance (Surplus)</span>
              <span class="bps-trade-val">${data.trade2024.surplus}</span>
            </div>
          </div>
          <p class="bps-note" style="margin-top:20px;">Indonesia continues to record consistent trade surpluses driven by commodity exports and downstream industries.</p>
        </div>
      </div>

      <div class="bps-card" style="margin-top:24px;">
        <div class="bps-card-header" style="flex-wrap:wrap;gap:12px;">
          <div>
            <h3>Economic Sector (BPS classification)</h3>
            <span class="bps-source-tag">Source: BPS 2024 GDP Breakdown</span>
          </div>
          <div class="bps-toggle-group">
            <button class="bps-btn ${isShare ? 'active' : ''}" data-action="set-sector-mode" data-mode="share">Share of GDP (%)</button>
            <button class="bps-btn ${!isShare ? 'active' : ''}" data-action="set-sector-mode" data-mode="growth">Sector Growth (%)</button>
          </div>
        </div>
        <table class="bps-table">
          <thead>
            <tr>
              <th>Economic Sector (BPS classification)</th>
              <th class="${isShare ? 'bps-highlight-col' : ''}">Share of GDP</th>
              <th class="${!isShare ? 'bps-highlight-col' : ''}">Sector Growth</th>
              <th>Relative Visual</th>
            </tr>
          </thead>
          <tbody>
            ${sectorRows}
          </tbody>
        </table>
      </div>
    `;
  },

  labour() {
    const unempPoints = data.labourHistory.map(d => ({ label: String(d.year), value: d.unemployment }));
    const chartHtml = charts.line(unempPoints, { width: 600, height: 260 });

    const historyRows = data.labourHistory.map(h => `
      <tr>
        <td><strong>${h.year}</strong></td>
        <td>${h.unemployment}%</td>
        <td>${h.labourForce} million</td>
        <td>${h.informalShare}%</td>
      </tr>
    `).join('');

    return `
      <div class="bps-page-header">
        <h1>Labour & Workforce</h1>
        <p class="bps-subtitle">Employment statistics, unemployment trends, labour force participation, and wage indicators from the BPS Sakernas survey.</p>
      </div>

      <div class="bps-grid-3" style="margin-bottom:24px;">
        <div class="bps-card bps-kpi-card">
          <div class="bps-kpi-label">Unemployment Rate (2024)</div>
          <div class="bps-kpi-value">4.76%</div>
          <div class="bps-kpi-change">Down from 5.32% in 2023</div>
          <div class="bps-source-tag">Source: BPS Sakernas Aug 2024</div>
        </div>
        <div class="bps-card bps-kpi-card">
          <div class="bps-kpi-label">Total Labour Force</div>
          <div class="bps-kpi-value">152.11M</div>
          <div class="bps-kpi-change">+4.4M vs previous year</div>
          <div class="bps-source-tag">Source: BPS Sakernas 2024</div>
        </div>
        <div class="bps-card bps-kpi-card">
          <div class="bps-kpi-label">Average Monthly Wage</div>
          <div class="bps-kpi-value">${data.wages2024.averageMonthly}</div>
          <div class="bps-kpi-change">Formal: ${data.wages2024.formalMonthly} | Informal: ${data.wages2024.informalMonthly}</div>
          <div class="bps-source-tag">Source: ${data.wages2024.source}</div>
        </div>
      </div>

      <div class="bps-grid-2">
        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Unemployment Rate Trend (2020–2024)</h3>
            <span class="bps-source-tag">Source: BPS Sakernas</span>
          </div>
          <div class="bps-chart-container">
            ${chartHtml}
          </div>
          <p class="bps-note">Unemployment has steadily decreased post-pandemic, falling below pre-2020 levels to 4.76% in August 2024.</p>
        </div>

        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Historical Labour Force Metrics</h3>
            <span class="bps-source-tag">Source: BPS Sakernas Survey</span>
          </div>
          <table class="bps-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Unemployment</th>
                <th>Labour Force</th>
                <th>Informal Sector</th>
              </tr>
            </thead>
            <tbody>
              ${historyRows}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  prices(state = { selectedYear: '2024' }) {
    const selectedYear = state.selectedYear || '2024';
    const cpiPoints = data.inflationYears.map(d => ({ label: String(d.year), value: d.headline }));
    const chartHtml = charts.line(cpiPoints, { width: 600, height: 260 });

    const tableRows = data.inflationYears.map(inf => `
      <tr class="${String(inf.year) === selectedYear ? 'bps-selected-row' : ''}">
        <td><strong>${inf.year}</strong></td>
        <td>${inf.headline}%</td>
        <td>${inf.food}%</td>
        <td>${inf.core}%</td>
        <td>
          <button class="bps-btn-sm ${String(inf.year) === selectedYear ? 'active' : ''}" data-action="select-year" data-year="${inf.year}">
            ${String(inf.year) === selectedYear ? 'Selected' : 'Select'}
          </button>
        </td>
      </tr>
    `).join('');

    const currentYearData = data.inflationYears.find(i => String(i.year) === selectedYear) || data.inflationYears[4];

    return `
      <div class="bps-page-header">
        <h1>Prices & Inflation</h1>
        <p class="bps-subtitle">Consumer Price Index (CPI), headline inflation, food inflation, core inflation, and regional price variations.</p>
      </div>

      <div class="bps-grid-3" style="margin-bottom:24px;">
        <div class="bps-card bps-kpi-card">
          <div class="bps-kpi-label">Highest Provincial Inflation (2024)</div>
          <div class="bps-kpi-value">${data.pricesRegional2024.highest.rate}</div>
          <div class="bps-kpi-change">${data.pricesRegional2024.highest.province}</div>
          <div class="bps-source-tag">Source: BPS 2024</div>
        </div>
        <div class="bps-card bps-kpi-card">
          <div class="bps-kpi-label">Lowest Provincial Inflation (2024)</div>
          <div class="bps-kpi-value">${data.pricesRegional2024.lowest.rate}</div>
          <div class="bps-kpi-change">${data.pricesRegional2024.lowest.province}</div>
          <div class="bps-source-tag">Source: BPS 2024</div>
        </div>
        <div class="bps-card bps-kpi-card">
          <div class="bps-kpi-label">Bank Indonesia Target Band</div>
          <div class="bps-kpi-value">1.5% – 3.5%</div>
          <div class="bps-kpi-change">National Headline: ${data.pricesRegional2024.national}</div>
          <div class="bps-source-tag">Source: BI & BPS 2024</div>
        </div>
      </div>

      <div class="bps-grid-2">
        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Headline CPI Inflation Trend (2020–2024)</h3>
            <span class="bps-source-tag">Source: BPS Consumer Price Index</span>
          </div>
          <div class="bps-chart-container">
            ${chartHtml}
          </div>
          <p class="bps-note">Inflation moderated significantly in 2024 to 1.57%, remaining well within Bank Indonesia's target corridor.</p>
        </div>

        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Annual Inflation Breakdown by Category</h3>
            <span class="bps-source-tag">Source: BPS CPI Reports</span>
          </div>
          <table class="bps-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Headline</th>
                <th>Food</th>
                <th>Core</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
          <p class="bps-note" style="margin-top:16px;">Selected Year (${selectedYear}) Headline CPI Inflation: <strong>${currentYearData.headline}%</strong> (Food: ${currentYearData.food}%, Core: ${currentYearData.core}%).</p>
        </div>
      </div>
    `;
  },

  regions(state = { search: '', sortBy: 'name', sortDir: 'asc', selectedProvince: null }) {
    const search = (state.search || '').toLowerCase();
    const sortBy = state.sortBy || 'name';
    const sortDir = state.sortDir || 'asc';

    // Filtering
    let filtered = data.provinces.filter(p => 
      p.name.toLowerCase().includes(search) || 
      p.island.toLowerCase().includes(search) ||
      p.grdp.toLowerCase().includes(search)
    );

    // Sorting function (with robust numeric parsing per instructions)
    filtered.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      if (sortBy === 'pop') {
        // e.g. "50.30M", "756K" -> convert to millions
        valA = parseNum(valA);
        valB = parseNum(valB);
      } else if (sortBy === 'area') {
        // e.g. "57,956 km²" -> number
        valA = parseFloat(valA.replace(/,/g, '').replace(' km²', '')) || 0;
        valB = parseFloat(valB.replace(/,/g, '').replace(' km²', '')) || 0;
      } else if (sortBy === 'density') {
        // e.g. "96 /km²", "1,422 /km²" -> number
        valA = parseFloat(valA.replace(/,/g, '').replace(' /km²', '')) || 0;
        valB = parseFloat(valB.replace(/,/g, '').replace(' /km²', '')) || 0;
      } else if (sortBy === 'grdp') {
        // e.g. "Rp 47.2M" -> number
        valA = parseFloat(valA.replace('Rp ', '').replace('M', '')) || 0;
        valB = parseFloat(valB.replace('Rp ', '').replace('M', '')) || 0;
      } else {
        valA = String(valA).toLowerCase();
        valB = String(valB).toLowerCase();
      }

      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    function parseNum(str) {
      if (!str) return 0;
      if (str.endsWith('M')) {
        return parseFloat(str.replace('M', '')) || 0;
      }
      if (str.endsWith('K')) {
        return (parseFloat(str.replace('K', '')) || 0) / 1000;
      }
      return parseFloat(str.replace(/,/g, '')) || 0;
    }

    const rows = filtered.map(p => `
      <tr class="bps-clickable-row" data-action="open-province" data-name="${escapeHtml(p.name)}">
        <td><strong>${escapeHtml(p.name)}</strong></td>
        <td>${escapeHtml(p.island)}</td>
        <td>${escapeHtml(p.pop)}</td>
        <td>${escapeHtml(p.area)}</td>
        <td>${escapeHtml(p.density)}</td>
        <td>${escapeHtml(p.grdp)}</td>
      </tr>
    `).join('');

    const modalHtml = state.selectedProvince ? (() => {
      const p = data.provinces.find(item => item.name === state.selectedProvince);
      if (!p) return '';
      return `
        <div class="bps-modal-overlay" data-action="close-modal">
          <div class="bps-modal-content" onclick="event.stopPropagation()">
            <div class="bps-modal-header">
              <h2>${escapeHtml(p.name)} (${escapeHtml(p.island)})</h2>
              <button class="bps-close-btn" data-action="close-modal">✕</button>
            </div>
            <div class="bps-modal-body">
              <div class="bps-grid-2">
                <div class="bps-kpi-card" style="background:#f8fafc;padding:16px;border-radius:8px;">
                  <div class="bps-kpi-label">Population</div>
                  <div class="bps-kpi-value" style="font-size:1.5rem;">${escapeHtml(p.pop)}</div>
                </div>
                <div class="bps-kpi-card" style="background:#f8fafc;padding:16px;border-radius:8px;">
                  <div class="bps-kpi-label">Area</div>
                  <div class="bps-kpi-value" style="font-size:1.5rem;">${escapeHtml(p.area)}</div>
                </div>
                <div class="bps-kpi-card" style="background:#f8fafc;padding:16px;border-radius:8px;">
                  <div class="bps-kpi-label">Population Density</div>
                  <div class="bps-kpi-value" style="font-size:1.5rem;">${escapeHtml(p.density)}</div>
                </div>
                <div class="bps-kpi-card" style="background:#f8fafc;padding:16px;border-radius:8px;">
                  <div class="bps-kpi-label">GRDP per Capita</div>
                  <div class="bps-kpi-value" style="font-size:1.5rem;">${escapeHtml(p.grdp)}</div>
                </div>
              </div>
              <p class="bps-note" style="margin-top:20px;">Official provincial profile data published by BPS — Statistics Indonesia.</p>
            </div>
            <div class="bps-modal-footer">
              <button class="bps-btn" data-action="close-modal">Close</button>
            </div>
          </div>
        </div>
      `;
    })() : '';

    return `
      <div class="bps-page-header">
        <h1>Regions & Provinces</h1>
        <p class="bps-subtitle">Searchable and sortable database of all 38 Indonesian provinces. Click any row for detailed provincial statistics.</p>
      </div>

      <div class="bps-card">
        <div class="bps-toolbar">
          <div class="bps-search-box">
            <input type="text" id="bpsSearchInput" placeholder="Search province or island..." value="${escapeHtml(state.search || '')}">
          </div>
          <div class="bps-sort-info">
            Showing ${filtered.length} of ${data.provinces.length} provinces
          </div>
        </div>

        <div class="bps-table-wrapper">
          <table class="bps-table bps-sortable-table">
            <thead>
              <tr>
                <th data-action="sort" data-col="name">Province ${sortArrow('name', sortBy, sortDir)}</th>
                <th data-action="sort" data-col="island">Island ${sortArrow('island', sortBy, sortDir)}</th>
                <th data-action="sort" data-col="pop">Population ${sortArrow('pop', sortBy, sortDir)}</th>
                <th data-action="sort" data-col="area">Area ${sortArrow('area', sortBy, sortDir)}</th>
                <th data-action="sort" data-col="density">Density ${sortArrow('density', sortBy, sortDir)}</th>
                <th data-action="sort" data-col="grdp">GRDP / Capita ${sortArrow('grdp', sortBy, sortDir)}</th>
              </tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        </div>
      </div>
      ${modalHtml}
    `;
  },

  sources() {
    const datasetRows = data.datasetsList.map(ds => `
      <tr>
        <td><strong>${ds.name}</strong></td>
        <td>${ds.frequency}</td>
        <td>${ds.publisher}</td>
        <td>${ds.latest}</td>
      </tr>
    `).join('');

    return `
      <div class="bps-page-header">
        <h1>Sources & Methodology</h1>
        <p class="bps-subtitle">Official publication standards, institutional data provenance, and dataset inventory.</p>
      </div>

      <div class="bps-grid-2">
        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Publisher Information</h3>
            <span class="bps-source-tag">BPS Indonesia</span>
          </div>
          <p><strong>${data.publisher}</strong> is the non-ministerial government agency of Indonesia responsible for conducting statistical surveys and censuses. Established under Law Number 16 Year 1997 on Statistics, BPS provides reliable data for national development planning.</p>
          <p style="margin-top:12px;">All figures presented in Arunika are rounded published values sourced directly from official BPS publications, Bank Indonesia monetary reports, and national censuses.</p>
        </div>

        <div class="bps-card">
          <div class="bps-card-header">
            <h3>Methodological Standards</h3>
            <span class="bps-source-tag">UN Fundamental Principles</span>
          </div>
          <p>BPS adheres to the United Nations Fundamental Principles of Official Statistics, ensuring professional independence, impartiality, scientific soundness of data collection, and equal access for all users.</p>
          <p style="margin-top:12px;">Data collection methods include nationwide censuses (Population, Agriculture, Economic), monthly consumer price surveys across 90 cities, and bi-annual labor force surveys (Sakernas).</p>
        </div>
      </div>

      <div class="bps-card" style="margin-top:24px;">
        <div class="bps-card-header">
          <h3>Official Dataset Inventory</h3>
          <span class="bps-source-tag">Active BPS Catalogs</span>
        </div>
        <table class="bps-table">
          <thead>
            <tr>
              <th>Dataset Name</th>
              <th>Frequency</th>
              <th>Publisher</th>
              <th>Latest Release</th>
            </tr>
          </thead>
          <tbody>
            ${datasetRows}
          </tbody>
        </table>
      </div>
    `;
  },

  notFound() {
    return `
      <div class="bps-page-header" style="text-align:center;padding:60px 20px;">
        <h1 style="font-size:3rem;color:#1b4332;">404</h1>
        <h2>Page Not Found</h2>
        <p class="bps-subtitle" style="margin:20px auto;max-width:500px;">The requested national statistics page or hash route does not exist in Arunika.</p>
        <a href="#/" class="bps-btn" style="display:inline-block;margin-top:20px;padding:12px 24px;background:#1b4332;color:#ffffff;border-radius:6px;text-decoration:none;font-weight:600;">Return to Overview</a>
      </div>
    `;
  }
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sortArrow(col, currentSortBy, currentSortDir) {
  if (col !== currentSortBy) return '<span class="bps-sort-icon">↕</span>';
  return currentSortDir === 'asc' ? '<span class="bps-sort-icon">▲</span>' : '<span class="bps-sort-icon">▼</span>';
}
