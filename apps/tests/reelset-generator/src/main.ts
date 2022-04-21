import { evalRule, IRule } from './app/rules';
// console.clear();

// 1. Initially generate reel strips that exist in a global dump
// 2. Reel sets can slowly be marked for deletion
// 3. New traits over time are scanned across existing reel
//    strips, adding new tags/traits in the process

const findReelStrip = (symbols: string[], rules: IRule[]) => {
  const startTime = performance.now();
  const tries = 100_000_000;
  const progressIncrement = tries / 100;
  let currentProgressIncrement = 0;

  for (let i = 1; i < tries; i++) {
    const reelStrip = generateReelStrip(symbols, 99, 99);

    if (i === currentProgressIncrement + progressIncrement) {
      currentProgressIncrement += progressIncrement;
      console.log('progress', i / tries);
    }

    let rulesPassed = 0;
    const rulesCount = rules.length;
    for (const rule of rules) {
      const rulePassed = evalRule(reelStrip, rule);
      if (rulePassed) {
        rulesPassed++;
      }
    }

    if (rulesPassed === rulesCount) {
      console.log(`Found: (${i} tries in ${performance.now() - startTime}ms)\n`, reelStrip);
      return reelStrip;
    }
  }

  console.log(`Failed to find after ${tries} tries ${performance.now() - startTime}ms.`);
};

const generateReelStrip = (symbols: string[], min: number, max: number) => {
  const output: string[] = [];
  const count = Math.random() * (max - min) + min;
  for (let i = 0; i < count; i++) {
    output.push(symbols[Math.floor(Math.random() * symbols.length)]);
  }
  return output;
};

const symbols = ['a', 'b', 'c', 'd', 'x', 'y', 'z'];
const rules: IRule[] = [
  { type: 'count', params: { symbol: 'a', min: 25 } },
  { type: 'count', params: { symbol: 'b', min: 25 } },
  { type: 'count', params: { symbol: 'c', min: 10 } },
  { type: 'count', params: { symbol: 'd', min: 5 } },
  { type: 'count', params: { symbol: 'x', min: 3 } },
  { type: 'count', params: { symbol: 'y', min: 2 } },
  { type: 'count', params: { symbol: 'z', min: 1 } },
];
findReelStrip(symbols, rules);

export interface ISymbol {
  id: string;
  height: number;
}

// Deflate: ({ symbol: s, height: 3}) -> [s,s,s]
