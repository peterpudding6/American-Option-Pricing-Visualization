import React from 'react';
import { ParameterForm } from './components/ParameterForm';
import { BinomialTree } from './components/BinomialTree';
import { calculateAmericanOption } from './utils/americanOption';
import type { OptionParams, TreeResult } from './utils/americanOption';

export default function App() {
  const [result, setResult] = React.useState<TreeResult | null>(null);
  const [currentN, setCurrentN] = React.useState<number>(4);

  const handleCalculate = (params: OptionParams) => {
    const calculatedResult = calculateAmericanOption(params);
    setResult(calculatedResult);
    setCurrentN(params.N);
  };

  // Calculate initial result on mount
  React.useEffect(() => {
    handleCalculate({
      K: 50,
      T: 1.0,
      S0: 50,
      r: 0.05,
      sigma: 0.25,
      N: 4,
      opttype: 'P',
      q_div: 0.0
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-gray-900 mb-2">American Option Pricing</h1>
          <p className="text-gray-600">
            Interactive binomial tree visualization for American option pricing. Adjust the parameters and see how the option value changes.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-6">
          {/* Left Panel - Parameter Form */}
          <div>
            <ParameterForm onCalculate={handleCalculate} />
          </div>

          {/* Right Panel - Tree Visualization */}
          <div>
            {result && <BinomialTree result={result} N={currentN} />}
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="mb-4">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <strong>Binomial Tree Model:</strong>
              <p className="mt-1">
                The stock price moves up by factor u or down by factor d at each time step. 
                The model works backward from expiration to determine the option value at each node.
              </p>
            </div>
            <div>
              <strong>Early Exercise:</strong>
              <p className="mt-1">
                Red nodes indicate where exercising the option immediately is optimal compared to holding it. 
                Grey nodes indicate it's better to continue holding the option.
              </p>
            </div>
            <div>
              <strong>Option Value:</strong>
              <p className="mt-1">
                At each node, the option value is the maximum of the immediate payoff (exercise) 
                and the discounted expected continuation value (hold).
              </p>
            </div>
            <div>
              <strong>Parameters:</strong>
              <p className="mt-1">
                S₀ = Initial stock price, K = Strike price, T = Time to expiration, 
                r = Risk-free rate, σ = Volatility, N = Number of time steps, q = Dividend yield
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
