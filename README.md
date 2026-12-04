# PriceDropper – Smart Discount Calculator

A responsive, browser-based discount calculator built with HTML, CSS, and vanilla JavaScript.

## Features
- Enter an original price and discount percentage.
- Calculates the discount amount and final price.
- Validates numeric values, a price greater than zero, and a discount from 0% to 100%.
- Formats results as Indian Rupees (INR).
- Responsive layout and accessible validation messages.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Enter the price and discount, then select **Calculate my price**.

No build tools or dependencies are required. The Google Fonts import is optional; system fonts will be used if offline.

## Project structure
```text
PriceDropper/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Calculation
- Discount amount = Original price × (Discount percentage ÷ 100)
- Final price = Original price − Discount amount

## Git and GitHub
Run these commands in a terminal from inside the `PriceDropper` folder:

```bash
git init
git add .
git commit -m "Build PriceDropper discount calculator"
git branch -M main
```

Create an empty repository named `PriceDropper` on GitHub, then connect and push it:

```bash
git remote add origin https://github.com/YOUR-USERNAME/PriceDropper.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. GitHub may ask you to authenticate using its browser sign-in flow or a personal access token. Never put passwords or tokens in the project files.
