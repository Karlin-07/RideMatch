const loadingState = document.getElementById('loadingState');
const resultsGrid = document.getElementById('resultsGrid');
const errorState = document.getElementById('errorState');
const retryBtn = document.getElementById('retryBtn');

// Vehicle type icons (used since we don't have real images)
const categoryIcons = {
  car: '🚗',
  suv: '🚙',
  bike: '🏍️',
  electric: '⚡',
  default: '🚘'
};

function getCategoryIcon(category) {
  const key = (category || '').toLowerCase();
  for (const k of Object.keys(categoryIcons)) {
    if (key.includes(k)) return categoryIcons[k];
  }
  return categoryIcons.default;
}

// Build a description of the user's answers in plain English for the AI prompt
function buildPromptFromAnswers(answers) {
  const budgetText = {
    low: 'a lower budget (entry-level)',
    mid: 'a mid-range budget',
    high: 'a high budget (premium/luxury)'
  };

  const usageText = {
    city: 'mostly city commuting',
    highway: 'mostly highway travel',
    offroad: 'off-road and adventure driving',
    mixed: 'a mix of city, highway, and occasional off-road use'
  };

  const fuelText = {
    petrol: 'petrol',
    electric: 'electric',
    hybrid: 'hybrid'
  };

  const priorityText = {
    mileage: 'mileage and fuel efficiency',
    performance: 'performance and speed',
    comfort: 'comfort',
    family: 'family-friendliness and space'
  };

  return `A customer is looking for a car or bike with the following preferences:
- Budget: ${budgetText[answers.budget] || answers.budget}
- Primary use: ${usageText[answers.usage] || answers.usage}
- Preferred fuel type: ${fuelText[answers.fuel] || answers.fuel}
- Top priority: ${priorityText[answers.priority] || answers.priority}

Suggest exactly 3 real or realistic vehicle models (a mix of cars and/or bikes as appropriate) that fit these needs.

Respond ONLY with valid JSON (no markdown, no extra text), in this exact format:
[
  {
    "name": "Vehicle name",
    "category": "car" or "suv" or "bike" or "electric",
    "price_usd": estimated price in US dollars as a number,
    "description": "A short 1-2 sentence explanation of why this matches the customer's needs"
  }
]`;
}

// Call Puter AI and parse the JSON response
async function getAIRecommendations(answers) {
  const prompt = buildPromptFromAnswers(answers);

  const response = await puter.ai.chat(prompt, {
    model: 'gpt-4o-mini'
  });

  // Extract text from response (handle different possible shapes)
  let text = '';
  if (typeof response === 'string') {
    text = response;
  } else if (response?.message?.content) {
    text = response.message.content;
  } else if (response?.text) {
    text = response.text;
  } else {
    text = JSON.stringify(response);
  }

  // Clean up in case the AI wrapped it in markdown code fences
  text = text.trim().replace(/^```json/i, '').replace(/^```/, '').replace(/```$/, '').trim();

  return JSON.parse(text);
}

// Render the vehicle cards
function renderResults(vehicles) {
  resultsGrid.innerHTML = '';

  vehicles.forEach((vehicle) => {
    const card = document.createElement('div');
    card.className = 'vehicle-card';

    const priceFormatted = formatPrice(vehicle.price_usd || 0);

    card.innerHTML = `
      <div class="vehicle-image">${getCategoryIcon(vehicle.category)}</div>
      <div class="vehicle-body">
        <div class="vehicle-category">${vehicle.category || 'Vehicle'}</div>
        <div class="vehicle-name">${vehicle.name || 'Unknown'}</div>
        <div class="vehicle-desc">${vehicle.description || ''}</div>
        <div class="vehicle-footer">
          <div class="vehicle-price">${priceFormatted}</div>
        </div>
      </div>
    `;

    resultsGrid.appendChild(card);
  });

  loadingState.classList.add('hidden');
  errorState.classList.add('hidden');
  resultsGrid.classList.remove('hidden');
}

// Show error state
function showError() {
  loadingState.classList.add('hidden');
  resultsGrid.classList.add('hidden');
  errorState.classList.remove('hidden');
}

// Main flow
async function loadRecommendations() {
  const savedAnswers = localStorage.getItem('ridematch_answers');

  if (!savedAnswers) {
    // No quiz answers found - send them back to the quiz
    window.location.href = 'quiz.html';
    return;
  }

  const answers = JSON.parse(savedAnswers);

  loadingState.classList.remove('hidden');
  resultsGrid.classList.add('hidden');
  errorState.classList.add('hidden');

  try {
    const vehicles = await getAIRecommendations(answers);
    renderResults(vehicles);
  } catch (err) {
    console.error('Failed to get recommendations:', err);
    showError();
  }
}

retryBtn.addEventListener('click', loadRecommendations);

document.addEventListener('DOMContentLoaded', loadRecommendations);
