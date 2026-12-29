// 3 Mô phỏng tương tác bằng SVG: Khúc xạ & Phản xạ toàn phần, Bảo toàn cơ năng, Phiên mã & Dịch mã

const CODON_TABLE = {
  AUG: 'Met', UUU: 'Phe', UUC: 'Phe', UUA: 'Leu', UUG: 'Leu',
  CUU: 'Leu', CUC: 'Leu', CUA: 'Leu', CUG: 'Leu',
  AUU: 'Ile', AUC: 'Ile', AUA: 'Ile',
  GUU: 'Val', GUC: 'Val', GUA: 'Val', GUG: 'Val',
  UCU: 'Ser', UCC: 'Ser', UCA: 'Ser', UCG: 'Ser', AGU: 'Ser', AGC: 'Ser',
  CCU: 'Pro', CCC: 'Pro', CCA: 'Pro', CCG: 'Pro',
  ACU: 'Thr', ACC: 'Thr', ACA: 'Thr', ACG: 'Thr',
  GCU: 'Ala', GCC: 'Ala', GCA: 'Ala', GCG: 'Ala',
  UAU: 'Tyr', UAC: 'Tyr', CAU: 'His', CAC: 'His',
  CAA: 'Gln', CAG: 'Gln', AAU: 'Asn', AAC: 'Asn',
  AAA: 'Lys', AAG: 'Lys', GAU: 'Asp', GAC: 'Asp',
  GAA: 'Glu', GAG: 'Glu', UGU: 'Cys', UGC: 'Cys',
  UGG: 'Trp', CGU: 'Arg', CGC: 'Arg', CGA: 'Arg', CGG: 'Arg', AGA: 'Arg', AGG: 'Arg',
  GGU: 'Gly', GGC: 'Gly', GGA: 'Gly', GGG: 'Gly',
  UAA: 'STOP', UAG: 'STOP', UGA: 'STOP'
};

function initSimulations() {
  // Chuyển tab mô phỏng
  document.querySelectorAll('.sim-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.sim-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.sim-box').forEach(box => box.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(`sim-${btn.dataset.sim}`);
      if (target) target.classList.add('active');
    });
  });

  initRefractionSim();
  initEnergySim();
  initGeneticsSim();
}

// ==================== 1. KHÚC XẠ & PHẢN XẠ TOÀN PHẦN ====================
function initRefractionSim() {
  const dirEl = document.getElementById('sim-media-dir');
  const angleEl = document.getElementById('sim-angle-i');
  const valEl = document.getElementById('sim-i-val');
  const svg = document.getElementById('refraction-svg');
  const readout = document.getElementById('sim-refraction-readout');

  const mediaMap = {
    'air-to-glass': { n1: 1.0, n2: 1.5, name1: 'Không khí (n₁ = 1,00)', name2: 'Thủy tinh (n₂ = 1,50)', bg1: '#f8fafc', bg2: '#bae6fd' },
    'glass-to-air': { n1: 1.5, n2: 1.0, name1: 'Thủy tinh (n₁ = 1,50)', name2: 'Không khí (n₂ = 1,00)', bg1: '#bae6fd', bg2: '#f8fafc' },
    'water-to-air': { n1: 1.33, n2: 1.0, name1: 'Nước (n₁ = 1,33)', name2: 'Không khí (n₂ = 1,00)', bg1: '#e0f2fe', bg2: '#f8fafc' }
  };

  function render() {
    const m = mediaMap[dirEl.value];
    const iDeg = Number(angleEl.value);
    valEl.textContent = `${iDeg}°`;

    const iRad = (iDeg * Math.PI) / 180;
    const sinR = (m.n1 / m.n2) * Math.sin(iRad);
    const hasCrit = m.n1 > m.n2;
    const critDeg = hasCrit ? (Math.asin(m.n2 / m.n1) * 180) / Math.PI : null;
    const isTIR = hasCrit && sinR >= 1;

    const cx = 230, cy = 150, len = 125;
    const x1 = cx - len * Math.sin(iRad);
    const y1 = cy - len * Math.cos(iRad);
    const xRefl = cx + len * Math.sin(iRad);
    const yRefl = cy - len * Math.cos(iRad);

    let rDeg = null;
    let refractedLine = '';
    if (!isTIR) {
      const rRad = Math.asin(Math.min(1, sinR));
      rDeg = (rRad * 180) / Math.PI;
      const x2 = cx + len * Math.sin(rRad);
      const y2 = cy + len * Math.cos(rRad);
      refractedLine = `
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0f766e" stroke-width="3.2" marker-end="url(#arrow-teal)" />
        <text x="${(cx + x2) / 2 + 10}" y="${(cy + y2) / 2}" fill="#0f766e" font-size="12" font-weight="700">r = ${rDeg.toFixed(1)}°</text>
      `;
    }

    svg.innerHTML = `
      <defs>
        <marker id="arrow-red" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#dc2626"/></marker>
        <marker id="arrow-teal" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#0f766e"/></marker>
        <marker id="arrow-amber" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#d97706"/></marker>
      </defs>
      <rect x="0" y="0" width="460" height="150" fill="${m.bg1}" />
      <rect x="0" y="150" width="460" height="150" fill="${m.bg2}" />
      <line x1="0" y1="150" x2="460" y2="150" stroke="#334155" stroke-width="2" />
      <line x1="${cx}" y1="15" x2="${cx}" y2="285" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,5" />
      <text x="12" y="24" fill="#334155" font-size="12" font-weight="700">${m.name1}</text>
      <text x="12" y="284" fill="#334155" font-size="12" font-weight="700">${m.name2}</text>
      <text x="${cx + 6}" y="28" fill="#64748b" font-size="11">Pháp tuyến N</text>

      <!-- Tia tới -->
      <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${cx}" y2="${cy}" stroke="#dc2626" stroke-width="3.2" marker-end="url(#arrow-red)" />
      <text x="${(x1 + cx) / 2 - 48}" y="${(y1 + cy) / 2}" fill="#dc2626" font-size="12" font-weight="700">i = ${iDeg}°</text>

      <!-- Tia phản xạ -->
      <line x1="${cx}" y1="${cy}" x2="${xRefl.toFixed(1)}" y2="${yRefl.toFixed(1)}" stroke="#d97706" stroke-width="${isTIR ? 3.5 : 1.6}" stroke-dasharray="${isTIR ? 'none' : '4,4'}" marker-end="url(#arrow-amber)" />
      ${isTIR ? `<text x="${xRefl - 70}" y="${yRefl + 18}" fill="#b45309" font-size="12" font-weight="800">PHẢN XẠ TOÀN PHẦN!</text>` : ''}

      ${refractedLine}
      <circle cx="${cx}" cy="${cy}" r="4" fill="#0f172a" />
    `;

    readout.innerHTML = isTIR
      ? `<strong>Trạng thái:</strong> <span style="color:#dc2626;font-weight:700">XẢY RA PHẢN XẠ TOÀN PHẦN</span> (i = ${iDeg}° ≥ i<sub>gh</sub> = ${critDeg.toFixed(1)}°). Không có tia khúc xạ sang môi trường 2.`
      : `<strong>Góc khúc xạ r:</strong> <span class="mono">${rDeg.toFixed(2)}°</span>` +
        (hasCrit ? ` • <strong>Góc giới hạn i<sub>gh</sub>:</strong> <span class="mono">${critDeg.toFixed(1)}°</span>` : ' • Truyền từ chiết suất nhỏ sang lớn nên luôn có khúc xạ.');
  }

  dirEl.addEventListener('change', render);
  angleEl.addEventListener('input', render);
  render();
}

// ==================== 2. BẢO TOÀN CƠ NĂNG ====================
function initEnergySim() {
  const mEl = document.getElementById('sim-mass');
  const hMaxEl = document.getElementById('sim-height-max');
  const progEl = document.getElementById('sim-fall-progress');
  const mVal = document.getElementById('sim-m-val');
  const hMaxVal = document.getElementById('sim-hmax-val');
  const progVal = document.getElementById('sim-prog-val');
  const svg = document.getElementById('energy-svg');
  const readout = document.getElementById('sim-energy-readout');

  function render() {
    const m = Number(mEl.value);
    const hMax = Number(hMaxEl.value);
    const prog = Number(progEl.value) / 100;
    const g = 10;

    mVal.textContent = `${m} kg`;
    hMaxVal.textContent = `${hMax} m`;
    progVal.textContent = `${Math.round(prog * 100)}%`;

    const h = hMax * (1 - prog);
    const W = m * g * hMax;
    const Wt = m * g * h;
    const Wd = W - Wt;
    const v = Math.sqrt(2 * g * (hMax - h));
    const vTouch = Math.sqrt(2 * g * hMax);

    const topY = 36, botY = 258;
    const ballY = topY + prog * (botY - topY);

    const barMaxW = 180;
    const wtW = W > 0 ? (Wt / W) * barMaxW : 0;
    const wdW = W > 0 ? (Wd / W) * barMaxW : 0;

    svg.innerHTML = `
      <rect x="0" y="0" width="460" height="300" fill="#f8fafc" />
      <!-- Mặt đất -->
      <rect x="0" y="268" width="460" height="32" fill="#cbd5e1" />
      <line x1="0" y1="268" x2="460" y2="268" stroke="#475569" stroke-width="2" />
      <text x="16" y="288" fill="#334155" font-size="12" font-weight="700">Mốc thế năng (h = 0 m)</text>

      <!-- Trục độ cao -->
      <line x1="60" y1="${topY}" x2="60" y2="268" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4" />
      <text x="14" y="${topY + 4}" fill="#475569" font-size="11" font-weight="700">${hMax} m</text>
      <circle cx="110" cy="${ballY.toFixed(1)}" r="14" fill="#0284c7" stroke="#0f172a" stroke-width="2" />
      <text x="132" y="${(ballY + 4).toFixed(1)}" fill="#0f172a" font-size="12" font-weight="700">h = ${h.toFixed(1)} m | v = ${v.toFixed(1)} m/s</text>

      <!-- Biểu đồ cột năng lượng -->
      <rect x="240" y="34" width="204" height="196" rx="10" fill="#ffffff" stroke="#e2e8f0" />
      <text x="254" y="58" fill="#0f172a" font-size="13" font-weight="700">Chuyển hóa năng lượng (J)</text>

      <text x="254" y="88" fill="#0284c7" font-size="12" font-weight="700">Thế năng Wₜ: ${Wt.toFixed(0)} J</text>
      <rect x="254" y="96" width="${barMaxW}" height="14" rx="7" fill="#e2e8f0" />
      <rect x="254" y="96" width="${wtW.toFixed(1)}" height="14" rx="7" fill="#0284c7" />

      <text x="254" y="138" fill="#d97706" font-size="12" font-weight="700">Động năng Wđ: ${Wd.toFixed(0)} J</text>
      <rect x="254" y="146" width="${barMaxW}" height="14" rx="7" fill="#e2e8f0" />
      <rect x="254" y="146" width="${wdW.toFixed(1)}" height="14" rx="7" fill="#d97706" />

      <text x="254" y="188" fill="#0f766e" font-size="12" font-weight="700">Cơ năng W: ${W.toFixed(0)} J (Không đổi)</text>
      <rect x="254" y="196" width="${barMaxW}" height="14" rx="7" fill="#0f766e" />
    `;

    readout.innerHTML = `Cơ năng toàn phần <strong>W = ${W.toLocaleString('vi-VN')} J</strong> • Tốc độ tại vị trí đang xét: <strong>v = ${v.toFixed(2)} m/s</strong> • Tốc độ chạm đất: <strong>v<sub>max</sub> = √(2gh) = ${vTouch.toFixed(2)} m/s</strong>.`;
  }

  [mEl, hMaxEl, progEl].forEach(el => el.addEventListener('input', render));
  render();
}

// ==================== 3. PHIÊN MÃ & DỊCH MÃ ====================
function initGeneticsSim() {
  const presetEl = document.getElementById('sim-dna-preset');
  const inputEl = document.getElementById('sim-dna-input');
  const mutateBtn = document.getElementById('sim-mutate-btn');
  const resetBtn = document.getElementById('sim-reset-dna-btn');
  const outEl = document.getElementById('sim-genetics-output');

  let mutatedIndex = -1;

  function transcribeChar(ch) {
    const map = { A: 'U', T: 'A', G: 'C', C: 'G' };
    return map[ch] || '?';
  }

  function render() {
    const raw = inputEl.value.toUpperCase().replace(/[^ATGC]/g, '');
    if (raw.length < 3) {
      outEl.innerHTML = '<p style="color:#dc2626">Vui lòng nhập ít nhất 3 nucleotide hợp lệ (A, T, G, C).</p>';
      return;
    }

    const codons = [];
    for (let i = 0; i + 2 < raw.length; i += 3) {
      const dna = raw.slice(i, i + 3);
      const mrna = dna.split('').map(transcribeChar).join('');
      const aa = CODON_TABLE[mrna] || '?';
      codons.push({ dna, mrna, aa });
    }

    let stopped = false;
    const proteinChain = [];
    codons.forEach((c, idx) => {
      if (stopped) {
        c.aaDisplay = '— (dừng)';
      } else if (c.aa === 'STOP') {
        c.aaDisplay = 'KẾT THÚC';
        c.isStop = true;
        stopped = true;
      } else {
        c.aaDisplay = c.aa;
        proteinChain.push(c.aa);
      }
      c.isMutated = idx === mutatedIndex;
    });

    outEl.innerHTML = `
      <div style="margin-bottom:8px;font-size:0.86rem;">
        <strong>1. Mạch khuôn DNA (3'→5'):</strong>
        <div class="codon-strip">
          ${codons.map(c => `<div class="codon-cell ${c.isMutated ? 'mutated' : ''}">3'-${c.dna}-5'</div>`).join('')}
        </div>
        <strong>2. Phiên mã mRNA (5'→3', U thay T):</strong>
        <div class="codon-strip">
          ${codons.map(c => `<div class="codon-cell ${c.isMutated ? 'mutated' : ''} ${c.isStop ? 'stop-codon' : ''}">5'-${c.mrna}-3'</div>`).join('')}
        </div>
        <strong>3. Dịch mã chuỗi Polypeptide:</strong>
        <div class="codon-strip">
          ${codons.map(c => `<div class="codon-cell ${c.isMutated ? 'mutated' : ''} ${c.isStop ? 'stop-codon' : ''}">${c.aaDisplay}</div>`).join('')}
        </div>
      </div>
      <div class="sim-readout">
        <strong>Chuỗi amino acid thu được:</strong> ${proteinChain.length ? proteinChain.join(' – ') : 'Không tạo được chuỗi'} (${proteinChain.length} amino acid).
        ${mutatedIndex >= 0 ? '<br><span style="color:#dc2626">⚡ Đã mô phỏng đột biến thay thế 1 cặp nucleotide ở bộ ba số 3! Quan sát codon mới và độ dài chuỗi polypeptide.</span>' : ''}
      </div>
    `;
  }

  presetEl.addEventListener('change', () => {
    inputEl.value = presetEl.value;
    mutatedIndex = -1;
    render();
  });

  inputEl.addEventListener('input', () => {
    mutatedIndex = -1;
    render();
  });

  mutateBtn.addEventListener('click', () => {
    const raw = inputEl.value.toUpperCase().replace(/[^ATGC]/g, '');
    if (raw.length < 9) return;
    // Thay thế bộ ba số 3 thành ATT (phiên mã ra UAA - codon kết thúc sớm)
    const arr = raw.split('');
    arr[6] = 'A';
    arr[7] = 'T';
    arr[8] = 'T';
    const formatted = arr.join('').match(/.{1,3}/g).join(' ');
    inputEl.value = formatted;
    mutatedIndex = 2;
    render();
  });

  resetBtn.addEventListener('click', () => {
    inputEl.value = presetEl.value;
    mutatedIndex = -1;
    render();
  });

  render();
}
