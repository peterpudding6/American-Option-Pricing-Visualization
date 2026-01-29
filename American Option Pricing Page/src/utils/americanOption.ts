export interface OptionParams {
  K: number;      // Strike Price
  T: number;      // Time to Expiration (Years)
  S0: number;     // Initial Stock Price
  r: number;      // Risk-Free Rate
  sigma: number;  // Volatility
  N: number;      // Number of steps
  opttype: 'P' | 'C'; // Put or Call
  q_div?: number; // Dividend yield
}

export interface TreeNode {
  i: number;      // Time step
  j: number;      // Position in tree
  S: number;      // Stock price
  V: number;      // Option value
  payoff: number; // Immediate payoff
  cont: number;   // Continuation value
  exercise: boolean; // Early exercise optimal?
}

export interface TreeResult {
  nodes: TreeNode[];
  price: number;
  u: number;
  d: number;
  q: number;
}

export function calculateAmericanOption(params: OptionParams): TreeResult {
  const { K, T, S0, r, sigma, N, opttype, q_div = 0.0 } = params;
  
  const dt = T / N;
  const disc = Math.exp(-r * dt);
  const u = Math.exp(sigma * Math.sqrt(dt));
  const d = 1.0 / u;
  const q = (Math.exp((r - q_div) * dt) - d) / (u - d);

  // Build stock price tree
  const S: number[][] = [];
  const down = d / u;
  
  for (let i = 0; i <= N; i++) {
    S[i] = [];
    for (let j = 0; j <= i; j++) {
      S[i][j] = S0 * Math.pow(u, i) * Math.pow(down, j);
    }
  }

  // Calculate payoffs
  const payoff: number[][] = [];
  for (let i = 0; i <= N; i++) {
    payoff[i] = [];
    for (let j = 0; j <= i; j++) {
      if (opttype === 'P') {
        payoff[i][j] = Math.max(K - S[i][j], 0.0);
      } else {
        payoff[i][j] = Math.max(S[i][j] - K, 0.0);
      }
    }
  }

  // Backward induction
  const V: number[][] = [];
  const cont: number[][] = [];
  const exercise: boolean[][] = [];
  
  for (let i = 0; i <= N; i++) {
    V[i] = [];
    cont[i] = [];
    exercise[i] = [];
  }

  // Terminal nodes
  for (let j = 0; j <= N; j++) {
    V[N][j] = payoff[N][j];
    cont[N][j] = 0;
    exercise[N][j] = payoff[N][j] > 0;
  }

  // Backward through the tree
  for (let i = N - 1; i >= 0; i--) {
    for (let j = 0; j <= i; j++) {
      const up = V[i + 1][j];
      const downVal = V[i + 1][j + 1];
      const contVal = disc * (q * up + (1 - q) * downVal);
      cont[i][j] = contVal;
      
      const take = payoff[i][j] >= contVal && payoff[i][j] > 1e-12;
      V[i][j] = take ? payoff[i][j] : contVal;
      exercise[i][j] = take;
    }
  }

  // Convert to node list
  const nodes: TreeNode[] = [];
  for (let i = 0; i <= N; i++) {
    for (let j = 0; j <= i; j++) {
      nodes.push({
        i,
        j,
        S: S[i][j],
        V: V[i][j],
        payoff: payoff[i][j],
        cont: cont[i][j],
        exercise: exercise[i][j]
      });
    }
  }

  return {
    nodes,
    price: V[0][0],
    u,
    d,
    q
  };
}
