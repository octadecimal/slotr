console.clear();
import * as moo from 'moo';

const lexer = moo.compile({
  WS: /[ \t]+/,
  comment: /\/\/.*?$/,
  number: /0|[1-9][0-9]*/,
  string: /"(?:\\["\\]|[^\n"\\])*"/,
  lparen: '(',
  rparen: ')',
  keyword: ['while', 'if', 'else', 'moo', 'cows'],
  NL: { match: /\n/, lineBreaks: true },
});

lexer.reset(`
cows
123
`);

while (true) {
  const token = lexer.next();
  if (!token) {
    break;
  }
  console.log(token);
}
