import React from 'react';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Card } from './ui/card';
import type { OptionParams } from '../utils/americanOption';

interface ParameterFormProps {
  onCalculate: (params: OptionParams) => void;
}

export function ParameterForm({ onCalculate }: ParameterFormProps) {
  const [params, setParams] = React.useState<OptionParams>({
    K: 50,
    T: 1.0,
    S0: 50,
    r: 0.05,
    sigma: 0.25,
    N: 4,
    opttype: 'P',
    q_div: 0.0
  });

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onCalculate(params);
  };

  const updateParam = (key: keyof OptionParams, value: string | number) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Card className="p-6">
      <h2 className="mb-6">Option Parameters</h2>
      <div className="space-y-4">
        <div>
          <Label htmlFor="opttype">Option Type</Label>
          <RadioGroup
            value={params.opttype}
            onValueChange={(value) => updateParam('opttype', value as 'P' | 'C')}
            className="flex gap-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="P" id="put" />
              <Label htmlFor="put" className="cursor-pointer">Put</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="C" id="call" />
              <Label htmlFor="call" className="cursor-pointer">Call</Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label htmlFor="S0">Initial Stock Price (S₀)</Label>
          <Input
            id="S0"
            type="number"
            step="0.01"
            value={params.S0}
            onChange={(e) => updateParam('S0', parseFloat(e.target.value))}
            required
          />
        </div>

        <div>
          <Label htmlFor="K">Strike Price (K)</Label>
          <Input
            id="K"
            type="number"
            step="0.01"
            value={params.K}
            onChange={(e) => updateParam('K', parseFloat(e.target.value))}
            required
          />
        </div>

        <div>
          <Label htmlFor="T">Time to Expiration (T) - Years</Label>
          <Input
            id="T"
            type="number"
            step="0.01"
            value={params.T}
            onChange={(e) => updateParam('T', parseFloat(e.target.value))}
            required
          />
        </div>

        <div>
          <Label htmlFor="r">Risk-Free Rate (r)</Label>
          <Input
            id="r"
            type="number"
            step="0.001"
            value={params.r}
            onChange={(e) => updateParam('r', parseFloat(e.target.value))}
            required
          />
        </div>

        <div>
          <Label htmlFor="sigma">Volatility (σ)</Label>
          <Input
            id="sigma"
            type="number"
            step="0.01"
            value={params.sigma}
            onChange={(e) => updateParam('sigma', parseFloat(e.target.value))}
            required
          />
        </div>

        <div>
          <Label htmlFor="q_div">Dividend Yield (q)</Label>
          <Input
            id="q_div"
            type="number"
            step="0.001"
            value={params.q_div}
            onChange={(e) => updateParam('q_div', parseFloat(e.target.value))}
            required
          />
        </div>

        <div>
          <Label htmlFor="N">Number of Steps (N) - Max 10</Label>
          <Input
            id="N"
            type="number"
            min="1"
            max="10"
            value={params.N}
            onChange={(e) => updateParam('N', parseInt(e.target.value))}
            required
          />
        </div>

        <button
          type="button"
          onClick={handleButtonClick}
          onMouseDown={handleButtonClick}
          className="w-full h-9 px-4 py-2 rounded-md transition-colors inline-flex items-center justify-center cursor-pointer"
          style={{ 
            backgroundColor: 'rgb(37, 99, 235)', 
            color: 'white',
            border: 'none'
          }}
        >
          Calculate Option Price
        </button>
      </div>
    </Card>
  );
}
