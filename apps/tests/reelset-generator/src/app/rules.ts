export interface IRule {
  type: 'count';
  params: ICountRuleParams;
}

interface ICountRuleParams {
  symbol: string;
  min: number;
}

// Instead, RULES should return SCORES of how close the rule met
export const evalRule = (symbols: string[], rule: IRule): boolean => {
  switch (rule.type) {
    case 'count':
      return evalCountRule(symbols, rule.params);
    default:
      throw new Error(`Unhandled rule type: ${rule.type}`);
  }
};

const evalCountRule = (symbols: string[], params: ICountRuleParams): boolean => {
  let count = 0;

  // console.log(params.symbol, scoreSymbolCount(symbols, params));

  for (let i = 0; i < symbols.length; i++) {
    if (symbols[i] === params.symbol) {
      count++;
      if (count >= params.min) {
        return true;
      }
    }
  }

  return false;
};

export const scoreSymbolCount = (reelStrip: string[], params: ICountRuleParams) => {
  let count = 0;

  for (let i = 0; i < reelStrip.length; i++) {
    if (reelStrip[i] === params.symbol) {
      count++;
    }
  }

  return Math.min(1, count / params.min);
};
