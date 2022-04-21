import { AST } from '@slotr/compiler/core';
import { grammar } from '@slotr/compiler/source/nearley';
import { compile } from '@slotr/compiler/target/js';
import { readFileSync, writeFileSync } from 'fs';
import { Grammar, Parser } from 'nearley';
import yargs from 'yargs';

const args = yargs(process.argv.slice(2)).options({
  input: {
    alias: 'i',
    type: 'string',
    demandOption: true,
    description: 'Input source file',
  },
  output: {
    alias: 'o',
    type: 'string',
    demandOption: true,
    description: 'Output file',
  },
}).argv;

export const run = async () => {
  const a = await args;

  console.log('---- source ----');
  const source = readFileSync(a.input);
  console.log(source.toString());

  const parser = new Parser(grammar.default as unknown as Grammar);
  parser.feed(source.toString() + '\n');
  const ast: AST = parser.results[0];

  console.log('---- ast ----');
  console.log(ast);

  const output = compile(ast);

  console.log('---- OUT ----');
  console.log(output.raw);
  writeFileSync(a.output, output.raw);
};

run();
