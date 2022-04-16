import { readFileSync, writeFileSync } from 'fs';
import { execSync } from 'child_process';
import { tokens } from '../tokens';
import { nanoid } from 'nanoid';
import { Parser } from 'nearley';

const getAST = (process: string, grammars: string[]) => {
  const id = nanoid();

  let combined = `@{%
  const moo = require('moo');
  const lexer = moo.compile(${tokens})
%}

@lexer lexer

process ${process}
`;

  for (const grammar of grammars) {
    try {
      const file = readFileSync(`libs/dsl/src/grammar/${grammar}.ne`);
      combined += file + '\n\n';
    } catch (err) {
      console.error('Failed to load grammar file.\n', err);
    }
  }

  // Write grammar
  writeFileSync(`test/${id}.ne`, combined);
  execSync(`nearleyc test/${id}.ne -o test/${id}.js`);

  // Read grammar
  const data = readFileSync(`test/${id}.js`, 'utf-8').toString();
  console.log(data);
  // const js = eval({data);
  // console.log('js', js);
  // const parser = new Parser(js);

  // return parser.feed('3');
};

describe('number', () => {
  it('should work', () => {
    const process = `
      -> number
    `;

    const test = `3`;

    const ast = getAST(process, ['number']);

    1
    1+2
    (1+2)
    +(1+2)
  });
});
