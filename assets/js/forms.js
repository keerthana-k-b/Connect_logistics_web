/**
 * CONNECT LOGISTICS DUBAI — QUOTE FORM MODULE (forms.js)
 * Interactive 3-step freight quote generator stepper and live estimator.
 */

function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  let currentStep = 1;

  const progressLine = document.getElementById('progress-line');
  const stepCircle2 = document.getElementById('step-circle-2');
  const stepCircle3 = document.getElementById('step-circle-3');
  const stepLabel2 = document.getElementById('step-label-2');
  const stepLabel3 = document.getElementById('step-label-3');

  const step1 = document.getElementById('form-step-1');
  const step2 = document.getElementById('form-step-2');
  const step3 = document.getElementById('form-step-3');

  const btnNext = document.getElementById('btn-next-step');
  const btnPrev = document.getElementById('btn-prev-step');

  const updateStepperUI = () => {
    if (progressLine) {
      if (currentStep === 1) progressLine.style.width = '33%';
      if (currentStep === 2) progressLine.style.width = '66%';
      if (currentStep === 3) progressLine.style.width = '100%';
    }

    if (stepCircle2 && stepLabel2) {
      if (currentStep >= 2) {
        stepCircle2.classList.replace('bg-surface-container', 'bg-primary');
        stepCircle2.classList.replace('text-on-surface-variant', 'text-on-primary');
        stepLabel2.classList.replace('text-on-surface-variant', 'text-primary');
      } else {
        stepCircle2.classList.replace('bg-primary', 'bg-surface-container');
        stepCircle2.classList.replace('text-on-primary', 'text-on-surface-variant');
        stepLabel2.classList.replace('text-primary', 'text-on-surface-variant');
      }
    }

    if (stepCircle3 && stepLabel3) {
      if (currentStep >= 3) {
        stepCircle3.classList.replace('bg-surface-container', 'bg-primary');
        stepCircle3.classList.replace('text-on-surface-variant', 'text-on-primary');
        stepLabel3.classList.replace('text-on-surface-variant', 'text-primary');
      } else {
        stepCircle3.classList.replace('bg-primary', 'bg-surface-container');
        stepCircle3.classList.replace('text-on-primary', 'text-on-surface-variant');
        stepLabel3.classList.replace('text-primary', 'text-on-surface-variant');
      }
    }

    if (step1) step1.classList.toggle('hidden', currentStep !== 1);
    if (step2) step2.classList.toggle('hidden', currentStep !== 2);
    if (step3) step3.classList.toggle('hidden', currentStep !== 3);

    if (btnPrev) btnPrev.classList.toggle('hidden', currentStep === 1);
    if (btnNext) {
      btnNext.textContent = currentStep === 3 ? 'Submit Request' : 'Next Step';
    }
  };

  if (btnNext) {
    btnNext.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentStep < 3) {
        currentStep++;
        updateStepperUI();
      } else {
        alert('Thank you! Your quote request has been submitted to Connect Logistics Dubai. Our logistics specialist will contact you within 2 hours.');
      }
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentStep > 1) {
        currentStep--;
        updateStepperUI();
      }
    });
  }
}
