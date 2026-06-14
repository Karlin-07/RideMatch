const steps = document.querySelectorAll('.quiz-step');
const backBtn = document.getElementById('backBtn');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');
const stepLabel = document.getElementById('stepLabel');

let currentStep = 1;
const totalSteps = steps.length;

// Stores the user's answers as they go
const answers = {
  budget: null,
  usage: null,
  fuel: null,
  priority: null
};

const answerKeys = ['budget', 'usage', 'fuel', 'priority'];

// Set up budget labels in the user's currency
function setupBudgetLabels() {
  const country = getCurrentCountry();
  const currency = currencySettings[country] || currencySettings.US;

  // Base amounts in USD, converted to local currency
  const lowUSD = 18000;
  const midUSD = 48000;

  const lowConverted = Math.round(lowUSD * currency.rateFromUSD);
  const midConverted = Math.round(midUSD * currency.rateFromUSD);

  document.getElementById('budgetLow').textContent =
    `Under ${currency.symbol}${lowConverted.toLocaleString()}`;
  document.getElementById('budgetMid').textContent =
    `${currency.symbol}${lowConverted.toLocaleString()} - ${currency.symbol}${midConverted.toLocaleString()}`;
  document.getElementById('budgetHigh').textContent =
    `${currency.symbol}${midConverted.toLocaleString()}+`;
}

// Show the given step number, update progress bar and buttons
function showStep(stepNum) {
  steps.forEach((step) => {
    step.classList.toggle('hidden', parseInt(step.dataset.step) !== stepNum);
  });

  progressFill.style.width = `${(stepNum / totalSteps) * 100}%`;
  stepLabel.textContent = `Step ${stepNum} of ${totalSteps}`;

  // Hide back button on first step
  backBtn.classList.toggle('invisible', stepNum === 1);

  // Change "Next" to "See Results" on last step
  if (stepNum === totalSteps) {
    nextBtn.textContent = '✨ See My Matches';
  } else {
    nextBtn.textContent = 'Next Step →';
  }

  // Disable next button until an option is selected for this step
  updateNextButtonState();
}

// Enable/disable Next button based on whether current step has a selection
function updateNextButtonState() {
  const key = answerKeys[currentStep - 1];
  nextBtn.disabled = !answers[key];
  nextBtn.style.opacity = answers[key] ? '1' : '0.5';
}

// Handle clicking an option card
document.querySelectorAll('.option-card').forEach((card) => {
  card.addEventListener('click', () => {
    const step = card.closest('.quiz-step');
    const stepNum = parseInt(step.dataset.step);
    const key = answerKeys[stepNum - 1];

    // Deselect other cards in this step
    step.querySelectorAll('.option-card').forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');

    answers[key] = card.dataset.value;
    updateNextButtonState();
  });
});

// Next button
nextBtn.addEventListener('click', () => {
  const key = answerKeys[currentStep - 1];
  if (!answers[key]) return; // shouldn't happen since button is disabled

  if (currentStep < totalSteps) {
    currentStep++;
    showStep(currentStep);
  } else {
    // Save answers and go to results page
    localStorage.setItem('ridematch_answers', JSON.stringify(answers));
    window.location.href = 'results.html';
  }
});

// Back button
backBtn.addEventListener('click', () => {
  if (currentStep > 1) {
    currentStep--;
    showStep(currentStep);
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  setupBudgetLabels();
  showStep(currentStep);
});
