import grammar = require('../../../grammar.js');

import { format } from 'prettier';
import { Parser } from 'nearley';
import { readFileSync, writeFileSync } from 'fs';
import { compile, compile2 } from '@slotr/dsl';

/* const file = readFileSync('test2.slotr');
console.log('[FILE]');
console.log(file.toString());
console.log('[/FILE]');

const parser = new Parser(grammar);

parser.feed(file.toString() + '\n');

console.log('[AST]');
console.log(JSON.stringify(parser.results?.[0], null, 2));
console.log('[/AST]');

writeFileSync('ast.json', JSON.stringify(parser.results, null, 2));

console.log('[COMPILE]');
const compiled = compile2(parser.results[0]);
console.log(compiled);
writeFileSync('out.js', format(compiled, { parser: 'babel' }));
console.log('[/COMPILE]'); */

const file = readFileSync('test2.slotr');
const js = compile(file.toString(), grammar, true);
writeFileSync('out.js', format(js, { parser: 'babel' }));
