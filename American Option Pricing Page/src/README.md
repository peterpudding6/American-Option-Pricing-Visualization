# American Option Pricing - Binomial Tree Visualization

Interactive web application for pricing American options using the binomial tree method with visual representation of early exercise decisions.

## Features

- **Interactive Parameter Controls**: Adjust strike price, stock price, volatility, risk-free rate, time to expiration, dividend yield, and number of steps
- **Visual Binomial Tree**: See the complete tree with stock prices and option values at each node
- **Early Exercise Identification**: Red nodes indicate optimal early exercise points, grey nodes indicate continuation
- **Detailed Tooltips**: Hover over any node to see stock price, payoff, continuation value, and option value
- **Up/Down Factors**: Visual arrows showing the u and d movement factors

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm installed

### Steps

1. **Extract the downloaded files** to a folder on your computer

2. **Open a terminal** in that folder and install dependencies:
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser** to the URL shown (usually http://localhost:5173)

### Production Build

To create a production build:
```bash
npm run build
```

The built files will be in the `dist` folder. To preview the production build:
```bash
npm run preview
```

## How It Works

### Binomial Tree Model
The stock price moves up by factor `u` or down by factor `d` at each time step. The model works backward from expiration to determine the option value at each node.

### Early Exercise
Red nodes indicate where exercising the option immediately is optimal compared to holding it. Grey nodes indicate it's better to continue holding the option.

### Option Value
At each node, the option value is the maximum of:
- **Immediate payoff** (exercise now)
- **Continuation value** (discounted expected value of holding)

### Parameters

- **S₀**: Initial stock price
- **K**: Strike price
- **T**: Time to expiration (years)
- **r**: Risk-free rate (annual)
- **σ**: Volatility (annual)
- **q**: Dividend yield (annual, continuous)
- **N**: Number of time steps (max 10)

## Algorithm

The pricing follows the Snell envelope approach:
1. Calculate up/down factors: `u = exp(σ√dt)`, `d = 1/u`
2. Calculate risk-neutral probability: `q = (exp((r-q_div)dt) - d) / (u - d)`
3. Build the stock price tree
4. Calculate terminal payoffs at expiration
5. Work backward, at each node choosing: `V = max(payoff, continuation)`
6. Early exercise is optimal when: `payoff > 0` AND `payoff ≥ continuation`

## Technologies

- React + TypeScript
- Tailwind CSS
- SVG for tree visualization
- Vite for build tooling

## License

MIT
