import { AST } from '@slotr/compiler/core';
import { grammar } from '@slotr/compiler/source/nearley';
import { compile } from '@slotr/compiler/target/js';
import { readFileSync, writeFileSync } from 'fs';
import { Grammar, Parser } from 'nearley';
import yargs from 'yargs';
import { createCompilerHost, createProgram, getDefaultCompilerOptions, ModuleKind, ScriptTarget } from 'typescript';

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
  // Args
  const a = await args;

  // Compile stdlib
  // compileStdLib();

  // Read
  const source = readFileSync(a.input);

  // Parse
  const ast = fromNearley(source.toString());

  // Compile
  const compiled = toJS(ast);

  // Write
  writeFileSync(a.output, compiled.raw);
};

const fromNearley = (source: string) => {
  const parser = new Parser(grammar.default as unknown as Grammar);
  parser.feed(source.toString() + '\n');
  return parser.results[0] as AST;
};

const toJS = (ast: AST) => {
  return compile(ast);
};

run();
