import React from 'react';
import type { TreeResult } from '../utils/americanOption';
import { Card } from './ui/card';

interface BinomialTreeProps {
  result: TreeResult;
  N: number;
}

export function BinomialTree({ result, N }: BinomialTreeProps) {
  const { nodes, price, u, d } = result;
  
  // Layout constants
  const nodeRadius = 25;
  const horizontalSpacing = 120;
  const verticalSpacing = 80;
  const marginX = 100;
  const marginY = 200; // Further increased for better spacing
  
  // Calculate SVG dimensions with extra space for top and bottom nodes
  const width = N * horizontalSpacing + 2 * marginX;
  // Height needs to accommodate the full vertical range of nodes
  const maxVerticalNodes = N + 1; // Maximum nodes vertically
  const height = maxVerticalNodes * verticalSpacing + 2 * marginY + 100; // Extra padding

  // Get node position - adjusted to center better
  const getNodePosition = (i: number, j: number) => {
    const x = marginX + i * horizontalSpacing;
    // Center the tree vertically in the available space
    const centerY = height / 2;
    const y = centerY + (j - i / 2) * verticalSpacing;
    return { x, y };
  };

  // Get node by coordinates
  const getNode = (i: number, j: number) => {
    return nodes.find(n => n.i === i && n.j === j);
  };

  // Render edges
  const renderEdges = () => {
    const edges = [];
    for (let i = 0; i < N; i++) {
      for (let j = 0; j <= i; j++) {
        const from = getNodePosition(i, j);
        
        // Up edge
        const toUp = getNodePosition(i + 1, j);
        edges.push(
          <g key={`edge-up-${i}-${j}`}>
            <line
              x1={from.x}
              y1={from.y}
              x2={toUp.x}
              y2={toUp.y}
              stroke="#888"
              strokeWidth="2"
            />
            {/* Arrow marker for up move */}
            {i === 0 && (
              <g>
                <text
                  x={(from.x + toUp.x) / 2 - 10}
                  y={(from.y + toUp.y) / 2 - 5}
                  fill="#2563eb"
                  fontSize="12"
                >
                  u={u.toFixed(3)}
                </text>
                <polygon
                  points={`${toUp.x - 5},${toUp.y + 5} ${toUp.x + 5},${toUp.y + 5} ${toUp.x},${toUp.y - 5}`}
                  fill="#2563eb"
                  opacity="0.6"
                />
              </g>
            )}
          </g>
        );
        
        // Down edge
        const toDown = getNodePosition(i + 1, j + 1);
        edges.push(
          <g key={`edge-down-${i}-${j}`}>
            <line
              x1={from.x}
              y1={from.y}
              x2={toDown.x}
              y2={toDown.y}
              stroke="#888"
              strokeWidth="2"
            />
            {/* Arrow marker for down move */}
            {i === 0 && (
              <g>
                <text
                  x={(from.x + toDown.x) / 2 - 10}
                  y={(from.y + toDown.y) / 2 + 15}
                  fill="#dc2626"
                  fontSize="12"
                >
                  d={d.toFixed(3)}
                </text>
                <polygon
                  points={`${toDown.x - 5},${toDown.y - 5} ${toDown.x + 5},${toDown.y - 5} ${toDown.x},${toDown.y + 5}`}
                  fill="#dc2626"
                  opacity="0.6"
                />
              </g>
            )}
          </g>
        );
      }
    }
    return edges;
  };

  // Render nodes
  const renderNodes = () => {
    return nodes.map(node => {
      const pos = getNodePosition(node.i, node.j);
      const isExercise = node.exercise && node.i < N; // Only mark early exercise (not terminal nodes)
      const color = isExercise ? '#ef4444' : '#9ca3af';
      
      return (
        <g key={`node-${node.i}-${node.j}`}>
          {/* Node circle */}
          <circle
            cx={pos.x}
            cy={pos.y}
            r={nodeRadius}
            fill={color}
            stroke="#000"
            strokeWidth="2"
          />
          
          {/* Option value */}
          <text
            x={pos.x}
            y={pos.y + 5}
            textAnchor="middle"
            fill="white"
            fontSize="12"
          >
            ${node.V.toFixed(2)}
          </text>
          
          {/* Hover tooltip */}
          <title>
            {`Time Step: ${node.i}\n` +
             `Stock Price: $${node.S.toFixed(2)}\n` +
             `Payoff: $${node.payoff.toFixed(2)}\n` +
             (node.i < N ? `Continuation: $${node.cont.toFixed(2)}\n` : '') +
             `Option Value: $${node.V.toFixed(2)}\n` +
             (isExercise ? 'EXERCISE EARLY' : '')}
          </title>
          
          {/* Stock price label below */}
          <text
            x={pos.x}
            y={pos.y + nodeRadius + 15}
            textAnchor="middle"
            fill="#374151"
            fontSize="10"
          >
            S=${node.S.toFixed(1)}
          </text>
        </g>
      );
    });
  };

  return (
    <Card className="p-6">
      <div className="mb-4">
        <h2 className="mb-2">Binomial Tree Visualization</h2>
        <div className="flex gap-4 items-center text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-400 rounded-full border border-black"></div>
            <span>Hold (Continue)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full border border-black"></div>
            <span>Early Exercise</span>
          </div>
          <div className="ml-auto">
            <strong>Option Price: ${price.toFixed(4)}</strong>
          </div>
        </div>
      </div>
      
      <div className="overflow-y-auto overflow-x-hidden max-h-[700px] border border-gray-200 rounded-lg bg-white p-4">
        <div className="flex justify-center">
          <svg
            width={width}
            height={height}
            style={{ minHeight: '400px', display: 'block' }}
          >
            {/* Render edges first (behind nodes) */}
            {renderEdges()}
            
            {/* Render nodes on top */}
            {renderNodes()}
          </svg>
        </div>
      </div>
    </Card>
  );
}
