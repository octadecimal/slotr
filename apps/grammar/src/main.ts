const grammar = require('../../../grammar.js');
import { Parser } from 'nearley';
import { readFileSync, writeFileSync } from 'fs';
import { compile } from '@slotr/dsl';

interface ISlotrAST {
  store: Record<'string', any>;
}

const file = readFileSync('test.slotr');
console.log('[FILE]');
console.log(file.toString());
console.log('[/FILE]');

const parser = new Parser(grammar);

parser.feed(file.toString() + '\n');

console.log('[AST]');
console.log(JSON.stringify(parser.results, null, 2));
console.log('[/AST]');

writeFileSync('ast.json', JSON.stringify(parser.results, null, 2));

console.log('[COMPILE]');
const compiled = compile(parser.results[0]);
console.log(compiled);
writeFileSync('out.js', compiled);
console.log('[/COMPILE]');
