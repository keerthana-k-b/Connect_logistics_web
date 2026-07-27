/**
 * CONNECT LOGISTICS DUBAI — TRACKING MODULE (tracking.js)
 * Real-time shipment tracking input handler.
 */

function initTracking() {
  const trackingButton = document.querySelector('.btn-track, button[type="button"], button');
  const trackingInput = document.querySelector('input[placeholder*="Shipment"], input[type="text"]');

  const handleTrack = () => {
    if (!trackingInput) return;
    const value = trackingInput.value.trim();
    if (!value) {
      alert('Please enter a valid tracking number (e.g. CN-8829-X).');
      return;
    }
    alert(`Tracking Query Submitted for: ${value}\nStatus: Shipment in Transit (Dubai Logistics Hub)`);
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
}
