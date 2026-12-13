const validation = {
  default: { cutoff: '0.50', recall: '16.51%', precision: '58.16%', f1: '0.2571' },
  selected: { cutoff: '0.24', recall: '60.76%', precision: '38.64%', f1: '0.4724' },
};

const cutoffButtons = document.querySelectorAll('[data-cutoff]');
const recall = document.querySelector('#validation-recall');
const precision = document.querySelector('#validation-precision');
const f1 = document.querySelector('#validation-f1');
const recallBar = document.querySelector('#recall-fill');
const precisionBar = document.querySelector('#precision-fill');
const status = document.querySelector('#cutoff-status');

for (const button of cutoffButtons) {
  button.addEventListener('click', () => {
    const measure = validation[button.dataset.cutoff];

    for (const option of cutoffButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }

    recall.textContent = measure.recall;
    precision.textContent = measure.precision;
    f1.textContent = measure.f1;
    recallBar.style.setProperty('--fill', measure.recall);
    precisionBar.style.setProperty('--fill', measure.precision);
    status.textContent = `Cutoff ${measure.cutoff}. Recall ${measure.recall}. Precision ${measure.precision}. F1 ${measure.f1}.`;
  });
}
