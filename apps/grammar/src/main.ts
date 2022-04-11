const grammar = require('../../../grammar.js');
import { Parser } from 'nearley';
import { readFileSync } from 'fs';

const file = readFileSync('test.txt');
console.log('[FILE]');
console.log(file.toString());
console.log('[/FILE]');

const parser = new Parser(grammar);

parser.feed(file.toString());

console.log('[AST]');
console.log(parser.results);
// console.log(JSON.stringify(parser.results, null, 2));
console.log('[/AST]');
