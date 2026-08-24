/**
 * RANA INTERIOR WORK — Interactive Space & Interior Cost Estimator
 * Realistic indicative estimation calibrated for Ranchi residential & commercial spaces
 */

function initEstimator() {
  const form = document.getElementById('interior-estimator-form');
  if (!form) return;

  const spaceTypeSelect = document.getElementById('est-space-type');
  const scopeSelect = document.getElementById('est-scope');
  const finishSelect = document.getElementById('est-finish');
  const areaInput = document.getElementById('est-area');
  
  const minCostEl = document.getElementById('est-min-cost');
  const maxCostEl = document.getElementById('est-max-cost');
  const estTimelineEl = document.getElementById('est-timeline');
  const estSummaryEl = document.getElementById('est-summary');
  const whatsappEstBtn = document.getElementById('est-whatsapp-btn');

  function calculate() {
    const spaceType = spaceTypeSelect?.value || '3bhk';
    const scope = scopeSelect?.value || 'complete';
    const finish = finishSelect?.value || 'bespoke';
    let area = parseInt(areaInput?.value || 1450, 10);

    if (isNaN(area) || area < 200) area = 1200;

    // Base cost per sq.ft in Ranchi market
    let baseRateMin = 1100;
    let baseRateMax = 1500;
    let timelineWeeks = "6 – 8 Weeks";

    // Adjust by scope
    if (scope === 'kitchen') {
      baseRateMin = 800;
      baseRateMax = 1200;
      timelineWeeks = "3 – 4 Weeks";
    } else if (scope === 'living') {
      baseRateMin = 750;
      baseRateMax = 1100;
      timelineWeeks = "4 – 5 Weeks";
    } else if (scope === 'wardrobe') {
      baseRateMin = 650;
      baseRateMax = 950;
      timelineWeeks = "3 – 4 Weeks";
    } else if (scope === 'commercial') {
      baseRateMin = 1200;
      baseRateMax = 1800;
      timelineWeeks = "5 – 7 Weeks";
    }

    // Finish multiplier
    let finishMultiplier = 1.0;
    let finishName = "Bespoke Architectural";
    if (finish === 'essential') {
      finishMultiplier = 0.85;
      finishName = "Essential Premium (Century Ply + Merino Laminates)";
    } else if (finish === 'bespoke') {
      finishMultiplier = 1.25;
      finishName = "Bespoke Architectural (PU Matte, Acrylic, Fluted Elements, Hettich/BLUM)";
    } else if (finish === 'luxury') {
      finishMultiplier = 1.75;
      finishName = "Ultra-Luxury Studio (Italian Veneers, Tinted Glass, Quartz, PVD)";
    }

    const calculatedMin = Math.round((area * baseRateMin * finishMultiplier) / 10000) * 10000;
    const calculatedMax = Math.round((area * baseRateMax * finishMultiplier) / 10000) * 10000;

    const formatINR = (val) => {
      if (val >= 100000) {
        return "₹" + (val / 100000).toFixed(2) + " Lakhs";
      }
      return "₹" + val.toLocaleString('en-IN');
    };

    if (minCostEl) minCostEl.textContent = formatINR(calculatedMin);
    if (maxCostEl) maxCostEl.textContent = formatINR(calculatedMax);
    if (estTimelineEl) estTimelineEl.textContent = timelineWeeks;
    if (estSummaryEl) {
      estSummaryEl.textContent = `Estimated for approx. ${area} sq.ft (${spaceType.toUpperCase()}) with ${finishName} specifications in Ranchi.`;
    }

    // Update WhatsApp link
    if (whatsappEstBtn) {
      const waText = `Hi Rana Interior Work, I calculated an interior estimate for my ${spaceType.toUpperCase()} (${area} sq.ft) with ${finishName}. Estimated budget range: ${formatINR(calculatedMin)} – ${formatINR(calculatedMax)}. I would like to book a site consultation.`;
      whatsappEstBtn.href = `https://wa.me/919835354485?text=${encodeURIComponent(waText)}`;
    }
  }

  [spaceTypeSelect, scopeSelect, finishSelect, areaInput].forEach(el => {
    if (el) {
      el.addEventListener('change', calculate);
      el.addEventListener('input', calculate);
    }
  });

  calculate();
}

document.addEventListener('DOMContentLoaded', initEstimator);
