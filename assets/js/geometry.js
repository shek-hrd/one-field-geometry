/**
 * One Field Geometry — Geometry Explorer
 * Interactive two-centre configuration visualisation
 */

(function() {
    'use strict';

    // Canvas setup
    const canvas = document.getElementById('geometry-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let dpr = window.devicePixelRatio || 1;
    let width = 0, height = 0, cx = 0, cy = 0;

    // Parameters (defaults)
    let params = {
        D1: 1e-15,
        D2: 1e-15,
        sep: 0,
        phase: 0,
        polarity: 'aligned',
        omega1: 1e21,
        omega2: 1e21,
        vstar: 299792458,
    };

    // Animation state
    let animTime = 0;
    let animId = null;
    const animSpeed = 0.5; // time scaling factor

    // DOM elements
    const controls = {
        d1: document.getElementById('d1'),
        d2: document.getElementById('d2'),
        sep: document.getElementById('sep'),
        phase: document.getElementById('phase'),
        polarity: document.getElementById('polarity'),
        omega1: document.getElementById('omega1'),
        omega2: document.getElementById('omega2'),
        vstar: document.getElementById('vstar'),
    };

    const outputs = {
        d1: document.getElementById('d1-val'),
        d2: document.getElementById('d2-val'),
        sep: document.getElementById('sep-val'),
        phase: document.getElementById('phase-val'),
        omega1: document.getElementById('omega1-val'),
        omega2: document.getElementById('omega2-val'),
        vstar: document.getElementById('vstar-val'),
        f1: document.getElementById('f1-val'),
        f2: document.getElementById('f2-val'),
        fbeat: document.getElementById('fbeat-val'),
        e1: document.getElementById('e1-val'),
        e2: document.getElementById('e2-val'),
        dfrel: document.getElementById('df-rel-val'),
    };

    // Physical constants
    const h = 6.62607015e-34;
    const c = 299792458;

    function formatScientific(val, precision = 2) {
        if (!isFinite(val) || val === 0) return '—';
        const exp = Math.floor(Math.log10(Math.abs(val)));
        const mantissa = val / Math.pow(10, exp);
        return `${mantissa.toFixed(precision)}×10${superscript(exp)}`;
    }

    function superscript(n) {
        const map = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
        return String(n).split('').map(d => map[d] || d).join('');
    }

    function formatExp(val) {
        if (!isFinite(val)) return '—';
        return formatScientific(val);
    }

    function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.scale(dpr, dpr);
        cx = width / 2;
        cy = height / 2;
    }

    function updateParams() {
        params.D1 = parseFloat(controls.d1.value);
        params.D2 = parseFloat(controls.d2.value);
        params.sep = parseFloat(controls.sep.value);
        params.phase = parseFloat(controls.phase.value);
        params.polarity = controls.polarity.value;
        params.omega1 = parseFloat(controls.omega1.value);
        params.omega2 = parseFloat(controls.omega2.value);
        params.vstar = parseFloat(controls.vstar.value);

        // Update output displays
        outputs.d1.textContent = formatExp(params.D1);
        outputs.d2.textContent = formatExp(params.D2);
        outputs.sep.textContent = formatExp(params.sep);
        outputs.phase.textContent = params.phase.toFixed(2);
        outputs.omega1.textContent = formatExp(params.omega1);
        outputs.omega2.textContent = formatExp(params.omega2);
        outputs.vstar.textContent = formatExp(params.vstar);

        // Calculate derived values
        const f1 = params.omega1 / (2 * Math.PI);
        const f2 = params.omega2 / (2 * Math.PI);
        const fbeat = Math.abs(f1 - f2);
        const E1 = h * f1;
        const E2 = h * f2;
        const dfRel = params.vstar / (Math.PI * params.D1); // reference

        outputs.f1.textContent = formatExp(f1) + ' Hz';
        outputs.f2.textContent = formatExp(f2) + ' Hz';
        outputs.fbeat.textContent = formatExp(fbeat) + ' Hz';
        outputs.e1.textContent = formatExp(E1) + ' J (' + formatExp(E1 / 1.602176634e-19) + ' eV)';
        outputs.e2.textContent = formatExp(E2) + ' J (' + formatExp(E2 / 1.602176634e-19) + ' eV)';
        outputs.dfrel.textContent = formatExp(dfRel) + ' Hz';
    }

    function drawCentre(x, y, radius, color, phase, label, omega) {
        // Main circle
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, 2 * Math.PI);
        ctx.fillStyle = color + '40'; // 25% opacity
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Phase indicator - rotating line
        const indicatorAngle = phase + animTime * omega * 1e-21 * animSpeed;
        const ix = x + radius * Math.cos(indicatorAngle);
        const iy = y + radius * Math.sin(indicatorAngle);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(ix, iy);
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Phase marker dot
        ctx.beginPath();
        ctx.arc(ix, iy, 4, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();

        // Centre dot
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();

        // Label
        ctx.font = '12px IBM Plex Sans, sans-serif';
        ctx.fillStyle = '#e8e8f0';
        ctx.textAlign = 'center';
        ctx.fillText(label, x, y - radius - 10);
    }

    function drawInteraction(x1, y1, r1, x2, y2, r2, polarity, phaseDiff) {
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const dist = Math.hypot(x2 - x1, y2 - y1);

        if (dist < 1) return;

        // Interaction region - lens shape between centres
        const overlap = Math.max(0, (r1 + r2 - dist) / 2);
        if (overlap > 1) {
            const angle = Math.atan2(y2 - y1, x2 - x1);
            const intX = x1 + (r1 - overlap) * Math.cos(angle);
            const intY = y1 + (r1 - overlap) * Math.sin(angle);

            // Pulsing interaction zone
            const pulse = 0.5 + 0.3 * Math.sin(animTime * 2 + phaseDiff * 5);
            const intRadius = overlap * pulse;

            ctx.beginPath();
            ctx.arc(intX, intY, intRadius, 0, 2 * Math.PI);
            const polarityColor = polarity === 'aligned' ? '#00d4aa' :
                                  polarity === 'anti' ? '#ff6b6b' : '#4ecdc4';
            ctx.fillStyle = polarityColor + '30';
            ctx.fill();
            ctx.strokeStyle = polarityColor;
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]);
            ctx.stroke();
            ctx.setLineDash([]);

            // Polarity arrows
            drawPolarityArrows(x1, y1, x2, y2, polarity, angle);
        }
    }

    function drawPolarityArrows(x1, y1, x2, y2, polarity, angle) {
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        const perpAngle = angle + Math.PI / 2;
        const arrowLen = 20;
        const polarityColor = polarity === 'aligned' ? '#00d4aa' :
                              polarity === 'anti' ? '#ff6b6b' : '#4ecdc4';

        ctx.strokeStyle = polarityColor;
        ctx.lineWidth = 2;
        ctx.fillStyle = polarityColor;

        if (polarity === 'aligned') {
            // Arrows pointing toward each other
            drawArrow(midX, midY, angle + Math.PI, arrowLen);
            drawArrow(midX, midY, angle, arrowLen);
        } else if (polarity === 'anti') {
            // Arrows pointing away
            drawArrow(midX, midY, angle, arrowLen);
            drawArrow(midX, midY, angle + Math.PI, arrowLen);
        } else {
            // Orthogonal - circular arrows
            drawCircularArrow(midX, midY, arrowLen, perpAngle);
        }
    }

    function drawArrow(cx, cy, angle, len) {
        const x = cx + len * Math.cos(angle);
        const y = cy + len * Math.sin(angle);
        const headLen = 8;
        const headAngle = Math.PI / 6;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - headLen * Math.cos(angle - headAngle), y - headLen * Math.sin(angle - headAngle));
        ctx.lineTo(x - headLen * Math.cos(angle + headAngle), y - headLen * Math.sin(angle + headAngle));
        ctx.closePath();
        ctx.fill();
    }

    function drawCircularArrow(cx, cy, radius, startAngle) {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startAngle, startAngle + Math.PI * 1.5);
        ctx.stroke();

        const endAngle = startAngle + Math.PI * 1.5;
        const x = cx + radius * Math.cos(endAngle);
        const y = cy + radius * Math.sin(endAngle);
        const headLen = 8;
        const headAngle = Math.PI / 6;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - headLen * Math.cos(endAngle - headAngle), y - headLen * Math.sin(endAngle - headAngle));
        ctx.lineTo(x - headLen * Math.cos(endAngle + headAngle), y - headLen * Math.sin(endAngle + headAngle));
        ctx.closePath();
        ctx.fill();
    }

    function drawSeparationLine(x1, y1, x2, y2, sep) {
        if (sep < 1) return;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = '#ffb80080';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Separation label
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        ctx.font = '11px IBM Plex Mono, monospace';
        ctx.fillStyle = '#ffb800';
        ctx.textAlign = 'center';
        ctx.fillText('s = ' + formatScientific(sep), midX, midY - 10);
    }

    function render() {
        // Clear
        ctx.clearRect(0, 0, width, height);

        // Background grid (subtle)
        ctx.strokeStyle = '#2a2a3a';
        ctx.lineWidth = 0.5;
        const gridSize = 40;
        for (let x = 0; x <= width; x += gridSize) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
        }
        for (let y = 0; y <= height; y += gridSize) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
        }

        // Scale - convert physical to visual
        // Use max diameter + separation to determine scale
        const maxPhys = Math.max(params.D1, params.D2) + params.sep;
        const scale = Math.min(width, height) * 0.35 / (maxPhys || 1);

        // Centre positions
        const sepVisual = params.sep * scale;
        const x1 = cx - sepVisual / 2;
        const x2 = cx + sepVisual / 2;
        const r1 = Math.max(8, params.D1 * scale / 2);
        const r2 = Math.max(8, params.D2 * scale / 2);

        // Draw separation line
        drawSeparationLine(x1, cy, x2, cy, params.sep);

        // Draw interaction region
        drawInteraction(x1, cy, r1, x2, cy, r2, params.polarity, params.phase);

        // Draw centres
        drawCentre(x1, cy, r1, '#00d4aa', 0, 'Centre 1', params.omega1);
        drawCentre(x2, cy, r2, '#ff6b6b', params.phase, 'Centre 2', params.omega2);

        // Info overlay
        ctx.font = '11px IBM Plex Mono, monospace';
        ctx.fillStyle = '#707080';
        ctx.textAlign = 'left';
        ctx.fillText(`D₁: ${formatScientific(params.D1)} m`, 10, height - 50);
        ctx.fillText(`D₂: ${formatScientific(params.D2)} m`, 10, height - 35);
        ctx.fillText(`s: ${formatScientific(params.sep)} m`, 10, height - 20);
        ctx.fillText(`Δφ: ${params.phase.toFixed(2)} rad`, 10, height - 5);
    }

    function animate(timestamp) {
        animTime = timestamp * 0.001; // seconds
        render();
        animId = requestAnimationFrame(animate);
    }

    // Initialize
    function init() {
        resizeCanvas();
        updateParams();

        // Control listeners
        Object.keys(controls).forEach(key => {
            const el = controls[key];
            if (el) {
                el.addEventListener('input', () => {
                    updateParams();
                    render();
                });
                el.addEventListener('change', () => {
                    updateParams();
                    render();
                });
            }
        });

        // Window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                const oldDpr = dpr;
                dpr = window.devicePixelRatio || 1;
                resizeCanvas();
                render();
            }, 100);
        });

        // Start animation
        animId = requestAnimationFrame(animate);
    }

    // Handle visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animId);
            animId = null;
        } else if (!animId) {
            animId = requestAnimationFrame(animate);
        }
    });

    // Start
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();