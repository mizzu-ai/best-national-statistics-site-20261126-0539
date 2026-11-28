// Hand-rolled SVG chart generator (no external libraries)
export const charts = {
  line(dataPoints, options = {}) {
    // dataPoints: array of { label: string, value: number }
    const width = options.width || 600;
    const height = options.height || 260;
    const padding = 45;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    if (!dataPoints || dataPoints.length === 0) return '<svg width="100%" height="200"><text x="20" y="50" fill="#666">No data</text></svg>';

    const values = dataPoints.map(d => d.value);
    const minVal = Math.min(0, ...values);
    const maxVal = Math.max(...values, 1) * 1.1; // 10% headroom
    const range = maxVal - minVal || 1;

    const getX = (i) => padding + (i / (dataPoints.length - 1 || 1)) * chartW;
    const getY = (val) => height - padding - ((val - minVal) / range) * chartH;

    let pointsStr = "";
    let circlesStr = "";
    dataPoints.forEach((d, i) => {
      const cx = getX(i);
      const cy = getY(d.value);
      pointsStr += `${cx},${cy} `;
      circlesStr += `<circle cx="${cx}" cy="${cy}" r="5" fill="#d97706" stroke="#ffffff" stroke-width="2"><title>${d.label}: ${d.value}</title></circle>`;
    });

    // Grid lines & Y axis labels
    let gridLines = "";
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const val = minVal + (range / steps) * i;
      const y = getY(val);
      gridLines += `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4" />`;
      gridLines += `<text x="${padding - 8}" y="${y + 4}" fill="#64748b" font-size="11" text-anchor="end">${val.toFixed(1)}</text>`;
    }

    // X axis labels
    let xLabels = "";
    dataPoints.forEach((d, i) => {
      const cx = getX(i);
      xLabels += `<text x="${cx}" y="${height - padding + 22}" fill="#64748b" font-size="11" text-anchor="middle">${d.label}</text>`;
    });

    return `<svg viewBox="0 0 ${width} ${height}" class="bps-svg-chart" width="100%" height="100%">
      <!-- Grid & Y Axis -->
      ${gridLines}
      <!-- Axis lines -->
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#cbd5e1" stroke-width="2" />
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#cbd5e1" stroke-width="2" />
      <!-- Line path -->
      <polyline fill="none" stroke="#1b4332" stroke-width="3" points="${pointsStr.trim()}" />
      <!-- Points -->
      ${circlesStr}
      <!-- X labels -->
      ${xLabels}
    </svg>`;
  },

  multiLine(dataPointsArray, seriesNames, options = {}) {
    // dataPointsArray: array of arrays of { label: string, value: number }
    const width = options.width || 600;
    const height = options.height || 260;
    const padding = 45;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    const allVals = dataPointsArray.flat().map(d => d.value);
    const minVal = Math.min(0, ...allVals);
    const maxVal = Math.max(...allVals, 1) * 1.1;
    const range = maxVal - minVal || 1;
    const len = dataPointsArray[0]?.length || 1;

    const getX = (i) => padding + (i / (len - 1 || 1)) * chartW;
    const getY = (val) => height - padding - ((val - minVal) / range) * chartH;

    const colors = ["#1b4332", "#d97706", "#2563eb", "#dc2626"];

    let gridLines = "";
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const val = minVal + (range / steps) * i;
      const y = getY(val);
      gridLines += `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4" />`;
      gridLines += `<text x="${padding - 8}" y="${y + 4}" fill="#64748b" font-size="11" text-anchor="end">${val.toFixed(1)}</text>`;
    }

    let xLabels = "";
    if (dataPointsArray[0]) {
      dataPointsArray[0].forEach((d, i) => {
        const cx = getX(i);
        xLabels += `<text x="${cx}" y="${height - padding + 22}" fill="#64748b" font-size="11" text-anchor="middle">${d.label}</text>`;
      });
    }

    let pathsSvg = "";
    dataPointsArray.forEach((series, sIdx) => {
      let pts = "";
      let circs = "";
      series.forEach((d, i) => {
        const cx = getX(i);
        const cy = getY(d.value);
        pts += `${cx},${cy} `;
        circs += `<circle cx="${cx}" cy="${cy}" r="4" fill="${colors[sIdx % colors.length]}" stroke="#ffffff" stroke-width="1.5"><title>${seriesNames[sIdx]} (${d.label}): ${d.value}</title></circle>`;
      });
      pathsSvg += `<polyline fill="none" stroke="${colors[sIdx % colors.length]}" stroke-width="2.5" points="${pts.trim()}" />${circs}`;
    });

    // Legend
    let legend = `<div class="bps-chart-legend" style="display:flex;gap:16px;font-size:12px;margin-bottom:8px;justify-content:center;">`;
    seriesNames.forEach((name, sIdx) => {
      legend += `<span style="display:flex;align-items:center;gap:6px;"><span style="display:inline-block;width:12px;height:12px;background:${colors[sIdx % colors.length]};border-radius:2px;"></span>${name}</span>`;
    });
    legend += `</div>`;

    const svg = `<svg viewBox="0 0 ${width} ${height}" class="bps-svg-chart" width="100%" height="100%">
      ${gridLines}
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#cbd5e1" stroke-width="2" />
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#cbd5e1" stroke-width="2" />
      ${pathsSvg}
      ${xLabels}
    </svg>`;

    return legend + svg;
  },

  bar(dataPoints, options = {}) {
    // dataPoints: array of { label: string, value: number, sublabel?: string }
    const width = options.width || 600;
    const height = options.height || 260;
    const padding = 45;
    const chartW = width - padding * 2;
    const chartH = height - padding * 2;

    if (!dataPoints || dataPoints.length === 0) return '<svg width="100%" height="200"><text x="20" y="50" fill="#666">No data</text></svg>';

    const values = dataPoints.map(d => d.value);
    const minVal = Math.min(0, ...values);
    const maxVal = Math.max(...values, 1) * 1.1;
    const range = maxVal - minVal || 1;

    const getY = (val) => height - padding - ((val - minVal) / range) * chartH;
    const zeroY = getY(0);

    let gridLines = "";
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const val = minVal + (range / steps) * i;
      const y = getY(val);
      gridLines += `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4" />`;
      gridLines += `<text x="${padding - 8}" y="${y + 4}" fill="#64748b" font-size="11" text-anchor="end">${val.toFixed(1)}</text>`;
    }

    const barWidth = Math.max(8, (chartW / dataPoints.length) * 0.65);
    let barsSvg = "";
    let xLabels = "";

    dataPoints.forEach((d, i) => {
      const cx = padding + (i + 0.5) * (chartW / dataPoints.length);
      const x = cx - barWidth / 2;
      const valY = getY(d.value);
      const barH = Math.abs(valY - zeroY);
      const y = d.value >= 0 ? valY : zeroY;
      const fill = d.color || (d.value >= 0 ? "#1b4332" : "#dc2626");

      barsSvg += `<rect x="${x}" y="${y}" width="${barWidth}" height="${Math.max(2, barH)}" rx="3" fill="${fill}"><title>${d.label}: ${d.value}${options.unit || ''}</title></rect>`;
      xLabels += `<text x="${cx}" y="${height - padding + 20}" fill="#64748b" font-size="11" text-anchor="middle" transform="rotate(-15, ${cx}, ${height - padding + 20})">${d.label}</text>`;
    });

    return `<svg viewBox="0 0 ${width} ${height}" class="bps-svg-chart" width="100%" height="100%">
      ${gridLines}
      <line x1="${padding}" y1="${zeroY}" x2="${width - padding}" y2="${zeroY}" stroke="#94a3b8" stroke-width="1.5" />
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="#cbd5e1" stroke-width="2" />
      ${barsSvg}
      ${xLabels}
    </svg>`;
  }
};
