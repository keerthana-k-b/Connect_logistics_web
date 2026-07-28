/**
 * CONNECT LOGISTICS DUBAI — TRACKING MODULE (tracking.js)
 * Real-time shipment tracking input handler + live hero telemetry preview.
 */

function initTracking() {
  const trackingButton = document.querySelector('.btn-track');
  const trackingInput = document.querySelector('.tracking-input-hero, input[placeholder*="Shipment"], input[placeholder*="tracking"]');

  const handleTrack = () => {
    if (!trackingInput) return;
    const value = trackingInput.value.trim();
    if (!value) {
      alert('Please enter a valid tracking number (e.g. CN-8829-X).');
      return;
    }
    // Redirect to tracking page with query
    window.location.href = `tracking.html?id=${encodeURIComponent(value)}`;
  };

  if (trackingButton) {
    trackingButton.addEventListener('click', (e) => {
      e.preventDefault();
      handleTrack();
    });
  }

  if (trackingInput) {
    trackingInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleTrack();
      }
    });
  }

  // ─── HERO TELEMETRY LIVE TICKER SIMULATION ──────────────────────────
  const telemetryTemp = document.getElementById('telemetry-temp');
  const telemetryEta = document.getElementById('telemetry-eta');
  
  if (telemetryTemp && telemetryEta) {
    let minutes = 252; // 4h 12m
    setInterval(() => {
      minutes = Math.max(1, minutes - 1);
      const h = Math.floor(minutes / 60);
      const m = minutes % 60;
      telemetryEta.textContent = `${h}h ${m}m`;
      
      // Slight temp variation around 4.2°C
      const temp = (4.1 + Math.random() * 0.3).toFixed(1);
      telemetryTemp.textContent = `${temp}°C`;
    }, 4000);
  }
}

