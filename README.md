# 🚗 RideMatch - AI Vehicle Recommender

A multi-language, AI-powered vehicle recommendation website that helps users find their perfect car or bike based on their budget, usage, fuel preference, and priorities. Built as a portfolio project demonstrating AI integration, localization, and multi-step form design.

## 🔗 Live Demo
👉 [Try it here](https://karlin-07.github.io/RideMatch/home.html)

## 📸 What it does
- User signs up and selects their **country and language**
- Website switches language automatically (English / Hindi / Tamil)
- Prices shown in local currency (₹ India / $ USA / £ UK)
- User completes a **4-step quiz** (budget, usage, fuel type, priority)
- AI generates **3 personalized vehicle recommendations** with explanations
- Results show vehicle name, category, description, and price in local currency

## 🛠️ Tech Stack
- HTML, CSS, JavaScript (vanilla)
- Puter.js (free AI text generation — GPT-4o-mini model)
- Custom localization system (i18n) with translations in 3 languages
- Local Storage (for saving user preferences and quiz answers)
- Hosted on GitHub Pages

## ✨ Features
- ✅ AI-powered vehicle recommendations based on user preferences
- ✅ Multi-language support (English, Hindi, Tamil)
- ✅ Multi-currency support (INR ₹, USD $, GBP £)
- ✅ Auto language suggestion based on selected country
- ✅ 4-step quiz with progress bar and back/next navigation
- ✅ Responsive design (works on mobile and desktop)
- ✅ Login/Signup page with country & language selection
- ✅ "Retake Quiz" option to get new recommendations

## 🌍 Supported Languages & Currencies
| Country | Language | Currency |
|---------|----------|----------|
| India | Hindi / Tamil / English | ₹ INR |
| United States | English | $ USD |
| United Kingdom | English | £ GBP |

## 🚀 How to run locally
1. Clone this repository
2. Open the folder in VS Code
3. Right-click `home.html` → "Open with Live Server"
4. Open `http://127.0.0.1:5500/home.html` in Chrome
5. Sign up → complete the quiz → see your matches!

> ⚠️ Must be served via a local server (not opened directly as a file) for AI features to work.

## 📁 Project Structure
```
ridematch/
├── home.html           # Homepage
├── login.html          # Login / Signup page
├── quiz.html           # 4-step vehicle preference quiz
├── results.html        # AI-generated recommendations page
├── style.css           # Global styles (navy + orange theme)
├── login.css           # Login page styles
├── quiz.css            # Quiz page styles
├── results.css         # Results page styles
├── script.js           # Global JS (translations, currency)
├── login.js            # Login/signup logic
├── quiz.js             # Quiz step logic
├── results.js          # AI recommendation logic
├── translations.js     # All text in EN / HI / TA + currency settings
└── logo.svg            # Custom SVG logo
```

## 🎯 Key Learning
This project taught me:
- How to build a multi-step form with progress tracking
- How to implement i18n (internationalization) from scratch
- How to engineer AI prompts to get structured JSON responses
- How to convert and display prices in multiple currencies
- How to connect user input to an AI API for personalized results

---
Built with ❤️ as Portfolio Project #2
