import * as moo from 'moo';

export const lexer = (input: string, tokens: moo.Rules, debug = true) => {
  moo.compile(tokens);
};
