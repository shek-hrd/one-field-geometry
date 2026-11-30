/**
 * One Field Geometry — Interactive Calculators
 * Diameter–frequency calculator with unit handling and benchmark comparison
 */

(function() {
    'use strict';

    // Physical constants (exact or CODATA 2018)
    const CONSTANTS = {
        c: 299792458,                    // m/s (exact)
        h: 6.62607015e-34,               // J·s (exact)
        hbar: 1.054571817e-34,           // J·s
        eV: 1.602176634e-19,             // J (exact)
        m_e: 9.1093837015e-31,           // kg
        m_p: 1.67262192369e-27,          // kg
        m_n: 1.67492749804e-27,          // kg
        G: 6.67430e-11,                  // m³/kg·s²
        k_B: 1.380649e-23,               // J/K (exact)
        N_A: 6.02214076e23,              // mol⁻¹ (exact)
        alpha: 7.2973525693e-3,          // fine-structure constant
        R_inf: 10973731.568160,          // m⁻¹ Rydberg constant
    };

    // Benchmarks for comparison
    const BENCHMARKS = [
        { name: 'Photon at 1 fm (v*=c)', freq: 299792458 / (Math.PI * 1e-15), unit: 'Hz' },
        { name: 'Hydrogen 2→1 (10.2 eV)', freq: 10.2 * CONSTANTS.eV / CONSTANTS.h, unit: 'Hz' },
        { name: 'Electron rest energy (0.511 MeV)', freq: 0.511e6 * CONSTANTS.eV / CONSTANTS.h, unit: 'Hz' },
        { name: 'Pair production threshold (1.022 MeV)', freq: 1.022e6 * CONSTANTS.eV / CONSTANTS.h, unit: 'Hz' },
        { name: 'Neutron β-decay available (0.7823 MeV)', freq: 0.7823e6 * CONSTANTS.eV / CONSTANTS.h, unit: 'Hz' },
        { name: 'Neutron-proton mass diff (1.2933 MeV)', freq: 1.2933e6 * CONSTANTS.eV / CONSTANTS.h, unit: 'Hz' },
        { name: 'Proton mass energy (938.272 MeV)', freq: 938.272e6 * CONSTANTS.eV / CONSTANTS.h, unit: 'Hz' },
        { name: 'Planck frequency', freq: 1.85487e43, unit: 'Hz' },
    ];

    // Unit conversion factors to metres
    const LENGTH_UNITS = {
        m: 1,
        fm: 1e-15,
        pm: 1e-12,
        nm: 1e-9,
        um: 1e-6,
        mm: 1e-3,
        km: 1e3,
    };

    // DOM elements
    const calcD = document.getElementById('calc-d');
    const calcDUnit = document.getElementById('calc-d-unit');
    const calcVStar = document.getElementById('calc-vstar');

    const assumeFactor2 = document.getElementById('assume-factor2');
    const assumePi = document.getElementById('assume-pi');
    const assumeVStarC = document.getElementById('assume-vstar-c');
    const assumePlanck = document.getElementById('assume-planck');

    const resOmega = document.getElementById('res-omega');
    const resFreq = document.getElementById('res-freq');
    const resPeriod = document.getElementById('res-period');
    const resWavelength = document.getElementById('res-wavelength');
    const resEnergy = document.getElementById('res-energy');
    const resEnergyEv = document.getElementById('res-energy-ev');
    const benchmarkTableBody = document.querySelector('#benchmark-table tbody');

    function formatScientific(val, precision = 3) {
        if (!isFinite(val) || val === 0) return '—';
        const exp = Math.floor(Math.log10(Math.abs(val)));
        const mantissa = val / Math.pow(10, exp);
        return `${mantissa.toFixed(precision)}×10${superscript(exp)}`;
    }

    function superscript(n) {
        const map = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
        return String(n).split('').map(d => map[d] || d).join('');
    }

    function formatTime(val) {
        if (!isFinite(val) || val <= 0) return '—';
        if (val >= 1) return formatScientific(val) + ' s';
        if (val >= 1e-3) return (val * 1e3).toFixed(3) + ' ms';
        if (val >= 1e-6) return (val * 1e6).toFixed(3) + ' µs';
        if (val >= 1e-9) return (val * 1e9).toFixed(3) + ' ns';
        if (val >= 1e-12) return (val * 1e12).toFixed(3) + ' ps';
        if (val >= 1e-15) return (val * 1e15).toFixed(3) + ' fs';
        return formatScientific(val) + ' s';
    }

    function formatLength(val) {
        if (!isFinite(val) || val <= 0) return '—';
        if (val >= 1e3) return formatScientific(val) + ' m';
        if (val >= 1) return val.toFixed(3) + ' m';
        if (val >= 1e-3) return (val * 1e3).toFixed(3) + ' mm';
        if (val >= 1e-6) return (val * 1e6).toFixed(3) + ' µm';
        if (val >= 1e-9) return (val * 1e9).toFixed(3) + ' nm';
        if (val >= 1e-12) return (val * 1e12).toFixed(3) + ' pm';
        if (val >= 1e-15) return (val * 1e15).toFixed(3) + ' fm';
        return formatScientific(val) + ' m';
    }

    function formatEnergy(val) {
        if (!isFinite(val) || val <= 0) return '—';
        const eV = val / CONSTANTS.eV;
        if (eV >= 1e9) return (eV / 1e9).toFixed(3) + ' GeV';
        if (eV >= 1e6) return (eV / 1e6).toFixed(3) + ' MeV';
        if (eV >= 1e3) return (eV / 1e3).toFixed(3) + ' keV';
        if (eV >= 1) return eV.toFixed(3) + ' eV';
        return formatScientific(val) + ' J';
    }

    function calculate() {
        const D = parseFloat(calcD.value) * LENGTH_UNITS[calcDUnit.value];
        const vStar = parseFloat(calcVStar.value);

        if (!isFinite(D) || D <= 0 || !isFinite(vStar) || vStar <= 0) {
            clearResults();
            return;
        }

        // Angular frequency ω
        let omega = vStar / D;
        if (assumeFactor2.checked) omega *= 2;

        // Frequency f
        let freq = omega / (2 * Math.PI);
        if (assumePi.checked && assumeFactor2.checked) {
            // f = v* / (πD) when both assumptions checked
            freq = vStar / (Math.PI * D);
        } else if (assumePi.checked) {
            // f = ω/π = v*/(πD) when only π assumption
            freq = vStar / (Math.PI * D);
        }

        // Period
        const period = freq > 0 ? 1 / freq : Infinity;

        // Wavelength (using c, not v*)
        const wavelength = freq > 0 ? CONSTANTS.c / freq : Infinity;

        // Energy
        let energy = 0;
        if (assumePlanck.checked) {
            energy = CONSTANTS.h * freq;
        }

        // Update results
        resOmega.textContent = formatScientific(omega) + ' rad/s';
        resFreq.textContent = formatScientific(freq) + ' Hz';
        resPeriod.textContent = formatTime(period);
        resWavelength.textContent = formatLength(wavelength);
        resEnergy.textContent = formatEnergy(energy);
        resEnergyEv.textContent = formatEnergy(energy);

        // Update benchmark table
        updateBenchmarks(freq, energy);
    }

    function updateBenchmarks(freq, energy) {
        if (!benchmarkTableBody) return;

        benchmarkTableBody.innerHTML = '';

        BENCHMARKS.forEach(bm => {
            const bmFreq = bm.freq;
            const ratioFreq = freq > 0 && bmFreq > 0 ? freq / bmFreq : null;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${bm.name}</td>
                <td>${formatScientific(bmFreq)} ${bm.unit}</td>
                <td>${ratioFreq !== null ? ratioFreq.toFixed(3) + '×' : '—'}</td>
            `;
            benchmarkTableBody.appendChild(row);
        });
    }

    function clearResults() {
        [resOmega, resFreq, resPeriod, resWavelength, resEnergy, resEnergyEv].forEach(el => {
            if (el) el.textContent = '—';
        });
        if (benchmarkTableBody) benchmarkTableBody.innerHTML = '';
    }

    // Event listeners
    [calcD, calcDUnit, calcVStar, assumeFactor2, assumePi, assumeVStarC, assumePlanck].forEach(el => {
        if (el) el.addEventListener('input', calculate);
    });

    // Initial calculation
    calculate();

})();