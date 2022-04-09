import * as moo from 'moo';

export const tokens: moo.Rules = {
  WS: /[ \t]+/,
  comment: /\/\/.*?$/,
  number: /0|[1-9][0-9]*/,
  string: /"(?:\\["\\]|[^\n"\\])*"/,
  lparen: '(',
  rparen: ')',
  keyword: ['wow'],
  NL: { match: /[\r?\n]+/, lineBreaks: true },
};
