/**
 * SaaSify ROI Engine - Custom Financial Logic
 * Modified Business Rules: 48 Operational Weeks/Yr (Accounting for leave)
 */

// DOM Interface Selection
const teamSizeInput = document.getElementById('teamSize');
const manualHoursInput = document.getElementById('manualHours');
const hourlyRateInput = document.getElementById('hourlyRate');
const saasCostInput = document.getElementById('saasCost');

const teamSizeVal = document.getElementById('teamSizeVal');
const manualHoursVal = document.getElementById('manualHoursVal');
const hourlyRateVal = document.getElementById('hourlyRateVal');
const saasCostVal = document.getElementById('saasCostVal');

// Result Output Elements
const netSavingsOut = document.getElementById('netSavings');
const yearlyHoursOut = document.getElementById('yearlyHours');
const roiPercentageOut = document.getElementById('roiPercentage');
const annualCostOut = document.getElementById('annualCost');
const paybackTimeOut = document.getElementById('paybackTime');
const businessAdviceOut = document.getElementById('businessAdvice');

// Algorithmic Computation Engine
function processCustomMetrics() {
    const teamSize = parseInt(teamSizeInput.value, 10);
    const manualHoursWeekly = parseInt(manualHoursInput.value, 10);
    const hourlyLaborCost = parseFloat(hourlyRateInput.value);
    const saasCostMonthly = parseFloat(saasCostInput.value);

    // UNIQUE BUSINESS MATRIX: 48 weeks instead of 52 (Corporate standard with holidays)
    const OPERATIONAL_WEEKS = 48;
    const TOTAL_MONTHS = 12;

    // 1. Calculate Programmatic Time Saved
    const annualHoursSaved = manualHoursWeekly * OPERATIONAL_WEEKS * teamSize;

    // 2. Calculate Financial Waste Retained
    const grossAnnualSavings = annualHoursSaved * hourlyLaborCost;

    // 3. Calculate Total Software Investment Scale
    const totalSaasInvestmentAnnually = saasCostMonthly * TOTAL_MONTHS * teamSize;

    // 4. Calculate Net Annual Capital Savings
    const netCapitalSavings = grossAnnualSavings - totalSaasInvestmentAnnually;

    // 5. Calculate ROI Percentage Paradigm
    let dynamicRoi = 0;
    if (totalSaasInvestmentAnnually > 0) {
        dynamicRoi = (netCapitalSavings / totalSaasInvestmentAnnually) * 100;
    }

    // UNIQUE BUSINESS LOGIC: Break-even point calculated in MONTHS instead of days
    let breakevenMonths = 0;
    if (grossAnnualSavings > 0) {
        breakevenMonths = (totalSaasInvestmentAnnually / grossAnnualSavings) * TOTAL_MONTHS;
    }

    // Injection Matrix into DOM
    teamSizeVal.textContent = teamSize;
    manualHoursVal.textContent = manualHoursWeekly;
    hourlyRateVal.textContent = hourlyLaborCost;
    saasCostVal.textContent = saasCostMonthly;

    netSavingsOut.textContent = Math.max(0, Math.round(netCapitalSavings)).toLocaleString();
    yearlyHoursOut.textContent = Math.round(annualHoursSaved).toLocaleString();
    roiPercentageOut.textContent = Math.max(0, Math.round(dynamicRoi)).toLocaleString();
    annualCostOut.textContent = Math.round(totalSaasInvestmentAnnually).toLocaleString();
    
    // Fixed decimal layout for precise month metrics
    paybackTimeOut.textContent = Math.max(0.1, parseFloat(breakevenMonths.toFixed(1)));

    // Trigger Academic Advisory Logic
    evaluateEnterpriseSignals(dynamicRoi, netCapitalSavings);
}

// Custom Advisory Output Strings for Resume Validation
function evaluateEnterpriseSignals(roi, netSavings) {
    if (netSavings <= 0) {
        businessAdviceOut.textContent = "Negative Financial Return. The software price architecture fails to offset operational labor friction at this current team scaling ratio.";
        businessAdviceOut.parentElement.parentElement.className = "bg-rose-950/20 border border-rose-500/20 rounded-xl p-5 flex gap-3";
    } else if (roi > 0 && roi <= 200) {
        businessAdviceOut.textContent = "Viable Operational Integration. Software implementation generates an optimized workflow transition with sustainable software expenditure loops.";
        businessAdviceOut.parentElement.parentElement.className = "bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex gap-3";
    } else {
        businessAdviceOut.textContent = `Exceptional Efficiency Velocity! A compound ROI of ${Math.round(roi)}% indicates that deploying this digital architecture yields optimal corporate leverage.`;
        businessAdviceOut.parentElement.parentElement.className = "bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-5 flex gap-3";
    }
}

// Event Mapping
[teamSizeInput, manualHoursInput, hourlyRateInput, saasCostInput].forEach(slider => {
    slider.addEventListener('input', processCustomMetrics);
});

// Initialization
window.addEventListener('DOMContentLoaded', processCustomMetrics);